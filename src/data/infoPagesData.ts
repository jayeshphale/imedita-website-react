import type { InfoPageConfig } from '../types/infoPage';
import {
  EVISA_ELIGIBLE_COUNTRIES_ROWS,
  INDIAN_EMBASSIES_ROWS
} from './visaTablesData';

export const INFO_PAGES: InfoPageConfig[] = [
  {
    slug: 'corporate-training',
    url: '/corporate-training/',
    canonicalUrl: '/corporate-training/',
    kind: 'b2b',
    eyebrow: 'Enterprise Learning & Consulting',
    title: 'Corporate IT & Networking Training Programs | I-Medita',
    metaDescription:
      'Partner with I-Medita for customized corporate IT training and technical consulting across Cisco networking, multi-vendor firewalls, cybersecurity, AWS, and automation.',
    h1: 'Corporate IT & Networking Training Solutions',
    subtitle:
      'Customized enterprise upskilling led by CCIE and multi-vendor certified faculty — equipping IT engineering teams across networking, security, and cloud infrastructure.',
    breadcrumbLabel: 'Corporate Training',
    facts: [
      { label: 'Focus Domains', value: 'Networking, Security & Cloud' },
      { label: 'Delivery Modes', value: 'Onsite Corporate & Live Online' },
      { label: 'Faculty Experience', value: '8–15+ Years Industry Experts' },
      { label: 'Support Desk', value: '+91 87500 04411' }
    ],
    primaryCta: { label: 'Request Corporate Proposal', href: '#enquiry-desk' },
    secondaryCta: { label: 'Explore Course Catalog', href: '/courses/' },
    sections: [
      {
        id: 'about-imedita-enterprise',
        heading: 'About I-Medita Enterprise Training',
        paragraphs: [
          'Welcome to I-Medita, an Ed-Tech and consulting destination with over a decade of expertise specializing in professional networking, cybersecurity, and cloud training solutions for both individuals and organizations.',
          'Our industry-expert-led courses, coupled with bespoke corporate training programs and strategic consulting services, help IT enterprises modernize network infrastructure, accelerate team certifications, and strengthen security operations.'
        ]
      },
      {
        id: 'our-mission',
        heading: 'Our Mission',
        paragraphs: [
          'At I-Medita, our mission is to empower individuals and organizations with the technical knowledge and practical architecture skills needed to thrive in an evolving technology landscape.',
          'We deliver cutting-edge corporate training programs, customized lab bootcamps, and practical consulting solutions tailored to enterprise deployment goals.'
        ]
      },
      {
        id: 'training-capabilities',
        heading: 'Core Corporate Training Tracks',
        cards: [
          {
            badge: 'Enterprise Core',
            label: 'Cisco CCNA, CCNP & CCIE Enterprise',
            href: '/courses/ccie-training/',
            description: 'Enterprise routing, switching, SD-WAN, SD-Access, and large campus fabric engineering.'
          },
          {
            badge: 'Next-Gen Firewalls',
            label: 'Multi-Vendor Security & Firewalls',
            href: '/courses/multi-vendor-training/',
            description: 'Palo Alto, Check Point, Fortinet FortiGate, Cisco Security, ISE, and F5 BIG-IP teams.'
          },
          {
            badge: 'Automation & Cloud',
            label: 'Ansible Automation, DevNet & AWS',
            href: '/courses/ansible-network-automation-training/',
            description: 'Automating multi-vendor network operations with Python, APIs, Ansible, and AWS networking.'
          }
        ]
      }
    ],
    showTrainersStrip: true,
    showEnquiryForm: true,
    enquiryFormTitle: 'Request Customized Corporate Training',
    enquiryFormSubtitle:
      'Share your team size, technology stack, and training mode preferences to receive a tailored proposal.',
    enquiryFormSource: 'corporate_training'
  },
  {
    slug: 'hire-from-us',
    url: '/hire-from-us/',
    canonicalUrl: '/hire-from-us/',
    kind: 'b2b',
    eyebrow: 'Enterprise Talent Placement Cell',
    title: 'Hire Trained Network & Cyber Security Engineers | I-Medita',
    metaDescription:
      'Partner with I-Medita to hire pre-trained Cisco CCNA/CCNP/CCIE, cybersecurity, firewall, and cloud engineers through dedicated campus and online placement drives.',
    h1: 'Hire Trained Network & Cyber Security Engineers',
    subtitle:
      'Elevate your IT infrastructure and SOC engineering teams with candidates trained on physical hardware racks, multi-vendor firewalls, and real enterprise troubleshooting scenarios.',
    breadcrumbLabel: 'Hire from Us',
    facts: [
      { label: 'Candidate Readiness', value: 'Hands-on Hardware & Virtual Labs' },
      { label: 'Key Profiles', value: 'NOC, SOC, Network & Firewall Engineers' },
      { label: 'Mentorship Base', value: 'CCIE & Multi-Vendor Certified Faculty' },
      { label: 'Contact Desk', value: 'info@imedita.com' }
    ],
    primaryCta: { label: 'Submit Hiring Requirement', href: '#enquiry-desk' },
    secondaryCta: { label: 'View Student Success Stories', href: '/success-stories/' },
    sections: [
      {
        id: 'hire-overview',
        heading: 'Elevate Your Team with I-Medita Trained Engineers',
        paragraphs: [
          'With over a decade of expertise, I-Medita specializes in professional networking, cybersecurity, and cloud training. Our practical curriculum trains engineers from foundational routing and switching through enterprise firewall deployment, VPN architecture, and network automation.',
          'Organizations looking to hire pre-evaluated technical candidates can coordinate directly with our placement team for hiring drives, screening assessments, and technical interviews.'
        ]
      },
      {
        id: 'mission-and-standards',
        heading: 'Training Rigor Behind Every Candidate',
        paragraphs: [
          'Our mission is to bridge industry skill gaps through hands-on practical labs, instructor-led mentoring, and scenario-based troubleshooting assessments led by seasoned CCIE and multi-vendor security engineers.'
        ],
        lists: [
          {
            ordered: false,
            items: [
              'Network Support & NOC Engineers (CCNA, CCNP Enterprise routing and switching)',
              'Network Security & Firewall Engineers (Palo Alto, Check Point, Fortinet, Cisco ISE)',
              'SOC & Ethical Hacking Trainees (Threat analysis, incident handling, CEH workflows)',
              'Cloud & Network Automation Engineers (AWS Solutions Architect, Ansible, DevNet)'
            ]
          }
        ]
      }
    ],
    showTrainersStrip: true,
    showEnquiryForm: true,
    enquiryFormTitle: 'Post Your Hiring Requirement',
    enquiryFormSubtitle:
      'Share target engineering roles, location, and hiring timeline and our placement cell will connect shortly.',
    enquiryFormSource: 'hire_from_us'
  },
  {
    slug: 'industrial-visit',
    url: '/industrial-visit/',
    canonicalUrl: '/industrial-visit/',
    kind: 'b2b',
    eyebrow: 'Campus & College Workshops — Pune',
    title: 'Industrial Visit in Pune – Cisco Networking Labs | I-Medita',
    metaDescription:
      'Plan a college industrial visit at I-Medita Baner, Pune to explore live Cisco networking labs, security racks, datacenter setups, and career guidance sessions.',
    h1: 'Industrial Visit in Pune – Explore Cisco Networking Labs',
    subtitle:
      'Hands-on 3–4 hour campus exposure sessions for engineering colleges at I-Medita Baner, Pune covering Enterprise Networking, Network Security, Data Center, Cyber Security, and Cloud Computing.',
    breadcrumbLabel: 'Industrial Visit',
    facts: [
      { label: 'Session Duration', value: '3–4 Hours (10 AM to 2 PM IST)' },
      { label: 'Fee Per Participant', value: 'Rs. 300 per participant' },
      { label: 'Inclusions', value: 'Snacks & Participation Certificates' },
      { label: 'Location', value: 'Baner Road, Pune 411045' }
    ],
    primaryCta: { label: 'Book College Visit', href: '#enquiry-desk' },
    secondaryCta: { label: 'View Lab Gallery', href: '/gallery/' },
    sections: [
      {
        id: 'industrial-visit-details',
        heading: 'Planning an Industrial Visit for Your College Students?',
        paragraphs: [
          'I-Medita welcomes engineering colleges and polytechnic institutions to experience real enterprise networking racks, datacenter hardware, and firewall topologies in action at our Pune center.',
          'Each session blends live technical demonstrations from experienced engineers with career guidance across modern networking and cybersecurity pathways.'
        ],
        lists: [
          {
            ordered: false,
            items: [
              'Session Duration: 3–4 Hours (10 AM to 2 PM IST)',
              'Cost: Rs. 300 per participant',
              'Address: Second Floor, Aditi Samruddhi Commercial Building, Baner Road, Baner, Pune, Maharashtra 411045',
              'Technology Focus: Networking, Network Security, Data Center, Cyber Security, Cloud Computing',
              'Participant Benefits: Snacks and Certificates will be provided to all participants'
            ]
          }
        ]
      },
      {
        id: 'recent-colleges-list',
        heading: 'Recent Colleges & Institutes Hosted for Industrial Visits',
        lists: [
          {
            ordered: false,
            items: [
              'Zeal College of Engineering and Research, Pune',
              'JSPM Narhe Technical Campus',
              'VIT Bhopal University',
              'School of Management, D. Y. Patil University Ambi',
              'Sarvajanik College of Engineering and Technology',
              'Sandip Institute of Engineering & Management, Nashik',
              'M.H. Saboo Siddik College of Engineering, Mumbai',
              'Sinhgad Institute of Technology, Lonavala',
              'G.H. Raisoni College of Engineering, Pune',
              'R.D. & S.H. National Science College, Mumbai',
              'A.R. Kalsekar Polytechnic, Mumbai',
              'Kapol College of Management and Technology, Mumbai',
              'Government Polytechnic, Pune',
              'Navsahyadri Group of Institutes, Pune',
              'Pillai HOC Polytechnic, Rasayani, Raigad',
              'Marathwada Mitra Mandal’s College of Engineering, Pune',
              'K.J. Somaiya Polytechnic',
              'S.B. Patil College of Engineering',
              'Deogiri Institute of Engineering, Aurangabad'
            ]
          }
        ]
      }
    ],
    showEnquiryForm: true,
    enquiryFormTitle: 'Schedule a College Industrial Visit',
    enquiryFormSubtitle:
      'Share your college name, preferred date, student count, and faculty coordinator details.',
    enquiryFormSource: 'industrial_visit'
  },
  {
    slug: 'privacy-policy',
    url: '/privacy-policy/',
    canonicalUrl: '/privacy-policy/',
    kind: 'legal',
    eyebrow: 'Legal & Compliance',
    title: 'Privacy Policy | I-Medita Learning Solutions',
    metaDescription:
      'Privacy Policy for I-Medita Learning Solutions Private Limited explaining how personal information is collected, used, secured, and protected.',
    h1: 'Privacy Policy',
    subtitle:
      'How I-Medita Learning Solutions Private Limited collects, uses, safeguards, and handles personal information across our website and training services.',
    breadcrumbLabel: 'Privacy Policy',
    sections: [
      {
        id: 'privacy-intro',
        heading: 'Overview',
        paragraphs: [
          'Thank you for choosing I-MEDITA Learning Solutions Private Limited (“I-MEDITA,” “we,” “us,” or “our”). This Privacy Policy outlines how we collect, use, disclose, and safeguard your personal information when you access our website, https://www.imedita.com/ (“Website”), and the services provided by I-MEDITA.',
          'By using our Website and services, you agree to the terms and conditions of this Privacy Policy. Please review this Privacy Policy carefully.'
        ]
      },
      {
        id: 'information-collected',
        heading: '1. Information We Collect',
        paragraphs: ['1.1 Personal Information — We may collect personal information from you, including but not limited to:'],
        lists: [
          {
            ordered: false,
            items: [
              'Contact Information (e.g., name, email address, phone number)',
              'Demographic Information (e.g., age, gender, location)',
              'Account Information (e.g., username, password)',
              'Payment Information (e.g., payment card or billing details processed via authorized gateways)'
            ]
          }
        ]
      },
      {
        id: 'usage-information',
        heading: '1.2 Usage Information',
        paragraphs: ['We may automatically collect information about your use of our Website, including:'],
        lists: [
          {
            ordered: false,
            items: [
              'Log Data (e.g., IP address, browser type, access times)',
              'Device Information (e.g., device type, operating system)'
            ]
          }
        ]
      },
      {
        id: 'how-we-use-info',
        heading: '2. How We Use Your Information',
        paragraphs: ['2.1 Providing Services — We use your information to deliver our educational and consulting services, including:'],
        lists: [
          {
            ordered: false,
            items: [
              'Facilitating live offline and online classes',
              'Providing access to video-based self-paced courses',
              'Offering consulting and managed IT services',
              'Enabling online lab access'
            ]
          },
          {
            ordered: false,
            items: [
              'Respond to inquiries and provide support',
              'Send important updates and announcements',
              'Deliver marketing and promotional materials (with opt-out options)'
            ]
          }
        ]
      },
      {
        id: 'sharing-security-rights',
        heading: '3. Information Sharing, Security & Your Choices',
        paragraphs: [
          '3.1 Third-Party Service Providers: We may share your information with trusted third-party service providers to assist us in delivering our services, such as payment processing, analytics, and IT support.',
          '3.2 Legal Compliance: We may disclose your information when required by law or in response to legal requests.',
          '4. Security: We implement reasonable security measures to protect your information from unauthorized access and disclosure. However, no data transmission over the internet can be guaranteed to be completely secure.',
          '5. Your Choices: You have the right to access, correct, or delete your personal information, opt-out of marketing communications, and disable cookies through your browser settings.',
          '6. Children’s Privacy: Our services are not intended for children under the age of 13. We do not knowingly collect or solicit personal information from children.',
          '7. Changes to this Privacy Policy: We may update this Privacy Policy to reflect changes in our practices. We will notify you of any material changes via email or by prominently posting a notice on our Website.'
        ]
      },
      {
        id: 'privacy-contact',
        heading: '8. Contact Us',
        paragraphs: [
          'If you have any questions or concerns about this Privacy Policy, please contact us at:',
          'I-MEDITA Learning Solutions Private Limited, Second Floor, Aditi Samruddhi Building, Baner Road, Baner, Pune, Maharashtra, India – 411045 | Email: info@imedita.com'
        ]
      }
    ]
  },
  {
    slug: 'refund-policy',
    url: '/refund-policy/',
    canonicalUrl: '/refund-policy/',
    kind: 'legal',
    eyebrow: 'Fee Terms & Governance',
    title: 'Payment, Late Fees & Refund Policies | I-Medita',
    metaDescription:
      'Review official fee payment rules, no-refund policy, batch scheduling, attendance terms, lab access windows, and Pune jurisdiction terms at I-Medita.',
    h1: 'Payment, Late Fees & Refund Policies',
    subtitle:
      'By enrolling in I-Medita Learning Solutions programs, candidates agree to comply with the official fee payment, batch allocation, and non-refund policies outlined below.',
    breadcrumbLabel: 'Refund Policy',
    sections: [
      {
        id: 'fee-and-refund',
        heading: '1. Fee Payment & 2. No Refund Policy',
        paragraphs: [
          '1. Fee Payment: All course fees must be paid in advance or as per the agreed payment schedule. Admission is confirmed only after receipt of payment.',
          '2. No Refund Policy: All fees once paid are non-refundable and non-transferable under any circumstances. This includes cases such as:'
        ],
        lists: [
          {
            ordered: false,
            items: [
              'Withdrawal from the course',
              'Not attending classes',
              'Leaving the course midway',
              'Change in personal or professional situation'
            ]
          }
        ]
      },
      {
        id: 'terms-batch-attendance',
        heading: '3. Acceptance, 4. Batch & Schedule, 5. Attendance & Responsibility',
        paragraphs: [
          '3. Acceptance of Terms: By making the payment, the student/guardian automatically agrees to all terms and conditions of the institute. No separate signature is required.'
        ],
        lists: [
          {
            ordered: false,
            items: [
              '4. Batch & Schedule: The institute reserves the right to change batch timings, trainers, or schedule if required. Classes will be conducted as per availability and planning.',
              '5. Attendance & Responsibility: Regular attendance is the student’s responsibility. The institute is not responsible if a student misses any session. Recorded sessions (if provided) are for support only.'
            ]
          }
        ]
      },
      {
        id: 'access-conduct-certs',
        heading: '6. Course Access, 7. Conduct, 8. Certification & 9. Technical Setup',
        lists: [
          {
            ordered: false,
            items: [
              '6. Course Access: Course access (online/offline) is limited to the duration provided at the time of enrollment. Extension of access is not guaranteed and may be chargeable.',
              '7. Conduct & Discipline: Students must maintain proper behavior during classes. Misconduct may lead to suspension without any refund.',
              '8. Certification: Certificates will be provided only after successful completion of the course (if applicable) and full payment of fees.',
              '9. Technical Issues: For online training, students must ensure proper internet and system setup. The institute is not responsible for technical problems at the student’s end.'
            ]
          }
        ]
      },
      {
        id: 'receipt-jurisdiction',
        heading: '10. Receipts, 11. Management Rights & 12. Legal Jurisdiction',
        paragraphs: [
          '10. System Generated Receipt: Candidate will receive system-generated payment receipts, and no signature is required on the receipts. Payment of fees confirms acceptance of all policies.',
          '11. Management Rights: The institute reserves the right to update or change policies at any time without prior notice.',
          '12. Legal Jurisdiction: Any dispute will be subject to the jurisdiction of courts in Pune, Maharashtra.'
        ]
      }
    ]
  },
  {
    slug: 'terms-and-policies',
    url: '/terms-and-policies/',
    canonicalUrl: '/terms-and-policies/',
    kind: 'legal',
    eyebrow: 'Website Terms & Legal Policy',
    title: 'Terms of Use | I-Medita Learning Solutions',
    metaDescription:
      'Official Terms of Use governing access to the I-Medita website, intellectual property rights, acceptable use, limitation of liability, and Pune legal jurisdiction.',
    h1: 'Terms of Use',
    subtitle:
      'By accessing or using the I-MEDITA Learning Solutions Private Limited website and services, you agree to comply with and be bound by the Terms of Use below.',
    breadcrumbLabel: 'Terms of Use',
    sections: [
      {
        id: 'terms-acceptance',
        heading: '1. Acceptance & 2. Use of the Website',
        paragraphs: [
          '1. Acceptance of Terms: By accessing or using our Website, you acknowledge that you have read, understood, and agree to be bound by these Terms of Use. These terms apply to all visitors, users, and others who access or use the Website.',
          '2.1 Eligibility: You must be at least 18 years old or have the necessary legal capacity to enter into these Terms of Use. If you are using the Website on behalf of an organization, you represent and warrant that you have the authority to bind that organization.',
          '2.2 User Account: To access certain features of the Website, you may be required to create a user account. You are responsible for maintaining confidentiality of account credentials and activities under your account.',
          '2.3 Prohibited Activities: You agree not to engage in prohibited activities including unauthorized access to the Website, automated data scraping, or disrupting Website operations.'
        ]
      },
      {
        id: 'terms-ip-privacy',
        heading: '3. Intellectual Property & 4. Privacy & 5. Termination',
        paragraphs: [
          '3.1 Ownership: All content on the Website, including text, graphics, logos, images, videos, and software, is the property of I-MEDITA or its licensors and is protected by intellectual property laws.',
          '3.2 Use of Content: You may not reproduce, distribute, modify, download, or create derivative works from any content on the Website without express written consent of I-MEDITA.',
          '4. Privacy: Please review our Privacy Policy (/privacy-policy/) to understand how we collect, use, and disclose your personal information.',
          '5. Termination: We reserve the right to terminate or suspend your access to the Website at any time without notice for any reason, including violation of these Terms of Use.'
        ]
      },
      {
        id: 'terms-liability-law',
        heading: '6. Disclaimers, 7. Liability, 8. Governing Law & 9–10. Contact',
        paragraphs: [
          '6. Disclaimer of Warranties: The Website is provided “as is” and “as available” without any warranties of any kind, either express or implied. You use the Website at your own risk.',
          '7. Limitation of Liability: I-MEDITA, its directors, employees, or affiliates shall not be liable for any direct, indirect, incidental, special, or consequential damages arising out of or connected with the use of the Website.',
          '8. Governing Law: These Terms of Use are governed by the laws of the Republic of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Pune, Maharashtra.',
          '9. Changes to Terms of Use: We reserve the right to update or modify these Terms of Use at any time without prior notice.',
          '10. Contact Us: I-MEDITA Learning Solutions Private Limited, Second Floor, Aditi Samruddhi Building, Baner Road, Baner, Pune, Maharashtra, India – 411045 | Email: info@imedita.com'
        ]
      }
    ]
  },
  {
    slug: 'payment-modes',
    url: '/payment-modes/',
    canonicalUrl: '/payment-modes/',
    kind: 'utility',
    eyebrow: 'Authorized Fee Payment Channels',
    title: 'Payment Modes & Bank Transfer Details | I-Medita',
    metaDescription:
      'Pay training and voucher fees at I-Medita securely via UPI, Credit/Debit Card, Net Banking, No-Cost EMI, PayPal, Purchase Orders, Cheques, or Kotak Bank NEFT/RTGS.',
    h1: 'Authorized Payment Modes',
    subtitle:
      'Choose any verified payment channel below — online payment gateway, Kotak Mahindra Bank NEFT/RTGS/IMPS transfer, corporate Purchase Order, or UPI.',
    breadcrumbLabel: 'Payment Modes',
    primaryCta: { label: 'Open Online Payment Gateway', href: '/myfees/' },
    secondaryCta: { label: 'View Fee & Refund Policies', href: '/refund-policy/' },
    sections: [
      {
        id: 'bank-transfer-neft',
        heading: 'NEFT / RTGS / IMPS / Bank Wire Transfer (Indian Rupees)',
        paragraphs: [
          'Use the official I-Medita Learning Solutions Private Limited current account below for NEFT, RTGS, IMPS, and corporate bank transfers:'
        ],
        lists: [
          {
            ordered: false,
            items: [
              'Account Name: I-Medita Learning Solutions Private Limited',
              'Bank Name: Kotak Mahindra Bank',
              'Account Number: 9612002464',
              'IFSC Code: KKBK0001767',
              'SWIFT Code: KKBKINBB',
              'Branch: Baner Road, Baner, Pune'
            ]
          }
        ]
      },
      {
        id: 'digital-and-corporate-modes',
        heading: 'Online Cards, UPI, PayPal, Cheques & Purchase Orders',
        lists: [
          {
            ordered: false,
            items: [
              'Credit Card & Debit Card: Visa, Mastercard, and domestic RuPay supported via our online Razorpay gateway.',
              'UPI & Payment Wallets: Instant scan-and-pay UPI QR and popular Indian payment wallets.',
              'PayPal & International Wire: Dedicated international USD & INR card payment portals for overseas trainees.',
              'Purchase Orders (Corporate): Email official company Purchase Orders to info@imedita.com for B2B invoicing.',
              'Cheques & Demand Drafts: Accepted at the Pune office payable to I-Medita Learning Solutions Private Limited.'
            ]
          }
        ],
        cards: [
          {
            badge: 'Instant Checkout',
            label: 'Proceed to Online Fee Portal (/myfees/)',
            href: '/myfees/',
            description: 'Direct access to official Razorpay INR/USD portals and UPI Scan & Pay instructions.'
          }
        ]
      }
    ]
  },
  {
    slug: 'myfees',
    url: '/myfees/',
    canonicalUrl: '/myfees/',
    kind: 'utility',
    eyebrow: 'Official Fee Portal',
    title: 'Online Payment Gateway | Pay Training Fees | I-Medita',
    metaDescription:
      'Pay your I-Medita training fees online safely via UPI Scan & Pay or official Razorpay portals for INR Cards, Net-Banking, No-Cost EMI, and USD International Cards.',
    h1: 'Online Payment Gateway',
    subtitle:
      'Select your currency and preferred payment channel below to proceed to I-Medita’s verified payment checkout links.',
    breadcrumbLabel: 'Online Payment Gateway',
    secondaryCta: { label: 'View Bank Transfer Details', href: '/payment-modes/' },
    sections: [
      {
        id: 'verified-gateways',
        heading: 'Select Your Payment Channel',
        paragraphs: [
          'All fees paid are governed by the official I-Medita Payment & Refund Policy (/refund-policy/). For invoice confirmation or EMI guidance before paying, call +91 87500 04411.'
        ],
        cards: [
          {
            badge: 'UPI QR PDF',
            label: 'Pay via UPI (Scan and Pay)',
            href: 'https://s3.ap-south-1.amazonaws.com/imedita.com/payment/ICICI-AG-TRN.pdf',
            external: true,
            description: 'Open official I-Medita UPI Scan & Pay merchant QR sheet (PDF).'
          },
          {
            badge: 'India — INR',
            label: 'Pay in INR (CC / DC / Net-Banking / No-Cost EMI)',
            href: 'https://pages.razorpay.com/imedita-5',
            external: true,
            description: 'Domestic INR payments including cards, net banking, and eligible No-Cost EMI plans.'
          },
          {
            badge: 'India — Int. Cards',
            label: 'Pay in INR (International Cards)',
            href: 'https://pages.razorpay.com/imedita-india-2026',
            external: true,
            description: 'Razorpay INR checkout enabled for international Visa/Mastercard billing.'
          },
          {
            badge: 'Global — USD',
            label: 'Pay in USD (International Cards / PayPal)',
            href: 'https://pages.razorpay.com/imedita-int-2026',
            external: true,
            description: 'International student USD fee portal via Razorpay.'
          }
        ]
      }
    ]
  },
  {
    slug: 'submit-support-ticket',
    url: '/submit-support-ticket/',
    canonicalUrl: '/submit-support-ticket/',
    kind: 'utility',
    eyebrow: 'Student & Lab Support Desk',
    title: 'Submit Support Ticket | Student & Lab Help | I-Medita',
    metaDescription:
      'Submit a technical lab, LMS access, batch schedule, or student support ticket to the I-Medita support desk for 24–48 hour resolution.',
    h1: 'Submit Support Ticket',
    subtitle:
      'Submit your support request here, and our technical & student operations team will review and respond within 24–48 hours.',
    breadcrumbLabel: 'Submit Support Ticket',
    facts: [
      { label: 'Target SLA', value: '24–48 Business Hours' },
      { label: 'Direct Phone Desk', value: '+91 87500 04411' },
      { label: 'Support Email', value: 'info@imedita.com' }
    ],
    sections: [
      {
        id: 'ticket-guidelines',
        heading: 'How Our Support Desk Processes Your Request',
        paragraphs: [
          'A reference ID is generated immediately once your support ticket is persisted by our backend desk. Please include your registered email address, enrolled batch name, and a clear description of any lab access, LMS, or scheduling issue so we can resolve it quickly.',
          'We appreciate your inquiry and thank you for your patience while our engineers investigate.'
        ]
      }
    ],
    showEnquiryForm: true,
    enquiryFormTitle: 'Create Support Ticket',
    enquiryFormSubtitle:
      'Describe your lab, LMS, fee receipt, or scheduling query below. You will receive a confirmed reference ID upon submission.',
    enquiryFormSource: 'support_ticket'
  },
  {
    slug: 'visa-help-desk',
    url: '/visa-help-desk/',
    canonicalUrl: '/visa-help-desk/',
    kind: 'international',
    eyebrow: 'International Student Desk',
    title: 'Visa Help Desk – India E-Visa & Training Invitation Support | I-Medita',
    metaDescription:
      'Complete guide for international trainees travelling to India for CCNA, CCNP, CCIE, and security bootcamps — 161+ E-Visa countries, invitation letters, airport pickup & embassies.',
    h1: 'International Student Visa Help Desk',
    subtitle:
      'Step-by-step E-Visa (Visa on Arrival) and Indian Embassy invitation letter assistance for international engineers joining I-Medita classroom bootcamps in India.',
    breadcrumbLabel: 'Visa Help Desk',
    facts: [
      { label: 'E-Visa Eligible Nationals', value: '161+ Countries' },
      { label: 'E-Visa Validity & Fee', value: '60 Days | $60 USD (Gov Fee)' },
      { label: 'Invitation Doc Release', value: '3–4 Business Days' },
      { label: 'Registration Fee', value: '$500 USD (Included in Tuition)' }
    ],
    primaryCta: { label: 'Request Visa Invitation Support', href: '#enquiry-desk' },
    secondaryCta: { label: 'Accommodation & Stay', href: '/accommodation-and-stay/' },
    sections: [
      {
        id: 'e-visa-overview',
        heading: 'E-Visa (Visa on Arrival) Assistance & Process',
        paragraphs: [
          'Passport holders of over 161 countries can avail Government of India online E-Visa services before travelling for training.',
          'Note on government timelines & requirements: E-Tourist Visa processing requires submitting the online application and fee at least 4 days before the expected arrival date in India (official reference fee listed at $60; verify current portal rates on https://indianvisaonline.gov.in/). Validity is typically 60 days from date of arrival. Ensure your Electronic Travel Authorization (ETA) status shows GRANTED at https://indianvisaonline.gov.in/visa/StatusEnquiry before flying.'
        ]
      },
      {
        id: 'indian-entry-airports',
        heading: 'Indian Airports Accepting E-Visas',
        paragraphs: [
          'Approved E-Visa entry points include Ahmedabad, Amritsar, Bengaluru, Bhubaneshwar, Bagdogra, Calicut, Chennai, Chandigarh, Cochin, Coimbatore, Delhi, Gaya, Goa, Guwahati, Hyderabad, Jaipur, Kolkata, Lucknow, Madurai, Mangalore, Mumbai, Nagpur, Port Blair, Pune, Tiruchirapalli, Trivandrum, Varanasi, and Visakhapatnam.'
        ]
      },
      {
        id: 'general-visa-process',
        heading: 'Step-by-Step I-Medita Training Visa Invitation Process',
        paragraphs: [
          'International trainees applying either through an Indian Embassy or E-Visa follow these 5 steps. To get your official Invitation Letter and legal supporting documents issued within 3–4 business days, complete enrollment with the $500 USD registration deposit (adjusted inside your total training fee) and email your transfer confirmation alongside scanned passport and photograph copies to info@imedita.com.'
        ],
        lists: [
          {
            ordered: true,
            items: [
              'Choose the desired training course and complete enrollment by paying the $500 USD registration deposit.',
              'Email fund transfer confirmation, a recent white-background passport photograph, and passport bio page soft copy.',
              'I-Medita issues your official Invitation Letter, fee receipt, invoice, and Admission Letter within 3–4 business days.',
              'Submit your Visa application online via Indian E-Visa or at your nearest Indian Embassy / High Commission.',
              'Verify GRANTED ETA / Visa stamp, book flights, and coordinate 24/7 airport pickup with our desk.'
            ]
          }
        ]
      },
      {
        id: 'required-documents',
        heading: 'Documents Required for Embassy Visa Applications',
        lists: [
          {
            ordered: false,
            items: [
              'Copy of Visa Application Form (filled online)',
              'Valid Passport (with sufficient remaining validity)',
              'Recent white-background passport photographs',
              'Invitation Letter (from I-Medita Training Institute)',
              'Registration Fee Receipt (from I-Medita)',
              'Payment Invoice (from I-Medita)',
              'Training Admission Letter (from I-Medita)',
              'Copy of institute legal registration certificate / MOA (from I-Medita)',
              'Bank account statement (in special cases demonstrating financial sponsorship)'
            ]
          }
        ]
      },
      {
        id: 'evisa-countries-table',
        heading: 'E-Visa Eligible Countries & Territories Reference',
        table: {
          caption: 'Countries and territories eligible for Indian E-Visa service as documented by I-Medita',
          headers: EVISA_ELIGIBLE_COUNTRIES_ROWS[0] || ['Country Group 1', 'Country Group 2', 'Country Group 3', 'Country Group 4'],
          rows: EVISA_ELIGIBLE_COUNTRIES_ROWS.slice(1)
        }
      },
      {
        id: 'indian-embassies-table',
        heading: 'Reference List of Indian Embassies & High Commissions',
        table: {
          caption: 'Indian Embassy addresses and websites for international trainees',
          headers: ['Country / City', 'Embassy / Mission Address', 'Official Website'],
          rows: INDIAN_EMBASSIES_ROWS
        }
      }
    ],
    showEnquiryForm: true,
    enquiryFormTitle: 'Request International Visa & Invitation Letter',
    enquiryFormSubtitle:
      'Tell us your country, preferred training track, and tentative arrival dates in India.',
    enquiryFormSource: 'visa_help_desk'
  },
  {
    slug: 'accommodation-and-stay',
    url: '/accommodation-and-stay/',
    canonicalUrl: '/accommodation-and-stay/',
    kind: 'international',
    eyebrow: 'Outstation & International Trainee Support',
    title: 'Accommodation and Stay Near I-Medita Campus | I-Medita',
    metaDescription:
      'I-Medita coordinates comfortable nearby hotel and guest house accommodation with Wi-Fi, AC, laundry, power backup, and multi-cuisine food options near campus.',
    h1: 'Accommodation and Stay Support',
    subtitle:
      'I-Medita collaborates with verified nearby hotels and guest houses within easy commute of our campus so outstation and international learners can focus cleanly on technical training.',
    breadcrumbLabel: 'Accommodation & Stay',
    facts: [
      { label: 'Proximity', value: 'Within 4 Miles Radius of Campus' },
      { label: 'Packages', value: 'Custom Stay + Airport Pickup Support' },
      { label: 'Food Availability', value: 'Indian, Chinese & Continental Nearby' }
    ],
    primaryCta: { label: 'Request Stay Assistance', href: '#enquiry-desk' },
    secondaryCta: { label: 'International Visa Help Desk', href: '/visa-help-desk/' },
    sections: [
      {
        id: 'stay-amenities',
        heading: 'Verified Facilities & Living Amenities',
        paragraphs: [
          'Focus on your intensive lab preparation while our hospitality coordination team helps arrange comfortable single or shared stays matching your budget and duration.'
        ],
        lists: [
          {
            ordered: false,
            items: [
              'Wi-Fi Internet connectivity for remote lab study',
              'Air Conditioned (AC) rooms and TV',
              'Clean en suite bathrooms and power backup',
              'Laundry services on request and parking facility',
              'Access to nearby fitness gyms, wellness centers, and swimming pools',
              'Flexible self-booking OR concierge hotel reservation arranged by the I-Medita desk'
            ]
          }
        ]
      }
    ],
    showTrainersStrip: true,
    showEnquiryForm: true,
    enquiryFormTitle: 'Arrange Training Stay & Airport Pickup',
    enquiryFormSubtitle:
      'Let us know your batch dates, room preference, and whether you need airport pickup.',
    enquiryFormSource: 'accommodation_stay'
  },
  {
    slug: 'frequently-asked-questions',
    url: '/frequently-asked-questions/',
    canonicalUrl: '/frequently-asked-questions/',
    kind: 'faq-hub',
    eyebrow: 'Candidate Knowledge Base',
    title: 'Frequently Asked Questions (FAQs) | Training, Fees, Visa & Stay | I-Medita',
    metaDescription:
      'Answers to common questions about I-Medita classroom & online training, batch size limits (max 20 students), fee payments, hostel stays, food, and travel/visa rules.',
    h1: 'Frequently Asked Questions',
    subtitle:
      'Get direct answers to common questions about I-Medita courses, class batch sizes, training modes, payment options, accommodation, and international travel/visa arrangements.',
    breadcrumbLabel: 'Frequently Asked Questions',
    primaryCta: { label: 'Register for Free Demo', href: '/register-for-demo/' },
    secondaryCta: { label: 'Submit a Support Query', href: '/submit-support-ticket/' },
    sections: [],
    faqGroups: [
      {
        title: 'General FAQs — Institute, Batches & Training Formats',
        items: [
          {
            question: 'What is I-Medita and why should I choose I-Medita over other training providers?',
            answer:
              'I-Medita Learning Solutions Pvt. Ltd. focuses on practical skill-oriented training across Cisco, Checkpoint, Palo Alto, Fortinet, F5, AWS, and cybersecurity. Training programs include hands-on practical labs, 24/7 lab access, industry faculty instruction, assignments, doubt sessions, and backup classes.'
          },
          {
            question: 'What training options are available for I-Medita courses?',
            answer:
              'Training is delivered through Instructor-Led Physical Classroom training, Instructor-Led Live Online training, 1-on-1 custom bootcamps, and video-supported self-paced study tracks.'
          },
          {
            question: 'Where are your training centers located?',
            answer:
              'I-Medita lists two training center addresses in its published FAQ: Pune Headquarters (2nd Floor, Aditi Samruddhi Building, Baner Road, Baner, Pune, Maharashtra 411045) and Delhi/NCR (M-44, Basement, Old DLF Colony, Sector 14, Gurugram, Haryana 122001). Always confirm current physical classroom batch availability for your specific course before booking travel.'
          },
          {
            question: 'I received an email from imeditaindia@gmail.com. Is it an official email ID?',
            answer:
              'Yes, imeditaindia@gmail.com is used as an alternate official email address alongside @imedita.com addresses in case corporate firewalls filter external domains.'
          },
          {
            question: 'In which language are the training courses held?',
            answer:
              'Training classes are held in English for international candidates, and in combined English and Hindi (or pure English batches on schedule) for domestic Indian candidates.'
          },
          {
            question: 'What is the maximum number of participants in training classes?',
            answer:
              'Training classes are capped at a maximum of 20 students to preserve individual mentor attention during hands-on rack labs.'
          },
          {
            question: 'How do I register or cancel a training enrollment?',
            answer:
              'You can register via online portal or phone support at +91-8750004411. For cancellation queries regarding an upcoming enrollment, email info@imedita.com and our service desk responds within 2 business days (subject to our published Refund Policy).'
          },
          {
            question: 'Will training documents and study material be provided?',
            answer:
              'Yes. Study materials, workbooks, and lab topologies are provided during your training program and are included within your program enrollment.'
          }
        ]
      },
      {
        title: 'Pricing & Payment FAQs',
        items: [
          {
            question: 'Is the registration deposit part of the total course fee?',
            answer:
              'Yes. Any registration fee deposited to reserve your batch seat counts toward your total course fee — only the remaining balance is due upon batch commencement.'
          },
          {
            question: 'Does published training pricing include taxes?',
            answer:
              'Yes, fee breakdowns shared by our admissions team are structured inclusive of applicable taxes.'
          },
          {
            question: 'What payment modes do you accept?',
            answer:
              'We accept Direct Bank Transfer (NEFT/RTGS/IMPS), Net Banking, Credit & Debit Cards, UPI & Wallets, PayPal, Western Union, Cheques, Demand Drafts, and eligible EMIs.'
          }
        ]
      },
      {
        title: 'Stay, Food, Travel & Visa FAQs',
        items: [
          {
            question: 'How far are partner accommodations from I-Medita?',
            answer:
              'Partner hotels and guest houses are located within a 4-mile radius of the training center, and learners may also book independently.'
          },
          {
            question: 'What kind of food is available near campus?',
            answer:
              'Indian, Chinese, and continental restaurants and tiffin services are widely available near the campus.'
          },
          {
            question: 'Do you have combined packages for international trainees?',
            answer:
              'Yes, custom international bundles combining training, stay, meals, airport pickup/drop, and certification coordination are available on request via info@imedita.com.'
          },
          {
            question: 'What visa type applies and do you provide airport pickup?',
            answer:
              'Trainees typically travel on a Tourist Visa, E-Visa, or Student Visa depending on duration and nationality. 24/7 airport pickup can be coordinated in advance for both Pune Airport and Indira Gandhi International Airport (New Delhi). Note that local tourist SIM cards in India typically validate for 3 months or until visa expiry.'
          }
        ]
      }
    ]
  },
  {
    slug: 'register-for-demo',
    url: '/register-for-demo/',
    canonicalUrl: '/register-for-demo/',
    kind: 'utility',
    eyebrow: 'Free Career Counseling & Demo',
    title: 'Register for a Free Networking & Cybersecurity Demo Session | I-Medita',
    metaDescription:
      'Book a free live technical demo session with I-Medita’s CCIE faculty covering CCNA, CCNP, CCIE, Firewalls, Ethical Hacking, and AWS.',
    h1: 'Register for a Free Technical Demo Class',
    subtitle:
      'Attend a live instructor-led orientation session to evaluate our teaching style, view physical rack topologies, review career roadmaps, and clarify syllabus queries.',
    breadcrumbLabel: 'Register for Demo',
    facts: [
      { label: 'Session Cost', value: 'Free (No Obligation)' },
      { label: 'Format', value: 'Live Online / Campus Demo' },
      { label: 'Direct Counseling', value: '+91 87500 04411' }
    ],
    primaryCta: { label: 'Book Demo Seat Now', href: '#enquiry-desk' },
    secondaryCta: { label: 'Browse All Courses', href: '/courses/' },
    sections: [
      {
        id: 'what-demo-covers',
        heading: 'What to Expect in Your Demo Session',
        lists: [
          {
            ordered: false,
            items: [
              'Live walkthrough of physical hardware racks and multi-vendor firewall lab topologies',
              'Track selection guidance between CCNA, CCNP Enterprise/Security, CCIE, AWS, and Firewalls',
              'Clear breakdown of prerequisites, lab hours, certification exam paths, and batch timings',
              'Direct Q&A session with senior CCIE and security instructors'
            ]
          }
        ]
      }
    ],
    showTrainersStrip: true,
    showEnquiryForm: true,
    enquiryFormTitle: 'Book Your Free Demo Class',
    enquiryFormSubtitle: 'Fill in your contact details to reserve your upcoming demo batch slot.',
    enquiryFormSource: 'register_for_demo'
  },
  {
    slug: 'interview-guides',
    url: '/interview-guides/',
    canonicalUrl: '/interview-guides/',
    kind: 'resource-hub',
    eyebrow: 'Free Technical Prep Library',
    title: 'Free Networking & Cyber Security Interview Guides | I-Medita',
    metaDescription:
      'Access all 25 comprehensive I-Medita technical interview Q&A guides covering CCNA, CCNP, CCIE, BGP, OSPF, Palo Alto, Fortinet, Cyber Security, Ethical Hacking & F5.',
    h1: 'Free Networking & Security Interview Guides',
    subtitle:
      'Explore I-Medita’s curated library of protocol deep-dives and scenario-based interview Q&As prepared by experienced CCIE and cybersecurity mentors.',
    breadcrumbLabel: 'Interview Guides',
    primaryCta: { label: 'Browse Full Blog Directory', href: '/blog/' },
    secondaryCta: { label: 'Free Resume Templates', href: '/resume-samples/' },
    sections: [
      {
        id: 'interview-hub-intro',
        heading: 'Structured Interview Prep Across Enterprise Tracks',
        paragraphs: [
          'From OSI fundamentals and STP/OSPF/BGP troubleshooting to Palo Alto App-ID packet flow and Cyber Security SOC interviews, use the complete collection of 25 free question-and-answer guides below.'
        ]
      }
    ],
    blogFilterTag: 'interview-qa'
  },
  {
    slug: 'resume-samples',
    url: '/resume-samples/',
    canonicalUrl: '/resume-samples/',
    kind: 'resource-hub',
    eyebrow: 'Career Readiness Templates',
    title: 'Free Network & Security Engineer Resume Samples | I-Medita',
    metaDescription:
      'Downloadable ATS-friendly resume templates and real skill section examples for CCNA Network Engineers and Cyber Security / Firewall Engineers.',
    h1: 'Free Network & Security Resume Samples',
    subtitle:
      'Practical ATS-aligned resume structures tailored for fresher networking graduates, CCNA candidates, and experienced network security engineers.',
    breadcrumbLabel: 'Resume Samples',
    primaryCta: { label: 'Explore Interview Guides', href: '/interview-guides/' },
    secondaryCta: { label: 'Job Guaranteed Programs', href: '/course-category/job-guarantee-courses/' },
    sections: [
      {
        id: 'resume-hub-notes',
        heading: 'How to Structure Your Networking Resume',
        lists: [
          {
            ordered: false,
            items: [
              'Highlight measurable lab topologies configured (e.g., OSPF, BGP, IPSec VPNs, HA firewall failover)',
              'Separate verified vendor certifications and exam numbers cleanly at the top',
              'Specify hands-on hardware models and simulators used (Catalyst switches, ASA/FTD, Palo Alto, FortiGate, EVE-NG)'
            ]
          }
        ]
      }
    ],
    blogFilterTag: 'resume-sample'
  },
  {
    slug: 'free-courses',
    url: '/free-courses/',
    canonicalUrl: '/free-courses/',
    kind: 'resource-hub',
    eyebrow: 'Free Video Training Library',
    title: 'Free Networking, Firewall & AWS Video Courses | I-Medita',
    metaDescription:
      'Watch 60+ hours of free full video courses by I-Medita instructors covering CCNA (20+ hrs), Palo Alto Firewall (11+ hrs Hindi), OSPF/EIGRP/BGP (9+ hrs), IPv4/IPv6 & AWS.',
    h1: 'Free Networking, Security & Cloud Video Courses',
    subtitle:
      'Start learning fundamentals free through I-Medita’s full-length YouTube training playlists covering CCNA, Palo Alto, Advanced Routing, Network Security, and AWS.',
    breadcrumbLabel: 'Free Courses',
    primaryCta: { label: 'Book a Live Demo Class', href: '/register-for-demo/' },
    secondaryCta: { label: 'Explore Paid Certification Courses', href: '/courses/' },
    sections: [
      {
        id: 'free-video-tracks',
        heading: 'Featured Full-Length Video Playlists',
        cards: [
          {
            badge: '20+ Hours Free',
            label: '20+ Hours CCNA Full Course for Beginners',
            href: 'https://www.youtube.com/watch?v=Bn-e48eHqvQ',
            external: true,
            description: 'Complete foundational Cisco CCNA 200-301 concepts, subnetting, routing, and switching.'
          },
          {
            badge: '11+ Hours (Hindi)',
            label: '11+ Hours Palo Alto Firewall Training Course in Hindi',
            href: 'https://www.youtube.com/watch?v=Wi93JCBDmds',
            external: true,
            description: 'Hands-on PAN-OS policy rules, NAT, VPNs, and next-gen firewall fundamentals.'
          },
          {
            badge: '10+ Hours Free',
            label: '10+ Hours AWS Full Course for Beginners',
            href: 'https://www.youtube.com/watch?v=soIHNtaZCoM',
            external: true,
            description: 'Covers AWS EC2, AWS VPC, Networking, Lambda, CloudFront, CloudFormation & CloudWatch.'
          },
          {
            badge: '09+ Hours Free',
            label: '09+ Hours Advanced OSPF / EIGRP / BGP Tutorial',
            href: 'https://www.youtube.com/watch?v=UsxvqJh4tc8',
            external: true,
            description: 'Deep dive into interior & exterior routing protocols for CCNP/CCIE aspirants.'
          },
          {
            badge: '04+ Hours Free',
            label: '04+ Hours IP Addressing Full Course for Beginners',
            href: 'https://www.youtube.com/watch?v=wdOsCg1GN_U',
            external: true,
            description: 'Binary math, subnetting, VLSM, and CIDR simplified step by step.'
          },
          {
            badge: '03+ Hours Free',
            label: '03+ Hours Firewall / Network Security Full Course',
            href: 'https://www.youtube.com/watch?v=WeswKbng2Uc',
            external: true,
            description: 'Foundations of perimeter defense, packet filtering, NAT, and enterprise zones.'
          },
          {
            badge: '03+ Hours Free',
            label: '03+ Hours IPv6 Addressing Basics Full Course with Lab',
            href: 'https://www.youtube.com/watch?v=zn6tiQ1p6AE',
            external: true,
            description: 'IPv6 address types, EUI-64, SLAAC, and packet header walkthroughs.'
          }
        ]
      }
    ],
    showTrainersStrip: true
  },
  {
    slug: 'gallery',
    url: '/gallery/',
    canonicalUrl: '/gallery/',
    kind: 'resource-hub',
    eyebrow: 'Campus & Hardware Infrastructure',
    title: 'I-Medita Labs, Classrooms & Events Gallery',
    metaDescription:
      'Tour I-Medita’s physical Cisco rack rooms, smart classrooms, multi-vendor firewall pods, student mock lab sessions, and college workshops.',
    h1: 'I-Medita Campus, Labs & Events Gallery',
    subtitle:
      'A closer look inside I-Medita’s physical Cisco hardware racks, Palo Alto & Check Point security pods, smart classrooms, and collaborative student sessions.',
    breadcrumbLabel: 'Gallery',
    primaryCta: { label: 'Book a Campus Visit / Demo', href: '/register-for-demo/' },
    secondaryCta: { label: 'About I-Medita Labs', href: '/about-us/#gallery' },
    sections: [
      {
        id: 'labs-and-classrooms',
        heading: 'Labs, Classes, College Workshops & Event Celebrations',
        paragraphs: [
          'Explore authentic scenes from our Pune training labs — spanning Catalyst/Nexus racks, firewall training pods, interactive instructor sessions, and peer lab simulations.'
        ],
        gallery: [
          {
            title: 'Cisco Physical Rack Infrastructure',
            category: 'Labs and Classes',
            image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_71.jpg'
          },
          {
            title: 'Interactive CCIE Architecture Lectures',
            category: 'Labs and Classes',
            image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_72.jpg'
          },
          {
            title: 'Dedicated Palo Alto & Check Point Pods',
            category: 'College Workshops & Security',
            image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_66.jpg'
          },
          {
            title: 'Peer Topology Debugging & Mock Labs',
            category: 'Collaborative Culture',
            image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_69.jpg'
          },
          {
            title: 'Catalyst 9300 & Nexus Fabric Pods',
            category: 'Datacenter Fabrics',
            image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_68.jpg'
          },
          {
            title: '8-Hour CCIE Mock Lab Simulation Pods',
            category: 'Exam Simulation',
            image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_70.jpg'
          }
        ]
      }
    ]
  },
  {
    slug: 'sitemap',
    url: '/sitemap/',
    canonicalUrl: '/sitemap/',
    kind: 'sitemap-hub',
    eyebrow: 'Site Navigation Directory',
    title: 'HTML Sitemap | All Courses, Categories, Vouchers & Blogs | I-Medita',
    metaDescription:
      'Browse I-Medita’s complete HTML sitemap organized across 23 core training courses, 10 certification categories, 30 exam vouchers, 41 technical blogs, and faculty profiles.',
    h1: 'I-Medita Website Sitemap',
    subtitle:
      'Complete navigable index of core courses, certification category hubs, exam discount vouchers, technical blog guides, faculty profiles, and student policies.',
    breadcrumbLabel: 'Sitemap',
    sections: [],
    isHtmlSitemap: true
  }
];

export function getInfoPageBySlug(slug: string): InfoPageConfig | undefined {
  const clean = slug.toLowerCase().replace(/^\/+|\/+$/g, '');
  return INFO_PAGES.find((p) => p.slug === clean);
}
