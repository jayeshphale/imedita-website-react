import React, { useState } from 'react';
import { 
  Network, 
  ShieldCheck, 
  Cloud, 
  Code2, 
  ArrowRight, 
  CheckCircle2, 
  Compass, 
  Cpu, 
  Terminal, 
  Sparkles,
  Layers,
  Server
} from 'lucide-react';
import styles from './AboutEcosystem.module.css';

/**
 * CHAPTER 05 — A Multi-Technology Learning Ecosystem
 * Features:
 * - 4 Interconnected Technology Pillars (Enterprise Networking, Cybersecurity, Cloud Infrastructure, Network Automation)
 * - Interactive architectural domain console
 * - Verified certifications, real appliances & hands-on laboratory tracks
 * - Integrated visual composition with editorial typography (NOT ordinary cards)
 */
export function AboutEcosystem({ onOpenDemo }) {
  const [activeDomain, setActiveDomain] = useState('networking');

  const domains = [
    {
      id: 'networking',
      number: '01',
      title: 'Enterprise Networking & SD-WAN',
      subtitle: 'Cisco Routing, Switching & Software-Defined WAN',
      color: '#0b63e5',
      lead: 'The bedrock of global corporate communication. Build, configure, and troubleshoot mission-critical enterprise campus backbones, spine-and-leaf fabrics, and multi-site SD-WAN mesh topologies.',
      credentials: ['Cisco CCNA (200-301)', 'CCNP Enterprise (ENCOR & ENARSI)', 'CCIE Enterprise Infrastructure v1.1'],
      gear: ['Cisco Nexus 9300-FX3 (100G)', 'Cisco ISR 4451-X & Catalyst 8300', 'Catalyst 3850 PoE+ StackWise-480'],
      skills: [
        'Spine-leaf architecture & BGP-EVPN VXLAN data center fabrics',
        'Cisco Catalyst SD-WAN vManage, vSmart & vEdge orchestration',
        'Advanced BGP path manipulation, OSPF multi-area & MPLS VPNs',
        'QoS traffic shaping, HSRP/VRRP redundancy & 802.1Q trunking'
      ],
      terminalSnippet: `Nexus-Core# show bgp l2vpn evpn summary
Neighbor        V    AS    MsgRcvd MsgSent   TblVer  Up/Down    State
10.255.255.1    4 65001      48123   48120      124  42w3d      Established`
    },
    {
      id: 'security',
      number: '02',
      title: 'Cybersecurity & Next-Gen Firewalls',
      subtitle: 'Multi-Vendor Perimeter Defense & Threat Prevention',
      color: '#ea580c',
      lead: 'Protect enterprise data against sophisticated zero-day incursions. Master Layer 7 application inspection, active-passive high availability failovers, and centralized multi-domain security management.',
      credentials: ['Palo Alto PCNSE', 'Check Point CCSE (R81.20)', 'Fortinet NSE 4 / NSE 7', 'CCIE Security'],
      gear: ['Palo Alto PA-3220 HA Pair', 'Check Point Quantum 6200 Gateway', 'FortiGate 100F HA Cluster'],
      skills: [
        'Active/Passive stateful failover with dedicated HA1/HA2 sync links',
        'App-ID, User-ID & SSL/TLS Forward Proxy decryption policies',
        'WildFire cloud sandboxing & automated zero-day malware mitigation',
        'Check Point Gaia OS tuning, CoreXL & SecureXL acceleration'
      ],
      terminalSnippet: `admin@PA-3220-HA1> show high-availability state
Group 10: Mode: Active-Passive | State: active | Peer: passive | Sync: Synchronized`
    },
    {
      id: 'cloud',
      number: '03',
      title: 'Enterprise Cloud Infrastructure',
      subtitle: 'AWS & Azure Multi-Cloud Hybrid Connectivity',
      color: '#0284c7',
      lead: 'Bridge on-premises physical data centers with public cloud infrastructure. Construct redundant AWS Direct Connect gateways, transit VPCs, and automated hybrid cloud peering fabrics.',
      credentials: ['AWS Certified Solutions Architect', 'AWS Certified Advanced Networking', 'Microsoft Azure Administrator (AZ-104)'],
      gear: ['AWS Direct Connect Physical Circuits', 'Azure ExpressRoute Gateway', 'Cisco Cloud Services Router (CSR 1000v)'],
      skills: [
        'AWS Transit Gateway, VPC Peering & Direct Connect Private VIFs',
        'IPsec BGP VPN tunnels connecting on-premises Cisco ISR to AWS VPC',
        'Multi-region high availability architectures & CloudWatch telemetry',
        'Azure Virtual WAN, Route Tables & Network Security Groups (NSGs)'
      ],
      terminalSnippet: `aws ec2 describe-transit-gateways --transit-gateway-ids tgw-0abc123
{ "State": "available", "AmazonSideAsn": 64512, "TransitGatewayArn": "arn:aws:ec2..." }`
    },
    {
      id: 'automation',
      number: '04',
      title: 'Network Automation & DevNet',
      subtitle: 'Python, Ansible & Infrastructure as Code (IaC)',
      color: '#10b981',
      lead: 'Replace manual syntax entry with deterministic automation pipelines. Query network device state via NETCONF/RESTCONF, validate topologies with pyATS, and deploy idempotent Ansible playbooks.',
      credentials: ['Cisco DevNet Associate (200-901)', 'Cisco DevNet Professional (DEVCOR)', 'Python Certified Associate in Python'],
      gear: ['Linux Automation Sandbox Host', 'Cisco NX-OS RESTCONF Endpoints', 'GitLab CI/CD GitOps Pipeline'],
      skills: [
        'Netmiko & Paramiko multi-threaded CLI automation across 100+ devices',
        'RESTCONF / NETCONF telemetry with YANG data models & JSON/XML parsing',
        'Ansible network automation playbooks for automated backup & compliance',
        'pyATS automated test suites for zero-downtime change validation'
      ],
      terminalSnippet: `import netmiko
connection = netmiko.ConnectHandler(device_type='cisco_nxos', host='10.100.1.11')
output = connection.send_command('show version')
print(f"Automated verification complete: {output[:45]}")`
    }
  ];

  const current = domains.find(d => d.id === activeDomain) || domains[0];

  return (
    <section className={styles.ecosystemSection} id="multi-tech-ecosystem" aria-label="Chapter 05: Multi-Technology Learning Ecosystem">
      {/* Background Isometric Grid */}
      <div className={styles.isometricGrid} aria-hidden="true" />

      <div className={styles.container}>
        
        {/* Section Header */}
        <div className={styles.header}>
          <div className={styles.figureEyebrow}>
            <Compass size={12} className={styles.badgeIcon} />
            <span>FIG. 05 · CHAPTER 05 · A MULTI-TECHNOLOGY LEARNING ECOSYSTEM</span>
          </div>

          <h2 className={styles.sectionHeading}>
            An Integrated Ecosystem <br />
            <span className={styles.headingItalic}>Of Enterprise Technology Domains.</span>
          </h2>

          <p className={styles.sectionDescription}>
            Modern infrastructure demands fluency across multiple converging domains. At I-Medita, 
            networking, cybersecurity, cloud connectivity, and code unite into one cohesive learning fabric.
          </p>
        </div>

        {/* Domain Navigation Tabs */}
        <div className={styles.domainNavRow}>
          {domains.map((d) => {
            const isActive = activeDomain === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setActiveDomain(d.id)}
                className={`${styles.domainTabBtn} ${isActive ? styles.domainTabActive : ''}`}
                style={{ '--accent-color': d.color }}
              >
                <div className={styles.domainTabTop}>
                  <span className={styles.domainFig}>DOMAIN {d.number}</span>
                  <span className={styles.domainIndicator} />
                </div>
                <span className={styles.domainTabTitle}>{d.title}</span>
              </button>
            );
          })}
        </div>

        {/* Master Domain Stage */}
        <div className={styles.domainStage}>
          
          {/* LEFT: Detailed Narrative & Credentials */}
          <div className={styles.narrativeCol}>
            
            <div className={styles.domainHeaderBlock}>
              <span className={styles.domainNumberBadge}>DOMAIN {current.number} · {current.subtitle}</span>
              <h3 className={styles.domainMainTitle}>{current.title}</h3>
              <p className={styles.domainLead}>{current.lead}</p>
            </div>

            {/* Target Global Certifications */}
            <div className={styles.specsSection}>
              <span className={styles.specsSubTitle}>Target Vendor Certifications:</span>
              <div className={styles.credentialsChipsList}>
                {current.credentials.map((cert, idx) => (
                  <div key={idx} className={styles.certChip}>
                    <Sparkles size={11} className={styles.certIcon} />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Real Hardware Deployed */}
            <div className={styles.specsSection}>
              <span className={styles.specsSubTitle}>Dedicated Physical Gear:</span>
              <div className={styles.gearPillsList}>
                {current.gear.map((g, idx) => (
                  <div key={idx} className={styles.gearPill}>
                    <Server size={11} className={styles.gearIcon} />
                    <span>{g}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className={styles.ctaRow}>
              <button
                type="button"
                onClick={() => onOpenDemo && onOpenDemo(`Ecosystem: ${current.title}`)}
                className={styles.exploreDomainBtn}
              >
                <span>Explore {current.title} Syllabus</span>
                <ArrowRight size={14} />
              </button>
            </div>

          </div>

          {/* RIGHT: Production Lab Skills & Live CLI Session */}
          <div className={styles.inspectorCol}>
            
            {/* Practical Lab Checklist */}
            <div className={styles.skillsCard}>
              <div className={styles.skillsCardHeader}>
                <CheckCircle2 size={14} className={styles.skillsCheckIcon} />
                <span>Production Lab Competencies Mastered:</span>
              </div>
              <ul className={styles.skillsList}>
                {current.skills.map((skill, idx) => (
                  <li key={idx} className={styles.skillItem}>
                    <ArrowRight size={11} className={styles.itemArrow} />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Real CLI Verification Console */}
            <div className={styles.consoleCard}>
              <div className={styles.consoleHeader}>
                <div className={styles.consoleDots}>
                  <span className={styles.dot} />
                  <span className={styles.dot} />
                  <span className={styles.dot} />
                </div>
                <span className={styles.consoleTitle}>Verified Command-Line Telemetry · Baner Lab</span>
                <span className={styles.consoleLive}>● LIVE HARDWARE</span>
              </div>
              <pre className={styles.consoleBody}>
                <code>{current.terminalSnippet}</code>
              </pre>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default AboutEcosystem;
