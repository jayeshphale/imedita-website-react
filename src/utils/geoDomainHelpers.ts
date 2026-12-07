import { GeoFaqItem, GeoLandingPageData } from '../types/geoLanding';
import {
  buildDomainCareerSteps,
  buildDomainComparisonConfig,
  classifyDomainBucket
} from './domainContentHelpers';

export interface SplitHeadline {
  prefix: string;
  highlight: string;
  suffix: string;
}

/**
 * Splits any location-specific H1 into prefix / orange highlighted phrase (with white doodle underline) / suffix
 * matching CCNACoursePage & CourseDetailTemplate visually while preserving every exact H1 word in order.
 */
export function splitGeoHeroHeadline(h1: string): SplitHeadline {
  const clean = h1.replace(/\s+/g, ' ').trim();

  // Pattern 1: "... with [Professional / Live Online / Official / Our] <Highlight>"
  const withIdx = clean.toLowerCase().indexOf(' with ');
  if (withIdx > 8) {
    const before = clean.slice(0, withIdx + 5); // includes " with"
    const afterWords = clean.slice(withIdx + 6).trim().split(/\s+/);
    if (afterWords.length >= 2) {
      // Keep adjectives like "Professional", "Flagship", "Official", "Our" in prefix so highlight holds core course+city phrase
      if (/^(professional|flagship|official|our|live)$/i.test(afterWords[0]) && afterWords.length >= 3) {
        const moveCount = afterWords[0].toLowerCase() === 'live' && afterWords[1]?.toLowerCase() === 'online' ? 2 : 1;
        return {
          prefix: `${before} ${afterWords.slice(0, moveCount).join(' ')}`,
          highlight: afterWords.slice(moveCount).join(' '),
          suffix: ''
        };
      }
      return {
        prefix: before,
        highlight: afterWords.join(' '),
        suffix: ''
      };
    }
  }

  // Pattern 2: "... in Our <Highlight>"
  const inOurIdx = clean.toLowerCase().indexOf(' in our ');
  if (inOurIdx > 8) {
    return {
      prefix: clean.slice(0, inOurIdx + 7),
      highlight: clean.slice(inOurIdx + 8).trim(),
      suffix: ''
    };
  }

  // Pattern 3: "<Prefix> <Course Phrase> for <Audience/City>" (avoid putting trailing "for" inside orange highlight)
  const forIdx = clean.toLowerCase().indexOf(' for ');
  if (forIdx > 10) {
    const beforeWords = clean.slice(0, forIdx).trim().split(/\s+/);
    const afterFor = clean.slice(forIdx).trim(); // starts with "for ..."
    if (beforeWords.length >= 2) {
      const prefixWords = beforeWords.length >= 4 ? beforeWords.slice(0, 1) : [];
      const hlWords = beforeWords.slice(prefixWords.length);
      return {
        prefix: prefixWords.join(' '),
        highlight: hlWords.join(' '),
        suffix: afterFor
      };
    }
  }

  // Fallback: highlight key central course phrase cleanly
  const words = clean.split(/\s+/);
  if (words.length <= 3) {
    return { prefix: '', highlight: clean, suffix: '' };
  }
  const start = Math.min(2, Math.floor(words.length / 3));
  const end = Math.min(words.length, start + 3);
  return {
    prefix: words.slice(0, start).join(' '),
    highlight: words.slice(start, end).join(' '),
    suffix: words.slice(end).join(' ')
  };
}

export function truncateAtWord(text: string, maxChars = 40): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxChars) return clean;
  const slice = clean.slice(0, maxChars);
  const lastSpace = slice.lastIndexOf(' ');
  return lastSpace > 12 ? slice.slice(0, lastSpace).replace(/[•+|–-]+$/g, '').trim() : slice.trim();
}

export function getGeoConciseText(text: string, maxChars = 275): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxChars) return clean;
  const sentences = clean.match(/[^.!?]+[.!?]+/g) || [clean];
  let out = '';
  for (const s of sentences) {
    const candidate = out ? `${out} ${s.trim()}` : s.trim();
    if (candidate.length > maxChars && out.length > 90) break;
    out = candidate;
    if (out.length >= 180) break;
  }
  return out || `${clean.slice(0, maxChars - 3).trim()}...`;
}

export function keepGeoHyphensTogether(text: string): string {
  return text
    .replace(/(\d+)-(\d+)/g, '$1\u2011$2')
    .replace(/(SAA|24|EC|v13)-(C03|7|Council|v1)/gi, '$1\u2011$2');
}

export function inferGeoFaqCategory(q: string): string {
  const s = q.toLowerCase();
  if (/fee|emi|installment|cost|price|payment/.test(s)) return 'payment';
  if (/exam|certif|pearson|voucher|ceh|312-50|saa-c03|200-301|encor|enarsi/.test(s)) return 'certificate';
  if (/batch|timing|weekend|weekday|duration|how long|long does|language|english|classroom|branch|pune|chennai|delhi|bengaluru|bangalore|hyderabad|online/.test(s)) {
    return 'time-mode';
  }
  if (/prereq|eligibility|coding|programming|beginner|fresher|background|prior|experience/.test(s)) return 'prerequisites';
  if (/job|career|placement|role|interview|salary/.test(s)) return 'placement';
  return 'training';
}

export function mapGeoFaqsForReader(faqs: GeoFaqItem[]) {
  return faqs.map((f) => {
    const category = inferGeoFaqCategory(f.question);
    const catLabels: Record<string, string> = {
      training: 'Training & Labs',
      'time-mode': 'Batch & Delivery Mode',
      prerequisites: 'Prerequisites',
      placement: 'Career & Readiness',
      payment: 'Fees & Installments',
      certificate: 'Exam & Certification'
    };
    return {
      category: catLabels[category] || 'Program FAQ',
      question: f.question,
      answer: f.answer
    };
  });
}

function getDomainKind(data: GeoLandingPageData): 'aws-cloud' | 'cyber-ceh' | 'ccnp-ccie' | 'ccna' {
  const bucket = classifyDomainBucket({
    key: data.key,
    slug: data.slug,
    category: data.courseName
  });
  if (bucket === 'aws-cloud') return 'aws-cloud';
  if (bucket === 'cyber-ceh') return 'cyber-ceh';
  if (bucket === 'ccnp-ccie') return 'ccnp-ccie';
  return 'ccna';
}

export function getGeoTerminalConfig(data: GeoLandingPageData) {
  const kind = getDomainKind(data);

  if (kind === 'aws-cloud') {
    return {
      host: 'aws-cloud-lab@im-pod-01:~',
      banner1: `# ${data.courseShortName} (${data.cityName}) — Cloud Architecture Lab Verification`,
      banner2: `# Blueprint: ${data.examAlignment} • Multi-Tier VPC & High Availability`,
      prompt: 'aws-lab$',
      lines: [
        '$ aws ec2 describe-vpcs --region ap-south-1',
        '{ "VpcId": "vpc-0a9f81c2b", "CidrBlock": "10.10.0.0/16", "State": "available" }',
        '$ aws elbv2 describe-target-health --target-group-arn arn:aws:elasticloadbalancing:ap-south-1:tg/web-tier',
        '{ "TargetHealthStates": [{ "TargetHealth": { "State": "healthy" } }] }',
        '[OK] Multi-AZ VPC Subnets, NAT Gateway & Auto Scaling Health Verified.'
      ]
    };
  }

  if (kind === 'cyber-ceh') {
    return {
      host: 'sec-range@im-pod-01:~',
      banner1: `# ${data.courseShortName} (${data.cityName}) — Authorized Cyber Range Sandbox`,
      banner2: `# Blueprint: ${data.examAlignment} • Controlled Defensive Assessment`,
      prompt: 'analyst@sec-pod:~$',
      lines: [
        '$ nmap -sV -Pn --top-ports 20 10.20.50.15',
        'PORT    STATE SERVICE  VERSION',
        '22/tcp  open  ssh      OpenSSH 8.9p1 Ubuntu',
        '443/tcp open  ssl/http nginx 1.24.0 (TLS 1.3 Verified)',
        '[OK] Authorized reconnaissance & service hardening verification completed.'
      ]
    };
  }

  if (kind === 'ccnp-ccie') {
    return {
      host: 'enterprise-core@im-pod-01:~',
      banner1: `# ${data.courseShortName} (${data.cityName}) — Enterprise Rack & SD-WAN Pod`,
      banner2: `# Blueprint: ${data.examAlignment} • ${data.totalHoursLabel}`,
      prompt: 'CORE-RTR-01#',
      lines: [
        'CORE-RTR-01# show ip bgp vpnv4 all summary',
        'Neighbor        V    AS MsgRcvd MsgSent   TblVer  Up/Down  State/PfxRcd',
        '10.255.0.2      4 65100    1420    1418       42 06:42:19        28',
        'CORE-RTR-01# show sdwan control connections',
        '[OK] MPLS L3VPN BGP peering & SD-WAN control plane verified.'
      ]
    };
  }

  return {
    host: 'cisco-ios-cli@im-pod-01:~',
    banner1: `# ${data.courseShortName} (${data.cityName}) — Cisco Hardware & Remote Rack Pod`,
    banner2: `# Blueprint: ${data.examAlignment} • ${data.totalHoursLabel}`,
    prompt: 'CCNA-Core#',
    lines: [
      'CCNA-Core# show ip ospf neighbor',
      'Neighbor ID     Pri   State           Dead Time   Address         Interface',
      '2.2.2.2           1   FULL/DR         00:00:34    10.10.10.2      GigabitEthernet0/1',
      'CCNA-Core# show vlan brief',
      '[OK] Inter-VLAN trunking and OSPF routing adjacency verified.'
    ]
  };
}

export function getGeoComparisonConfig(data: GeoLandingPageData) {
  const deliveryShort = data.hasLocalClassroom
    ? 'Baner, Pune Campus & Live Online'
    : `Live Online for ${data.cityName}`;
  return buildDomainComparisonConfig({
    key: data.key,
    slug: data.slug,
    category: data.courseName,
    courseShortName: data.courseShortName,
    examAlignment: data.examAlignment,
    durationLabel: data.totalHoursLabel,
    deliveryShort,
    batchScheduleSummary: data.batchScheduleSummary,
    scopeLabel: data.cityName,
    hasLocalClassroom: data.hasLocalClassroom,
    careerRoles: data.careerRoles
  });
}

export function getGeoCareerSteps(data: GeoLandingPageData) {
  const deliveryShort = data.hasLocalClassroom
    ? 'Baner, Pune Campus & Live Online'
    : `Live Online for ${data.cityName}`;
  return buildDomainCareerSteps({
    key: data.key,
    slug: data.slug,
    category: data.courseName,
    courseShortName: data.courseShortName,
    examAlignment: data.examAlignment,
    durationLabel: data.totalHoursLabel,
    deliveryShort,
    batchScheduleSummary: data.batchScheduleSummary,
    scopeLabel: data.cityName,
    hasLocalClassroom: data.hasLocalClassroom,
    careerRoles: data.careerRoles
  });
}
