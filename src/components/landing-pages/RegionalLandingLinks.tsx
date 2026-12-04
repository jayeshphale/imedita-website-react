import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Globe2, Zap, ArrowUpRight } from 'lucide-react';

const PUNE_CAMPUS_LINKS = [
  { label: 'CCNA Training in Pune', to: '/ccna-training-course-pune/' },
  { label: 'CCNP Training in Pune', to: '/ccnp-training-pune/' },
  { label: 'CCIE Training in Pune', to: '/ccie-training-pune/' },
  { label: 'AWS Training in Pune', to: '/aws-training-course-pune/' },
  { label: 'Cloud Computing Courses in Pune', to: '/cloud-computing-courses-pune/' },
  { label: 'Cyber Security Course in Pune', to: '/cyber-security-course-pune/' },
  { label: 'CEH Training in Pune', to: '/ceh-ethical-hacking-training-pune/' }
];

const REGIONAL_ONLINE_LINKS = [
  { label: 'CCNA Classes in Delhi / Gurgaon', to: '/ccna-training-delhi/' },
  { label: 'CCNP Training in Delhi-Gurgaon', to: '/ccnp-training-delhi/' },
  { label: 'CCIE Classes in Delhi NCR', to: '/ccie-training-delhi/' },
  { label: 'CCNA Training in Bengaluru', to: '/ccna-training-bangalore/' },
  { label: 'CCNP Training in Bengaluru', to: '/ccnp-training-bangalore/' },
  { label: 'CCIE Training in Bengaluru', to: '/ccie-training-bangalore/' },
  { label: 'CCNA Course in Chennai', to: '/ccna-course-chennai/' },
  { label: 'CCNA Training in Hyderabad', to: '/ccna-training-hyderabad/' }
];

const BOOTCAMP_LINKS = [
  { label: 'Cisco CCNA (200-301) Bootcamp', to: '/ccna-bootcamp/' },
  { label: 'Cisco CCNP Enterprise Bootcamp', to: '/ccnp-bootcamp/' },
  { label: 'Cisco CCIE Enterprise Bootcamp', to: '/ccie-bootcamp/' },
  { label: 'Cyber Security & CEH Bootcamp', to: '/cyber-security-bootcamp/' }
];

const groupCardStyle: React.CSSProperties = {
  background: '#ffffff',
  border: '1px solid #e2e8f0',
  borderRadius: '14px',
  padding: '1.25rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.65rem'
};

const linkRowStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.5rem',
  fontSize: '0.86rem',
  fontWeight: 600,
  color: '#0f172a',
  textDecoration: 'none',
  padding: '0.42rem 0.65rem',
  borderRadius: '8px',
  background: '#f8fafc',
  border: '1px solid #e2e8f0'
};

export const RegionalLandingLinks: React.FC = () => {
  return (
    <section
      aria-labelledby="regional-pathways-heading"
      style={{
        background: '#f1f6fd',
        padding: 'clamp(2.25rem, 4vw, 3.25rem) clamp(1rem, 3vw, 2rem)',
        borderTop: '1px solid #dce8fb',
        borderBottom: '1px solid #dce8fb'
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ maxWidth: 720, marginBottom: '1.5rem' }}>
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.74rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: '#0c6bf5',
              marginBottom: '0.35rem'
            }}
          >
            Location &amp; Bootcamp Directory
          </span>
          <h2
            id="regional-pathways-heading"
            style={{
              fontSize: 'clamp(1.35rem, 2.3vw, 1.85rem)',
              fontWeight: 800,
              color: '#0f172a',
              marginBottom: '0.45rem'
            }}
          >
            Training Availability Across India &amp; Pune Campus
          </h2>
          <p style={{ fontSize: '0.94rem', color: '#475569', lineHeight: 1.55 }}>
            Physical classroom sessions take place at our Baner, Pune campus, while live instructor-led cohorts with 24×7 remote rack access run nationwide.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.1rem'
          }}
        >
          <article style={groupCardStyle}>
            <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 6 }}>
              <MapPin size={17} color="#0c6bf5" aria-hidden="true" />
              <span>Baner, Pune Campus Programs</span>
            </h3>
            {PUNE_CAMPUS_LINKS.map((l) => (
              <Link key={l.to} to={l.to} style={linkRowStyle}>
                <span>{l.label}</span>
                <ArrowUpRight size={14} color="#0c6bf5" aria-hidden="true" />
              </Link>
            ))}
          </article>

          <article style={groupCardStyle}>
            <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Globe2 size={17} color="#059669" aria-hidden="true" />
              <span>City-Specific Live Online Guides</span>
            </h3>
            {REGIONAL_ONLINE_LINKS.map((l) => (
              <Link key={l.to} to={l.to} style={linkRowStyle}>
                <span>{l.label}</span>
                <ArrowUpRight size={14} color="#059669" aria-hidden="true" />
              </Link>
            ))}
          </article>

          <article style={groupCardStyle}>
            <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Zap size={17} color="#ea580c" aria-hidden="true" />
              <span>Intensive Fast-Track Bootcamps</span>
            </h3>
            {BOOTCAMP_LINKS.map((l) => (
              <Link key={l.to} to={l.to} style={linkRowStyle}>
                <span>{l.label}</span>
                <ArrowUpRight size={14} color="#ea580c" aria-hidden="true" />
              </Link>
            ))}
          </article>
        </div>
      </div>
    </section>
  );
};
