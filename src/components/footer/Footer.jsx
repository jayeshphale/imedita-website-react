import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

/**
 * MODERNIZED EDITORIAL FOOTER
 * Clean 4-column navigation, generous whitespace, zero SEO link walls
 */
export function Footer() {
  const enterprisePrograms = [
    { label: "Cisco CCNA Training (200-301)", href: "/courses/ccna-training" },
    { label: "Cisco CCNA Automation Training", href: "/courses/ccna-automation-training" },
    { label: "Cisco CCNP Enterprise Training", href: "https://www.imedita.com/courses/ccnp-training/" },
    { label: "Cisco CCIE Enterprise Infrastructure", href: "https://www.imedita.com/courses/ccie-training/" },
    { label: "Multi-Vendor Firewall Training (Palo Alto & Check Point)", href: "https://www.imedita.com/courses/multi-vendor-training/" },
    { label: "AWS Solutions Architect Training", href: "https://www.imedita.com/courses/aws-solution-architect-associate-training/" }
  ];

  const companyLinks = [
    { label: "About I-Medita", href: "/about-us" },
    { label: "Meet CCIE Certified Faculty", href: "/about-us#expert-faculty" },
    { label: "Datacenter Hardware Lab Tour", href: "/about-us#photo-library" },
    { label: "Corporate Training Solutions", href: "https://www.imedita.com/corporate-training/" },
    { label: "Industrial Visits for Colleges", href: "https://www.imedita.com/industrial-visit-pune/" },
    { label: "Contact Admissions Desk", href: "/contact" }
  ];

  const studentResources = [
    { label: "Free CCNA Interview Questions", href: "https://www.imedita.com/blog/" },
    { label: "Free Network Engineer Resume Templates", href: "https://www.imedita.com/free-resources/" },
    { label: "Cisco Exam Practice Question Banks", href: "https://www.imedita.com/free-resources/" },
    { label: "Palo Alto PCNSE Interview Guide", href: "https://www.imedita.com/blog/" },
    { label: "Cisco SD-WAN Architecture Notes", href: "https://www.imedita.com/blog/" }
  ];

  const legalSupport = [
    { label: "Privacy Policy", href: "https://www.imedita.com/privacy-policy/" },
    { label: "Terms of Use", href: "https://www.imedita.com/terms-of-use/" },
    { label: "Online Payment Gateway", href: "https://www.imedita.com/payment/" },
    { label: "Refund & Cancellation Policy", href: "https://www.imedita.com/refund-policy/" },
    { label: "Support Ticket Desk", href: "https://www.imedita.com/support/" }
  ];

  return (
    <footer className={styles.footerRoot}>
      <div className={styles.footerContainer}>
        
        {/* Top Brand Row */}
        <div className={styles.brandRow}>
          <div className={styles.brandCol}>
            <Link to="/" title="I-Medita Home">
              <img 
                src="https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2022/06/10071502/i-medita-logo-White-1-1024x287.png" 
                alt="I-Medita Learning Solutions" 
                className={styles.logoImg}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/assets/i-medita-logo-white.png";
                }}
              />
            </Link>
            <p className={styles.brandTagline}>
              Maharashtra’s premier Cisco and Cyber Security training academy. Transforming technical curiosity into enterprise infrastructure capability on physical hardware in Baner, Pune since 2014.
            </p>
          </div>

          <div className={styles.appCol}>
            <span className={styles.appLabel}>Mobile Learning Apps</span>
            <div className={styles.appButtonsRow}>
              <a 
                href="https://play.google.com/store/apps/details?id=com.imedita.learn" 
                target="_blank" 
                rel="noreferrer" 
                className={styles.appBtn}
                title="Download Android App"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-1.0002s.4482-1.0002.9993-1.0002c.5516 0 1.0002.4486 1.0002 1.0002 0 .5516-.4486 1.0002-1.0002 1.0002m-11.046 0c-.5511 0-.9993-.4486-.9993-1.0002s.4482-1.0002.9993-1.0002c.5516 0 1.0002.4486 1.0002 1.0002 0 .5516-.4486 1.0002-1.0002 1.0002m11.4045-6.02l1.996-3.4572c.1084-.1875.0441-.4282-.1434-.5367-.1875-.1085-.4282-.0442-.5367.1433l-2.023 3.5041C15.6888 8.441 13.9038 8 12 8c-1.9038 0-3.6888.441-5.1744 1.2149L4.8026 5.7108c-.1085-.1875-.3492-.2518-.5367-.1433-.1875.1085-.2518.3492-.1434.5367l1.996 3.4572C2.688 11.4554 1 14.733 1 18.5h22c0-3.767-1.688-7.0446-5.1185-9.1786"/>
                </svg>
                <span>Google Play</span>
              </a>
              <a 
                href="https://apps.apple.com/app/imedita-learning/id1500000000" 
                target="_blank" 
                rel="noreferrer" 
                className={styles.appBtn}
                title="Download iOS App"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-1.99.6-2.64 1.35-.57.65-1.07 1.72-.94 2.74 1 .08 2.04-.49 2.66-1.24z"/>
                </svg>
                <span>App Store</span>
              </a>
            </div>
          </div>
        </div>

        {/* 4-Column Organized Navigation */}
        <div className={styles.navGrid}>
          
          <div className={styles.navCol}>
            <h4 className={styles.colHeading}>Training Programs</h4>
            <ul className={styles.linksList}>
              {enterprisePrograms.map((item, idx) => (
                <li key={idx}>
                  {item.href.startsWith('/') ? (
                    <Link to={item.href} className={styles.navLink}>{item.label}</Link>
                  ) : (
                    <a href={item.href} className={styles.navLink}>{item.label}</a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.navCol}>
            <h4 className={styles.colHeading}>Company &amp; Labs</h4>
            <ul className={styles.linksList}>
              {companyLinks.map((item, idx) => (
                <li key={idx}>
                  {item.href.startsWith('/') ? (
                    <Link to={item.href} className={styles.navLink}>{item.label}</Link>
                  ) : (
                    <a href={item.href} className={styles.navLink}>{item.label}</a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.navCol}>
            <h4 className={styles.colHeading}>Resources &amp; Guides</h4>
            <ul className={styles.linksList}>
              {studentResources.map((item, idx) => (
                <li key={idx}>
                  <a href={item.href} className={styles.navLink}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.navCol}>
            <h4 className={styles.colHeading}>Legal &amp; Support</h4>
            <ul className={styles.linksList}>
              {legalSupport.map((item, idx) => (
                <li key={idx}>
                  <a href={item.href} className={styles.navLink}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Footer Base */}
        <div className={styles.footerBase}>
          <p className={styles.addressText}>
            <strong>I-Medita Learning Solutions</strong> · 3rd Floor, Aditi Samruddhi Building, Baner Road, Baner, Pune – 411 045, Maharashtra, India. (Near Baner Welcome Board)
          </p>
          <p className={styles.copyrightText}>
            © 2026–2027 I-Medita. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export { Footer as SiteFooter };
export default Footer;
