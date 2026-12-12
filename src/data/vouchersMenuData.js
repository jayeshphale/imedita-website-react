export const voucherCategories = [
  {
    id: 'cisco-vouchers',
    name: 'Cisco Vouchers',
    desc: 'Official Pearson VUE exam discount vouchers',
    icon: 'Network',
    link: '/voucher/cisco/',
    promo: {
      eyebrow: 'Official Partner',
      title: 'Cisco Exam Vouchers',
      desc: 'Save on official Cisco CCNA & CCNP Pearson VUE certification exam vouchers with verified institutional code delivery.',
      ctaText: 'View Cisco Vouchers'
    },
    vouchers: [
      {
        name: 'Cisco CCNA 200-301 Voucher',
        desc: 'Official Pearson VUE 200-301 Exam Code',
        icon: 'Ticket',
        link: '/voucher/ccna-exam-voucher-discount/'
      },
      {
        name: 'Cisco CCNP Core & Concentration',
        desc: 'Enterprise, Security & DevNet Exam Code',
        icon: 'Award',
        link: '/voucher/ccnp-exam-voucher-discount/'
      },
      {
        name: 'All Cisco Certification Vouchers',
        desc: 'Explore complete Cisco voucher guide & pricing',
        icon: 'Network',
        link: '/voucher/cisco/'
      }
    ]
  },
  {
    id: 'ec-council-vouchers',
    name: 'EC-Council Vouchers',
    desc: 'Authorized CEH v13, CPENT & CyberQ',
    icon: 'Terminal',
    link: '/vouchers/ec-council/',
    promo: {
      eyebrow: 'Authorized Partner',
      title: 'EC-Council Exam Codes',
      desc: 'Official exam vouchers for CEH v13, CPENT, CHFI, CND, CyberQ labs, and remote proctoring tracks.',
      ctaText: 'View EC-Council Vouchers'
    },
    vouchers: [
      { name: 'CEH Exam Voucher', desc: 'Certified Ethical Hacker (312-50)', icon: 'Terminal', link: '/voucher/ceh-exam-voucher-discount/' },
      { name: 'CPENT Exam Voucher', desc: 'Penetration Testing Professional', icon: 'Bug', link: '/voucher/cpent-exam-discount/' },
      { name: 'CHFI Exam Voucher', desc: 'Computer Hacking Forensic Investigator', icon: 'FileSearch', link: '/voucher/chfi-computer-hacking-forensic-investigator/' },
      { name: 'CND Exam Voucher', desc: 'Certified Network Defender', icon: 'Shield', link: '/voucher/cnd-certified-network-defender/' },
      { name: 'EDRP Exam Voucher', desc: 'Disaster Recovery Professional', icon: 'RefreshCw', link: '/voucher/edrp-disaster-recovery-professional/' },
      { name: 'ECIH Exam Voucher', desc: 'Certified Incident Handler', icon: 'AlertTriangle', link: '/voucher/ecih-incident-handling/' },
      { name: 'CTIA Exam Voucher', desc: 'Threat Intelligence Analyst', icon: 'Crosshair', link: '/voucher/ctia-certified-threat-intelligence-analyst/' },
      { name: 'CSA Exam Voucher', desc: 'Certified SOC Analyst', icon: 'Activity', link: '/voucher/csa-certified-soc-analyst-ec-council/' },
      { name: 'ECES Exam Voucher', desc: 'Certified Encryption Specialist', icon: 'Key', link: '/voucher/eces-encryption-specialist/' },
      { name: 'CCSE Exam Voucher', desc: 'Certified Cloud Security Engineer', icon: 'Cloud', link: '/voucher/ccse-cloud-security-engineer/' },
      { name: 'CCT Exam Voucher', desc: 'Cybersecurity Technician', icon: 'CheckSquare', link: '/voucher/cct-cybersecurity-technician-ec-council/' },
      { name: 'ECDE Exam Voucher', desc: 'Certified DevSecOps Engineer', icon: 'Code', link: '/voucher/ec-council-ecde-exam-voucher/' },
      { name: 'CEH iLab Voucher', desc: 'CyberQ 6-Month Cloud Practice Lab', icon: 'Database', link: '/voucher/ceh-ilab-voucher-ceh-lab-cyberq/' },
      { name: 'ECSS Exam Voucher', desc: 'Certified Security Specialist', icon: 'ShieldCheck', link: '/voucher/ecss-security-specialist/' }
    ]
  },
  {
    id: 'comptia-vouchers',
    name: 'CompTIA Vouchers',
    desc: 'Discount vouchers for CompTIA global exams',
    icon: 'Laptop',
    link: '/voucher/comptia/',
    promo: {
      eyebrow: 'CompTIA Vouchers',
      title: 'CompTIA Exam Codes',
      desc: 'Institutional discounts on CompTIA Security+, Network+, CySA+, PenTest+, Linux+, Server+, A+, and Cloud+ vouchers.',
      ctaText: 'View CompTIA Vouchers'
    },
    vouchers: [
      { name: 'CompTIA Security+ Voucher', desc: 'Flagship SY0-701 Cybersecurity Exam', icon: 'Shield', link: '/voucher/comptia-security-plus-exam-voucher/' },
      { name: 'CompTIA Network+ Voucher', desc: 'N10-009 Core Infrastructure Exam', icon: 'Network', link: '/voucher/comptia-network-plus-exam-voucher/' },
      { name: 'CompTIA A+ Voucher', desc: 'Core 1 & Core 2 IT Support Certification', icon: 'Laptop', link: '/voucher/comptia-a-plus-exam-voucher/' },
      { name: 'CompTIA CySA+ Voucher', desc: 'CS0-003 Cybersecurity Analyst Exam', icon: 'Activity', link: '/voucher/comptia-cysa-plus-exam-voucher/' },
      { name: 'CompTIA PenTest+ Voucher', desc: 'PT0-003 Vulnerability Assessment', icon: 'Bug', link: '/voucher/comptia-pentest-plus-exam-voucher/' },
      { name: 'CompTIA Linux+ Voucher', desc: 'XK0-006 Enterprise Linux Systems', icon: 'Terminal', link: '/voucher/comptia-linux-plus-exam-voucher/' },
      { name: 'CompTIA Cloud+ Voucher', desc: 'CV0-004 Multi-Cloud Architecture', icon: 'Cloud', link: '/voucher/comptia-cloud-plus-exam-voucher/' },
      { name: 'CompTIA Server+ Voucher', desc: 'SK0-005 Server Hardware & Storage', icon: 'Server', link: '/voucher/comptia-server-plus-exam-voucher/' }
    ]
  },
  {
    id: 'aws-vouchers',
    name: 'AWS Vouchers',
    desc: 'Official AWS cloud certification discount vouchers',
    icon: 'Cloud',
    link: '/voucher/aws/',
    promo: {
      eyebrow: 'AWS Certification',
      title: 'AWS Cloud Exam Vouchers',
      desc: 'Valid for Pearson VUE proctored exam bookings with email code issuance and scheduling guidance.',
      ctaText: 'View AWS Vouchers'
    },
    vouchers: [
      {
        name: 'AWS Solutions Architect Associate',
        desc: 'Official SAA-C03 Pearson VUE Exam Voucher',
        icon: 'Cloud',
        link: '/voucher/aws-solutions-architect-associate-voucher/'
      },
      {
        name: 'All AWS Certification Vouchers',
        desc: 'Explore complete AWS voucher overview & pricing',
        icon: 'Award',
        link: '/voucher/aws/'
      }
    ]
  },
  {
    id: 'fortinet-vouchers',
    name: 'Fortinet Vouchers',
    desc: 'Official Fortinet NSE 1–NSE 8 discount vouchers',
    icon: 'ShieldCheck',
    link: '/voucher/buy-official-fortinet-exam-vouchers-at-discounted-prices/',
    promo: {
      eyebrow: 'Fortinet NSE Vouchers',
      title: 'Fortinet NSE Exam Vouchers',
      desc: 'Institutional discounts on official Fortinet NSE 1 through NSE 8 Pearson VUE exam registration vouchers.',
      ctaText: 'View Fortinet Vouchers'
    },
    vouchers: [
      {
        name: 'Fortinet NSE 1–8 Exam Vouchers',
        desc: 'Official Pearson VUE Fortinet NSE Discount Voucher',
        icon: 'ShieldCheck',
        link: '/voucher/buy-official-fortinet-exam-vouchers-at-discounted-prices/'
      }
    ]
  }
];
