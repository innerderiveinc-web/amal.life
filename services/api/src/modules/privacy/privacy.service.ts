/**
 * AMAL OS — LAYER 20: PRIVACY SERVICE (Section 20.27 & 20.28)
 * Manages GDPR/Islamic privacy requests: full data export, account deletion,
 * user consent lifecycle, and immutable privacy request auditing.
 */

import fs from 'fs';
import path from 'path';
import { Injectable } from '@nestjs/common';
import { PgClient } from '../../infrastructure/database/pg.client.js';
import { PolicyEngine } from '../../common/policy/policy.engine.js';
import { AuditService } from '../../common/audit/audit.service.js';
import { AuthenticatedUser } from '../../common/auth/auth.types.js';
import { AmalError } from '../../common/errors/amal-error.js';
import { ErrorCode } from '../../common/errors/error-codes.js';
import { db } from '@amal/database';
import { UserConsent } from '@amal/types';

export interface PrivacyRequestRecord {
  id: string;
  userId: string;
  requestType: 'DATA_EXPORT' | 'ACCOUNT_DELETION';
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  payload?: any;
  resultUrl?: string;
  createdAt: string;
  completedAt?: string;
}

@Injectable()
export class PrivacyService {
  private static requests: Map<string, PrivacyRequestRecord> = new Map();
  private static loaded = false;

  private static ensureLoaded(): void {
    if (PrivacyService.loaded) return;
    PrivacyService.loaded = true;
    try {
      const filePath = path.join(process.cwd(), '.amal-data', 'amal-privacy-requests.json');
      if (fs.existsSync(filePath)) {
        const raw = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        if (Array.isArray(raw)) {
          PrivacyService.requests = new Map(raw);
        }
      }
    } catch {
      // Ignore corrupt file
    }
  }

  private static persistRequests(): void {
    try {
      const filePath = path.join(process.cwd(), '.amal-data', 'amal-privacy-requests.json');
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(filePath, JSON.stringify(Array.from(PrivacyService.requests.entries()), null, 2), 'utf-8');
    } catch {
      // Best effort disk persistence
    }
  }

  constructor(
    private readonly db: PgClient = new PgClient(),
    private readonly policy: PolicyEngine = new PolicyEngine(),
    private readonly audit: AuditService = new AuditService(new PgClient()),
  ) {}

  public async getPrivacyOverview(actor: AuthenticatedUser) {
    return {
      userId: actor.userId,
      dataRetentionDays: 365,
      encryptionAtRest: true,
      adultReflectionVault: 'ISOLATED',
      consents: await this.getConsents(actor),
    };
  }

  public async getConsents(actor: AuthenticatedUser) {
    return (
      db.consents.get(actor.userId) || [
        { type: 'ANALYTICS', granted: false, updatedAt: new Date().toISOString() },
        { type: 'COMMUNICATION', granted: true, updatedAt: new Date().toISOString() },
        { type: 'MEMORY', granted: false, updatedAt: new Date().toISOString() },
        { type: 'FAMILY_SHARE', granted: false, updatedAt: new Date().toISOString() },
      ]
    );
  }

  public async updateConsents(actor: AuthenticatedUser, consents: UserConsent[]) {
    db.consents.set(actor.userId, consents);
    await this.audit.record({
      actorUserId: actor.userId,
      action: 'CONSENT_UPDATE',
      resourceType: 'consents',
      resourceId: actor.userId,
      purpose: 'COMPLIANCE',
      outcome: 'SUCCESS',
    });
    return { success: true, consents };
  }

  public async requestExport(actor: AuthenticatedUser): Promise<PrivacyRequestRecord> {
    this.policy.assertAllowed({
      actor: {
        userId: actor.userId,
        roles: actor.roles,
        accountMode: actor.accountMode,
      },
      action: 'PRIVACY_EXPORT',
      purpose: 'COMPLIANCE',
    });

    const id = `prv_exp_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const record: PrivacyRequestRecord = {
      id,
      userId: actor.userId,
      requestType: 'DATA_EXPORT',
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    };

    PrivacyService.ensureLoaded();
    PrivacyService.requests.set(id, record);
    PrivacyService.persistRequests();

    await this.audit.record({
      actorUserId: actor.userId,
      action: 'PRIVACY_EXPORT_REQUEST',
      resourceType: 'privacy_request',
      resourceId: id,
      purpose: 'COMPLIANCE',
      outcome: 'SUCCESS',
    });

    return record;
  }

  public async requestDeletion(actor: AuthenticatedUser, reason?: string): Promise<PrivacyRequestRecord> {
    this.policy.assertAllowed({
      actor: {
        userId: actor.userId,
        roles: actor.roles,
        accountMode: actor.accountMode,
      },
      action: 'PRIVACY_DELETION',
      purpose: 'COMPLIANCE',
    });

    const id = `prv_del_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const record: PrivacyRequestRecord = {
      id,
      userId: actor.userId,
      requestType: 'ACCOUNT_DELETION',
      status: 'PENDING',
      payload: { reason },
      createdAt: new Date().toISOString(),
    };

    PrivacyService.ensureLoaded();
    PrivacyService.requests.set(id, record);
    PrivacyService.persistRequests();

    await this.audit.record({
      actorUserId: actor.userId,
      action: 'PRIVACY_DELETION_REQUEST',
      resourceType: 'privacy_request',
      resourceId: id,
      purpose: 'COMPLIANCE',
      outcome: 'SUCCESS',
    });

    return record;
  }

  public async getStatus(actor: AuthenticatedUser, requestId: string): Promise<PrivacyRequestRecord> {
    PrivacyService.ensureLoaded();
    const record = PrivacyService.requests.get(requestId);
    if (!record || record.userId !== actor.userId) {
      throw new AmalError(ErrorCode.NOT_FOUND, `Privacy request ${requestId} not found`);
    }

    return record;
  }
}
