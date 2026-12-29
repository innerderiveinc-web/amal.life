/**
 * AMAL OS — LAYER 15: TENANCY & DATA ISOLATION SERVICE (Sections 13 & 14)
 * Enforces multi-tenant data boundaries across Consumer, Family, Mosque, School, and Organization.
 * Guarantees zero cross-tenant data leakage.
 */

import fs from 'fs';
import path from 'path';
import { Injectable, HttpException, HttpStatus } from '@nestjs/common';

export type TenantType = 'CONSUMER' | 'FAMILY' | 'MOSQUE' | 'SCHOOL' | 'ORGANIZATION';

export interface TenantRecord {
  tenantId: string;
  name: string;
  type: TenantType;
  ownerUserId: string;
  memberUserIds: Set<string>;
  createdAt: string;
}

@Injectable()
export class TenancyService {
  private tenants: Map<string, TenantRecord> = new Map();
  private userTenants: Map<string, Set<string>> = new Map(); // userId -> tenantIds

  constructor() {
    this.seedDefaultTenants();
    this.loadTenants();
  }

  private getStoragePath(): string {
    return path.join(process.cwd(), '.amal-data', 'amal-tenants.json');
  }

  private loadTenants(): void {
    try {
      const filePath = this.getStoragePath();
      if (!fs.existsSync(filePath)) return;
      const raw = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      if (Array.isArray(raw?.tenants)) {
        for (const t of raw.tenants) {
          const rec: TenantRecord = {
            ...t,
            memberUserIds: new Set(Array.isArray(t.memberUserIds) ? t.memberUserIds : []),
          };
          this.tenants.set(rec.tenantId, rec);
          for (const uid of rec.memberUserIds) {
            const set = this.userTenants.get(uid) || new Set();
            set.add(rec.tenantId);
            this.userTenants.set(uid, set);
          }
        }
      }
    } catch (err) {
      console.warn('[TenancyService] Failed to load tenants:', err);
    }
  }

  private saveTenants(): void {
    try {
      const filePath = this.getStoragePath();
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      const serialized = Array.from(this.tenants.values()).map((t) => ({
        ...t,
        memberUserIds: Array.from(t.memberUserIds),
      }));
      fs.writeFileSync(filePath, JSON.stringify({ tenants: serialized }, null, 2), 'utf-8');
    } catch (err) {
      console.warn('[TenancyService] Failed to save tenants:', err);
    }
  }

  private seedDefaultTenants() {
    this.createTenant('tnt_consumer_default', 'Global Consumer Tenant', 'CONSUMER', 'usr_sys_01');
    this.createTenant('tnt_mosque_central', 'Central Mosque Community', 'MOSQUE', 'usr_imam_01');
    this.createTenant('tnt_school_iqra', 'Iqra Islamic Academy', 'SCHOOL', 'usr_principal_01');
  }

  public createTenant(tenantId: string, name: string, type: TenantType, ownerUserId: string): TenantRecord {
    const record: TenantRecord = {
      tenantId,
      name,
      type,
      ownerUserId,
      memberUserIds: new Set([ownerUserId]),
      createdAt: new Date().toISOString(),
    };
    this.tenants.set(tenantId, record);

    const userSet = this.userTenants.get(ownerUserId) || new Set();
    userSet.add(tenantId);
    this.userTenants.set(ownerUserId, userSet);

    this.saveTenants();
    return record;
  }

  public addMember(tenantId: string, userId: string): void {
    const tenant = this.tenants.get(tenantId);
    if (!tenant) throw new HttpException('Tenant not found', HttpStatus.NOT_FOUND);

    tenant.memberUserIds.add(userId);
    const userSet = this.userTenants.get(userId) || new Set();
    userSet.add(tenantId);
    this.userTenants.set(userId, userSet);
  }

  /**
   * CANONICAL TENANT ISOLATION ASSERTION
   * Throws 403 Forbidden if actor attempts to access resources belonging to a foreign tenant.
   */
  public assertTenantAccess(actorUserId: string, targetTenantId: string, resourceDesc = 'resource'): void {
    const tenant = this.tenants.get(targetTenantId);
    if (!tenant) {
      throw new HttpException(`Tenant ${targetTenantId} not found`, HttpStatus.NOT_FOUND);
    }

    if (!tenant.memberUserIds.has(actorUserId) && tenant.ownerUserId !== actorUserId) {
      throw new HttpException(
        `TENANT_DATA_ISOLATION_VIOLATION: User ${actorUserId} is not authorized to access ${resourceDesc} in foreign tenant ${targetTenantId}.`,
        HttpStatus.FORBIDDEN
      );
    }
  }

  public getTenant(tenantId: string): TenantRecord | undefined {
    return this.tenants.get(tenantId);
  }

  public getUserTenants(userId: string): Array<{ tenantId: string; name: string; type: TenantType; ownerUserId: string; memberCount: number; createdAt: string }> {
    const ids = this.userTenants.get(userId);
    if (!ids) return [];
    const results: Array<{ tenantId: string; name: string; type: TenantType; ownerUserId: string; memberCount: number; createdAt: string }> = [];
    for (const id of ids) {
      const t = this.tenants.get(id);
      if (t) {
        results.push({
          tenantId: t.tenantId,
          name: t.name,
          type: t.type,
          ownerUserId: t.ownerUserId,
          memberCount: t.memberUserIds.size,
          createdAt: t.createdAt,
        });
      }
    }
    return results;
  }
}
