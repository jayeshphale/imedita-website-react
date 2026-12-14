import React from 'react';
import {
  ShieldCheck,
  Server,
  Award,
  Clock,
  Briefcase,
  Users,
  CheckCircle2,
  Cpu
} from 'lucide-react';
import styles from './WhyChooseUs.module.css';

const advantages = [
  {
    id: 'physical-labs',
    num: '01',
    tag: 'Labs',
    title: '24/7 Physical Hardware Labs',
    desc: 'Direct remote and on-campus access to enterprise racks with real Cisco ISR routers, Catalyst 9300 switches, and Palo Alto appliances.',
    icon: Server,
    checks: ['Zero simulated packet delays', 'Real topology cabling practice']
  },
  {
    id: 'ccie-mentors',
    num: '02',
    tag: 'Faculty',
    title: 'Triple CCIE Working Architects',
    desc: 'Mentorship directly from dual and triple CCIE certified professionals currently designing enterprise datacenters.',
    icon: Award,
    checks: ['Real enterprise case studies', '1-on-1 architecture design reviews']
  },
  {
    id: 'flexible-schedules',
    num: '03',
    tag: 'Schedule',
    title: 'Weekend & Flexible Batches',
    desc: 'Designed specifically for working engineers with dedicated weekend slots, lifetime lecture recordings, and backup class options.',
    icon: Clock,
    checks: ['Missed session catch-ups', 'LMS access with lifetime validity']
  },
  {
    id: 'placement-support',
    num: '04',
    tag: 'Careers',
    title: 'Dedicated Placement Cell',
    desc: 'Complete career support from technical mock interviews and resume crafting to direct interviews with corporate hiring partners.',
    icon: Briefcase,
    checks: ['Direct corporate drive invites', 'Technical HR drill preparation']
  },
  {
    id: 'official-accreditation',
    num: '05',
    tag: 'Exams',
    title: 'Authorized Exam Preparation',
    desc: 'Official curriculum alignment for Cisco, Palo Alto Networks, and AWS with genuine certification voucher support.',
    icon: ShieldCheck,
    checks: ['Official blueprint coverage', 'Timed mock lab simulations']
  },
  {
    id: 'alumni-community',
    num: '06',
    tag: 'Network',
    title: '10,000+ Alumni Network',
    desc: 'Join a vast network of network architects, cloud security engineers, and IT leaders deployed across Fortune 500 companies.',
    icon: Users,
    checks: ['Peer knowledge sharing', 'Internal job referral pipeline']
  }
];

const metrics = [
  {
    number: '10,000+',
    label: 'Engineers Trained',
    detail: 'Across India & 30+ countries worldwide',
    icon: Users
  },
  {
    number: '100%',
    label: 'Placement Assistance',
    detail: 'Dedicated corporate recruitment cell & drills',
    icon: Briefcase
  },
  {
    number: '24/7',
    label: 'Lab Rack Availability',
    detail: 'Multi-vendor physical hardware topologies',
    icon: Server
  },
  {
    number: '15+ Years',
    label: 'Industry Leadership',
    detail: 'Pioneers in CCIE & enterprise lab bootcamps',
    icon: Award
  }
];

export function WhyChooseUs() {
  return (
    <section className={styles.whySection} id="why-choose-us" aria-labelledby="why-choose-heading">
      <div className={styles.sectionContainer}>
        {/* Editorial Asymmetric Layout */}
        <div className={styles.editorialSplit}>
          {/* Left Sticky Architectural Thesis */}
          <div className={`${styles.thesisColumn} scroll-reveal-left`}>
            <p className={styles.sectionCode}>
              <span>The I-Medita Standard</span>
            </p>
            <h2 id="why-choose-heading" className={styles.sectionHeading}>
              Why Enterprise Engineers Choose I-Medita
            </h2>
            <p className={styles.editorialLead}>
              Built around live datacenter racks and working CCIE architects — never passive slides or Packet Tracer guesswork.
            </p>
            <p className={styles.sectionSubtext}>
              Every cohort pairs production-grade routing, switching, firewall, and cloud topologies with structured debugging drills and dedicated placement preparation.
            </p>

            <div className={styles.hardwareSpecBox}>
              <div className={styles.specHeaderRow}>
                <Cpu size={16} aria-hidden="true" className={styles.specIcon} />
                <span className={styles.specTitle}>Live Hardware Stack</span>
              </div>
              <p className={styles.specList}>
                Catalyst 9300 · ISR 4331/4451 · Palo Alto PA-400 · Check Point Quantum · FortiGate
              </p>
            </div>
          </div>

          {/* Right Numbered Architectural Ledger (01–06) */}
          <div className={`${styles.ledgerGrid} scroll-stagger-cards`}>
            {advantages.map((item) => {
              const IconComponent = item.icon;
              return (
                <article key={item.id} className={styles.ledgerItem}>
                  <div className={styles.ledgerHeader}>
                    <div className={styles.numRow}>
                      <span className={styles.editorialNum}>{item.num}</span>
                      <span className={styles.ledgerTag}>{item.tag}</span>
                    </div>
                    <div className={styles.iconFrame} aria-hidden="true">
                      <IconComponent size={19} strokeWidth={1.9} />
                    </div>
                  </div>

                  <h3 className={styles.ledgerTitle}>{item.title}</h3>
                  <p className={styles.ledgerDesc}>{item.desc}</p>

                  <ul className={styles.ledgerChecklist}>
                    {item.checks.map((check, idx) => (
                      <li key={idx} className={styles.checkItem}>
                        <CheckCircle2 size={14} strokeWidth={2.2} className={styles.checkIcon} aria-hidden="true" />
                        <span>{check}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>

        {/* High-Contrast Dark Ink Milestone Band */}
        <div className={`${styles.inkStatsBand} scroll-reveal-scale`} aria-label="Verified I-Medita Training Milestones">
          {metrics.map((stat, idx) => {
            const StatIcon = stat.icon;
            return (
              <div key={idx} className={styles.statItem}>
                <div className={styles.statTopRow}>
                  <StatIcon size={16} strokeWidth={2} className={styles.statIcon} aria-hidden="true" />
                  <span className={styles.statIndex}>0{idx + 1}</span>
                </div>
                <div className={styles.statNumber}>{stat.number}</div>
                <div className={styles.statLabel}>{stat.label}</div>
                <div className={styles.statDetail}>{stat.detail}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export { WhyChooseUs as WhyChooseIMedita };
export default WhyChooseUs;
