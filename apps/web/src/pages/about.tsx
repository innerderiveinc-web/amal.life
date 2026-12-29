import React from 'react';
import Head from 'next/head';
import { Navigation } from '../components/Navigation';
import { useLanguage } from '../context/LanguageContext';
import { AboutHeroBanner } from '../components/about/AboutHeroBanner';
import { AboutSovereignPillars } from '../components/about/AboutSovereignPillars';
import { AboutFaqSection } from '../components/about/AboutFaqSection';
import { AboutStewardshipSection } from '../components/about/AboutStewardshipSection';

export default function AboutPage() {
  const { isUrdu } = useLanguage();

  return (
    <div
      style={{
        backgroundColor: '#FAF9F6',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Head>
        <title>About AMAL OS by Qsura India Pvt Ltd — Methodology, Sources &amp; Architecture</title>
        <meta name="author" content="Qsura India Pvt Ltd" />
        <meta
          name="description"
          content="About AMAL OS by Qsura India Pvt Ltd: prayer, Quran and classical-library tools presented with references to Sunni texts across the four madhhabs. Educational only — not a fatwa service."
        />
      </Head>

      <Navigation />

      {/* Hero Banner */}
      <AboutHeroBanner />

      {/* Main Content Area */}
      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px 60px', width: '100%' }}>
        {/* Core Pillars & Digital Clerk Model */}
        <AboutSovereignPillars />

        {/* FAQ Section */}
        <AboutFaqSection isUrdu={isUrdu} />

        {/* Engineering Stewardship & Scholarly Desk */}
        <AboutStewardshipSection />
      </main>
    </div>
  );
}
