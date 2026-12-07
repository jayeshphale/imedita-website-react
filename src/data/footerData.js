export const footerCompanyLinks = [
  { label: 'About us', href: '/about-us/' },
  { label: 'Privacy Policy', href: 'https://www.imedita.com/privacy-policy/' },
  { label: 'Terms of Use', href: 'https://www.imedita.com/terms-and-policies/' },
  { label: 'Online Payment Gateway', href: 'https://www.imedita.com/payment-modes/' },
  { label: 'Refund Policy', href: 'https://www.imedita.com/refund-policy/' },
  { label: 'Support - Submit a Ticket', href: 'https://www.imedita.com/submit-support-ticket/' },
  { label: 'Contact Us', href: '/contact/' }
];

export const footerResourceHubLinks = [
  { label: 'Free Interview Guides', href: 'https://www.imedita.com/interview-guides/' },
  { label: 'Free Resume Templates', href: 'https://www.imedita.com/resume-samples/' },
  { label: 'Exam Discount Vouchers', href: 'https://www.imedita.com/vouchers/' },
  { label: 'Free Courses', href: 'https://www.imedita.com/free-courses/' }
];

export const footerEnterpriseLinks = [
  { label: 'Corporate Training', href: 'https://www.imedita.com/corporate-training/' },
  { label: 'Hire from us', href: 'https://www.imedita.com/hire-from-us/' },
  { label: 'Industrial Visit For Colleges', href: 'https://www.imedita.com/industrial-visit/' },
  { label: 'Success Stories', href: '/success-stories/' },
  { label: 'Elite Faculty', href: '/trainers/' }
];

export const jobGuaranteedLinks = [
  {
    label: 'Multi-Track Job Guaranteed Training for Network Engineers',
    href: '/courses/job-guaranteed-training-for-network-engineers/'
  },
  {
    label: 'Multi-Track Job Guaranteed Training with Cyber Security',
    href: '/courses/job-guaranteed-training-for-cyber-security-engineers/'
  },
  {
    label: 'Multi-Vendor Job Guaranteed Training for Security Engineers',
    href: '/courses/multi-vendor-training/'
  }
];

export const networkSecurityLinks = [
  { label: 'Multi Vendor Firewall Training', href: '/courses/multi-vendor-training/' },
  { label: 'Palo Alto Firewall Training', href: '/courses/palo-alto-firewall-training/' },
  { label: 'Checkpoint Firewall Training', href: '/courses/checkpoint-firewall-training/' },
  { label: 'Fortinet Firewall Training', href: '/courses/fortinet-firewall-training/' },
  { label: 'Cisco CCNP Security (SAAS / Firepower)', href: '/courses/ccnp-security-training/' },
  { label: 'Cisco ISE Training', href: '/courses/cisco-ise-training/' },
  { label: 'Cisco VPN Security Training', href: '/courses/vpn-training/' },
  { label: 'CEH Certified Ethical Hacker Training', href: '/courses/ethical-hacking-training/' }
];

export const trendingCourseLinks = [
  { label: 'Cisco CCNA Certification Training', href: '/courses/ccna-training/' },
  { label: 'Cisco CCNA Automation Training', href: '/courses/ccna-automation-training/' },
  { label: 'Cisco SD-Access Training', href: '/courses/cisco-sda-training/' },
  { label: 'Cisco CCNP Enterprise Certification Training', href: '/courses/ccnp-training/' },
  { label: 'Cisco CCIE Enterprise Certification Training', href: '/courses/ccie-training/' },
  { label: 'Cisco DevNet Certification Training', href: '/courses/cisco-devnet-associate-training/' },
  { label: 'Cisco CCNP Security Certification Training', href: '/courses/ccnp-security-training/' },
  { label: 'Cisco CCIE Security Certification Training', href: '/courses/ccie-security-training/' },
  { label: 'AWS Certification Training', href: '/courses/aws-solution-architect-associate-training/' },
  { label: 'CEH Certification Training', href: '/courses/ethical-hacking-training/' },
  { label: 'Cisco SD-WAN Certification Training', href: '/courses/sd-wan-training/' },
  { label: 'Palo Alto PCNSE Certification Training', href: '/courses/palo-alto-firewall-training/' },
  { label: 'Checkpoint CCSE Certification Training', href: '/courses/checkpoint-firewall-training/' },
  { label: 'F5 Load Balancer Certification Training', href: '/courses/f5-training/' }
];

export const freeResourceLinks = [
  { label: 'All Engineering Blogs & Guides', href: '/blog/' },
  {
    label: 'Top CCNA Interview Questions and Answers',
    href: '/blog/top-ccna-interview-questions/'
  },
  {
    label: 'Top CCNP Interview Questions and Answers',
    href: '/blog/top-ccnp-interview-questions-guide/'
  },
  {
    label: 'Top CCNA Resume Templates',
    href: '/blog/ccna-resume-samples-for-network-engineers/'
  },
  {
    label: 'Top Cisco SD-WAN Interview Questions',
    href: '/blog/cisco-sd-wan-interview-questions/'
  },
  {
    label: 'Top Palo Alto Firewall Interview Questions',
    href: '/blog/palo-alto-interview-questions/'
  },
  { label: 'AWS Certification Cost Guide (2026)', href: '/blog/aws-certification-cost/' }
];

// Legacy object aliases preserved for compatibility
export const footerData = {
  company: footerCompanyLinks,
  resourcesHub: footerResourceHubLinks,
  enterprise: footerEnterpriseLinks,
  jobGuaranteed: jobGuaranteedLinks,
  networkSecurity: networkSecurityLinks,
  trendingCourses: trendingCourseLinks,
  freeResources: freeResourceLinks
};
