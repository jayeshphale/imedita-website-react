import React from 'react';
import { 
  Award, 
  ArrowUpRight,
  Clock 
} from 'lucide-react';
import styles from './AboutTrainersEditorial.module.css';

/**
 * MADE GOOD INSPIRED: ABOUT TRAINERS EDITORIAL (UNIFORM SYSTEM)
 * Headline: "Meet the Experts Behind the Learning"
 * 
 * Features:
 * - 8 official verified faculty from imedita.com/about-us/
 * - Consistent 4:5 portrait aspect ratio with warm architectural matting (#f5f3ec)
 * - Zero random purple/cyan gradients
 * - Large Newsreader serif typography with verified CCIE badge callouts
 */
export function AboutTrainersEditorial() {
  const verifiedFaculty = [
    {
      id: 'baldev-singh',
      name: 'Baldev Singh',
      credentials: 'CCIE Security # 37094',
      experience: '15+ Years Industry Exp',
      specialization: 'Palo Alto & Next-Gen Firewalls',
      bio: 'Deep enterprise security specialist with 15+ years experience. Expert in multi-vendor firewall architectures, PCNSE, CCSE, and perimeter threat prevention.',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/01/10071335/Baldev-Singh-imedita-3-1.svg'
    },
    {
      id: 'saurabh-yadav',
      name: 'Saurabh Yadav',
      credentials: 'Triple CCIE # 46962',
      experience: '15+ Years Industry Exp',
      specialization: 'Cisco SD-WAN & Enterprise Core',
      bio: 'Triple CCIE in Enterprise Infrastructure, Security, and Service Provider. Seasoned architect deploying complex carrier backbones and SD-WAN fabrics globally.',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071401/Saurabh-Yadav-imedita.svg'
    },
    {
      id: 'sudhanshu-bhat',
      name: 'Sudhanshu Bhat',
      credentials: 'CCIE # 41212',
      experience: '12+ Years Industry Exp',
      specialization: 'Cloud Networking & Ethical Hacking',
      bio: 'Enterprise networking and cloud specialist holding CCIE, AWS, and PCNSE certifications with over a decade of hands-on data center and penetration testing expertise.',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071359/Sudhanshu-Bhat-imedita.svg'
    },
    {
      id: 'surendra-singh',
      name: 'Surendra Singh',
      credentials: 'CCIE EI # 60346',
      experience: '10+ Years Industry Exp',
      specialization: 'Enterprise Routing & SD-WAN',
      bio: 'CCIE Enterprise Infrastructure architect guiding engineers through complex BGP route-maps, multi-homed WANs, and Cisco SD-WAN controller orchestrations.',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071358/surendra-singh-imedita.svg'
    },
    {
      id: 'shubham-singh',
      name: 'Shubham Singh',
      credentials: 'CCIE Sec # 58858',
      experience: '10+ Years Industry Exp',
      specialization: 'Check Point & Palo Alto Security',
      bio: 'Veteran security engineer with over a decade of experience configuring high-availability firewall clusters, VPN topologies, and active-passive failover syncs.',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071400/Shubham-Singh-imedita.svg'
    },
    {
      id: 'vikas-nichal',
      name: 'Vikas Nichal',
      credentials: 'CCNP Enterprise & ENCOR',
      experience: '08+ Years Industry Exp',
      specialization: 'Routing Protocols & Switching',
      bio: 'Senior routing and switching instructor specializing in OSPF, EIGRP, BGP convergence, VLAN trunking, and enterprise core network troubleshooting.',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071357/Vikas-Nichal-imedita.svg'
    },
    {
      id: 'deep-lepcha',
      name: 'Deep Lepcha',
      credentials: 'CCNP, CEH & Ansible Specialist',
      experience: '10+ Years Industry Exp',
      specialization: 'NetDevOps & Linux Administration',
      bio: 'Network automation and security consultant with 10+ years experience training engineers on Ansible playbooks, Python Netmiko, and Linux systems.',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071402/Deep-Lepcha-imedita.svg'
    },
    {
      id: 'rahul-kamble',
      name: 'Rahul Kamble',
      credentials: 'AWS, Azure & Cloud Security',
      experience: '10+ Years Industry Exp',
      specialization: 'Multi-Cloud Architecture & VPCs',
      bio: 'Cloud and infrastructure specialist with a decade of expertise architecting AWS Direct Connect, Azure ExpressRoute, and hybrid enterprise network security.',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/03/10071323/Rahul-Kamble-300x300-1.webp'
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
        <div className={`${styles.sectionHeader} scroll-header`}>
          <div className={styles.figureEyebrow}>
            <Award size={14} />
            <span>VERIFIED FACULTY · CCIE CERTIFIED ENTERPRISE ARCHITECTS</span>
          </div>

          <h2 className={styles.sectionTitle}>
            Meet the Experts <br />
            <span className={styles.gradientAccent}>Behind the Learning.</span>
          </h2>

          <p className={styles.sectionDescription}>
            Working enterprise network architects who bring 10+ to 15+ years of live datacenter engineering, 
            publicly verified Cisco CCIE badge numbers, and real-world outage case studies into every classroom lecture.
          </p>
        </div>

        {/* Uniform 4-Column Editorial Trainer Grid */}
        <div className={`${styles.trainersGrid} scroll-stagger-cards`}>
          {verifiedFaculty.map(t => (
            <article key={t.id} className={styles.trainerCard}>
              <div className={styles.portraitWrapper}>
                <img 
                  src={t.image} 
                  alt={`${t.name} - ${t.credentials}`} 
                  className={styles.portraitImg} 
                  loading="lazy"
                />
                <span className={styles.credentialsBadge}>
                  {t.credentials}
                </span>
              </div>

              <div className={styles.cardDetails}>
                <div className={styles.topInfoBlock}>
                  <div className={styles.expTag}>
                    <Clock size={12} />
                    <span>{t.experience}</span>
                  </div>
                  <h3 className={styles.trainerName}>{t.name}</h3>
                  <div className={styles.specializationBox}>
                    <span className={styles.trainerSpecialization}>{t.specialization}</span>
                  </div>
                </div>
                <p className={styles.trainerBio}>{t.bio}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Verification Standards Notice */}
        <div className={`${styles.standardsNotice} scroll-reveal`}>
          <p className={styles.standardsText}>
            <strong>Zero Simulated Instructors:</strong> Every lead instructor at I-Medita maintains active Cisco CCIE or vendor-certified credentials. Verification numbers (#46962, #37094, #41212, #60346, #58858) can be confirmed directly via Cisco Certification Verification Portal.
          </p>
          <a 
            href="https://www.imedita.com/about-us/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles.standardsLink}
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
