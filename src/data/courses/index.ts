import { Course } from '../../types/course';
import { ccnaTraining } from './ccnaTraining';
import { ansibleNetworkEngineer } from './ansibleNetworkEngineer';
import { awsAdvancedNetworking } from './awsAdvancedNetworking';
import { awsSolutionsArchitect } from './awsSolutionsArchitect';
import { ciscoISE } from './ciscoISE';
import { vpnTraining } from './vpnTraining';
import { ccieTraining } from './ccieTraining';
import { ccieSecurity } from './ccieSecurity';
import { checkpointFirewall } from './checkpointFirewall';
import { ccnpSecurity } from './ccnpSecurity';
import { ccnpEnterprise } from './ccnpEnterprise';
import { devnetTraining } from './devnetTraining';
import { sdwanTraining } from './sdwanTraining';
import { sdaTraining } from './sdaTraining';
import { cyberSecurityJobGuarantee } from './cyberSecurityJobGuarantee';
import { ethicalHacking } from './ethicalHacking';
import { f5Training } from './f5Training';
import { fortinetTraining } from './fortinetTraining';
import { networkEngineerJobGuarantee } from './networkEngineerJobGuarantee';
import { ccnaAutomation } from './ccnaAutomation';
import { multiVendorTraining } from './multiVendorTraining';
import { paloAltoTraining } from './paloAltoTraining';
import { ansibleNetworkAutomation } from './ansibleNetworkAutomation';

const ALL_COURSES: Course[] = [
  ccnaTraining,
  ansibleNetworkEngineer,
  awsAdvancedNetworking,
  awsSolutionsArchitect,
  ciscoISE,
  vpnTraining,
  ccieTraining,
  ccieSecurity,
  checkpointFirewall,
  ccnpSecurity,
  ccnpEnterprise,
  devnetTraining,
  sdwanTraining,
  sdaTraining,
  cyberSecurityJobGuarantee,
  ethicalHacking,
  f5Training,
  fortinetTraining,
  networkEngineerJobGuarantee,
  ccnaAutomation,
  multiVendorTraining,
  paloAltoTraining,
  ansibleNetworkAutomation
];

export function getAllCourses(): Course[] {
  return ALL_COURSES;
}

export function getCourseBySlug(slug?: string): Course | undefined {
  if (!slug) return undefined;
  const clean = slug.toLowerCase().replace(/^\/+|\/+$/g, '');
  return ALL_COURSES.find((c) => c.slug.toLowerCase() === clean);
}

export function getRelatedCoursesFor(course: Course): Course[] {
  return course.relatedCourses
    .map((slug) => getCourseBySlug(slug))
    .filter((c): c is Course => Boolean(c));
}
