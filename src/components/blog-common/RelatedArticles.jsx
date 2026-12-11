import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, BookOpen, ExternalLink } from 'lucide-react';
import styles from './RelatedArticles.module.css';

const defaultRelatedResources = [
  {
    id: 'ccna-training',
    isInternal: true,
    url: '/courses/ccna-training/',
    category: 'Foundational Networking',
    title: 'Cisco CCNA (200-301) Certification Training Course',
    desc: 'Master enterprise routing, switching, IP services, and network security on 24/7 physical Cisco hardware racks in Pune.',
    readTime: 'Complete Course',
    badge: 'Popular Course'
  },
  {
    id: 'ccna-automation',
    isInternal: true,
    url: '/courses/ccna-automation-training/',
    category: 'Cloud & Programmability',
    title: 'Cisco CCNA Automation & Python Programmability Training',
    desc: 'Hands-on REST APIs, JSON data parsing, Ansible playbooks, and Cisco DNA Center automation for modern cloud engineers.',
    readTime: 'Specialized Track',
    badge: 'Advanced Track'
  },
  {
    id: 'ccna-interview-guide',
    isInternal: true,
    url: '/blog/top-ccna-interview-questions/',
    category: 'Interview Prep',
    title: 'Top CCNA Interview Questions and Answers for Network Engineers',
    desc: 'Comprehensive Q&A covering OSI/TCP-IP models, VLAN trunking, STP elections, OSPF states, and subnetting scenarios.',
    readTime: '12 min read',
    badge: 'Interview Guide'
  },
  {
    id: 'networking-companies',
    isInternal: true,
    url: '/blog/top-networking-companies-in-india/',
    category: 'Career Growth',
    title: 'Top Networking Companies in India Hiring Certified Engineers',
    desc: 'Explore leading telecom, enterprise IT, MSSP, and cloud infrastructure employers hiring CCNA, CCNP, and AWS certified talent.',
    readTime: '8 min read',
    badge: 'Career Guide'
  }
];

export function RelatedArticles({
  items = defaultRelatedResources,
  eyebrow = 'FURTHER READING',
  heading = 'Recommended Cloud & Networking Resources',
  subtext = 'Handpicked enterprise architecture guides and certification courses to accelerate your cloud career.'
}) {
  return (
    <div className={styles.relatedSection} id="related-resources">
      <div className={styles.sectionHeader}>
        <div className={styles.headerLeft}>
          <span className={styles.eyebrow}>{eyebrow}</span>
          <h3 className={styles.heading}>{heading}</h3>
        </div>
        <p className={styles.subtext}>{subtext}</p>
      </div>

      <div className={styles.grid}>
        {items.map((item) => {
          const Content = (
            <>
              <div className={styles.cardTop}>
                <span className={styles.categoryBadge}>{item.category}</span>
                <span className={styles.timeBadge}>
                  <Clock size={11} />
                  <span>{item.readTime}</span>
                </span>
              </div>

              <h4 className={styles.cardTitle}>
                <span>{item.title}</span>
                {item.isInternal ? (
                  <ArrowUpRight size={17} className={styles.arrowIcon} />
                ) : (
                  <ExternalLink size={16} className={styles.arrowIcon} />
                )}
              </h4>

              <p className={styles.cardDesc}>{item.desc}</p>

              <div className={styles.cardFooter}>
                <span className={styles.badgeText}>{item.badge}</span>
                <span className={styles.readMore}>
                  {item.isInternal
                    ? item.url?.startsWith('/blog/')
                      ? 'Read Article →'
                      : item.url?.startsWith('/voucher')
                        ? 'View Voucher →'
                        : 'View Curriculum →'
                    : 'Read Article →'}
                </span>
              </div>
            </>
          );

          return item.isInternal ? (
            <Link key={item.id} to={item.url} className={styles.card}>
              {Content}
            </Link>
          ) : (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
            >
              {Content}
            </a>
          );
        })}
      </div>
    </div>
  );
}

export default RelatedArticles;
