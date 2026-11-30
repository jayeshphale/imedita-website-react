import React from 'react';
import { 
  Compass, 
  Award, 
  ShieldCheck, 
  CheckCircle2, 
  ExternalLink,
  ArrowUpRight 
} from 'lucide-react';
import styles from './AboutTrainersEditorial.module.css';

/**
 * MADE GOOD INSPIRED: ABOUT TRAINERS EDITORIAL
 * Headline: "Meet the Experts Behind the Learning"
 * 
 * Features:
 * - Editorial high-fashion presentation with verified credentials
 * - Zero circular cartoon avatars; large photography with verified CCIE badges
 * - Pure architectural alabaster background (#faf9f6)
 */
export function AboutTrainersEditorial() {
  const featuredTrainers = [
    {
      id: 'saurabh-yadav',
      name: 'Saurabh Yadav',
      credentials: 'Triple CCIE # 46962',
      specialtyBadge: 'EI · SECURITY · SERVICE PROVIDER',
      experience: '15+ Years Industry Experience',
      specialization: 'Cisco SD-WAN, Check Point & Enterprise Core',
      bio: 'A Triple CCIE with over 15 years of production engineering experience. Saurabh has architected, secured, and troubleshot complex carrier backbones and multi-vendor datacenter fabrics across global enterprises.',
      skills: ['Cisco SD-WAN vManage', 'BGP-EVPN VXLAN', 'Check Point Quantum', 'MPLS VPN Architecture'],
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071401/Saurabh-Yadav-imedita.svg',
      isTriple: true
    },
    {
      id: 'praveen-mishra',
      name: 'Praveen Mishra',
      credentials: 'Triple CCIE # 43614',
      specialtyBadge: 'DATACENTER · SECURITY · DEVNET',
      experience: '12+ Years Industry Experience',
      specialization: 'Data Center, Cisco DevNet & Network Security',
      bio: 'Triple CCIE authority specializing in enterprise datacenter switching, NX-OS infrastructure, and programmable network automation. Pioneer of Cisco DevNet curriculum at I-Medita.',
      skills: ['Cisco Nexus NX-OS', 'Python Netmiko Automation', 'DevNet RESTCONF/YANG', 'Datacenter ACI Fabric'],
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/03/10071323/Praveen-Kumar-imedita-300x300-1.webp',
      isTriple: true
    }
  ];

  const seniorFaculty = [
    {
      id: 'baldev-singh',
      name: 'Baldev Singh',
      credentials: 'CCIE Security # 37094',
      badge: 'PCNSE · CCSE · MCSE',
      experience: '15+ Years Exp',
      specialization: 'Palo Alto Networks & Next-Gen Firewalls',
      bio: 'Deep enterprise security specialist with 15+ years hardening corporate perimeters and orchestrating active-passive high availability clusters.',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/01/10071335/Baldev-Singh-imedita-3-1.svg'
    },
    {
      id: 'sudhanshu-bhat',
      name: 'Sudhanshu Bhat',
      credentials: 'CCIE # 41212',
      badge: 'AWS · PCNSE · CEH',
      experience: '12+ Years Exp',
      specialization: 'Cloud Networking & Ethical Hacking',
      bio: 'Bridging physical Cisco datacenter networks with AWS hybrid architectures, VPC Direct Connect, and advanced penetration testing.',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071359/Sudhanshu-Bhat-imedita.svg'
    },
    {
      id: 'surendra-singh',
      name: 'Surendra Singh',
      credentials: 'CCIE EI # 60346',
      badge: 'SD-WAN · ENCOR · ENARSI',
      experience: '10+ Years Exp',
      specialization: 'Enterprise Routing & SD-WAN Topologies',
      bio: 'CCIE Enterprise Infrastructure architect guiding learners through complex BGP route-maps, OSPF multi-area designs, and QoS policies.',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071358/surendra-singh-imedita.svg'
    }
  ];

  return (
    <section 
      className={styles.trainersSection} 
      id="expert-faculty" 
      aria-label="Meet the Experts Behind the Learning"
    >
      <div className={styles.container}>
        
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.figureEyebrow}>
            <Compass size={13} />
            <span>VERIFIED FACULTY · CCIE CERTIFIED ENTERPRISE ARCHITECTS</span>
          </div>

          <h2 className={styles.sectionTitle}>
            Meet the Experts <br />
            <em>Behind the Learning.</em>
          </h2>

          <p className={styles.sectionDescription}>
            Working enterprise network architects who bring 15+ years of live datacenter engineering, 
            publicly verified Cisco CCIE badge numbers, and real-world outage case studies into every classroom lecture.
          </p>
        </div>

        {/* Master Editorial Layout */}
        <div className={styles.trainersGrid}>
          
          {/* TOP PAIR: Triple CCIE Architects (Saurabh Yadav & Praveen Mishra) */}
          <div className={styles.featuredPairRow}>
            {featuredTrainers.map(t => (
              <article key={t.id} className={styles.featuredTrainerCard}>
                <div className={styles.trainerPortraitWrapper}>
                  <img 
                    src={t.image} 
                    alt={`${t.name} - ${t.credentials}`} 
                    className={styles.trainerPortraitImg} 
                    loading="lazy"
                  />
                  <span className={styles.tripleBadgePill}>
                    {t.credentials}
                  </span>
                </div>

                <div className={styles.trainerContentCol}>
                  <div>
                    <div className={styles.trainerTopMeta}>
                      <span className={styles.trainerCredentials}>{t.specialtyBadge}</span>
                      <span className={styles.trainerExpTag}>{t.experience}</span>
                    </div>

                    <h3 className={styles.trainerName}>{t.name}</h3>
                    <div className={styles.trainerSpecialization}>{t.specialization}</div>
                    <p className={styles.trainerBio}>{t.bio}</p>
                  </div>

                  <ul className={styles.trainerSkillsList}>
                    {t.skills.map((s, idx) => (
                      <li key={idx} className={styles.skillPill}>{s}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* SECONDARY TRIO: Senior CCIE & Security Faculty */}
          <div className={styles.trioRow}>
            {seniorFaculty.map(t => (
              <article key={t.id} className={styles.trioTrainerCard}>
                <div className={styles.trioPortraitWrapper}>
                  <img 
                    src={t.image} 
                    alt={`${t.name} - ${t.credentials}`} 
                    className={styles.trainerPortraitImg} 
                    loading="lazy"
                  />
                </div>

                <div className={styles.trioContentCol}>
                  <div>
                    <div className={styles.trainerTopMeta}>
                      <span className={styles.trainerCredentials}>{t.credentials}</span>
                      <span className={styles.trainerExpTag}>{t.badge}</span>
                    </div>

                    <h3 className={styles.trioName}>{t.name}</h3>
                    <div className={styles.trainerSpecialization}>{t.specialization}</div>
                    <p className={styles.trainerBio}>{t.bio}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

        </div>

        {/* Verification Standards Notice */}
        <div className={styles.standardsNotice}>
          <p className={styles.standardsText}>
            <strong>Zero Simulated Instructors:</strong> Every lead instructor at I-Medita maintains active Cisco CCIE or vendor-certified credentials. Verification numbers (#46962, #43614, #37094, #41212, #60346) can be confirmed directly via Cisco Certification Verification Portal.
          </p>
          <a 
            href="https://www.imedita.com/about-us/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles.standardsVerifyLink}
          >
            <span>Verify on I-Medita Portal</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default AboutTrainersEditorial;
