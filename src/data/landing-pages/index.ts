import { GeoLandingPageData } from '../../types/geoLanding';
import { awsPune } from './awsPune';
import { ccieDelhi } from './ccieDelhi';
import { ccieBangalore } from './ccieBangalore';
import { cciePune } from './cciePune';
import { ccnaChennai } from './ccnaChennai';
import { ccnaBangalore } from './ccnaBangalore';
import { ccnaDelhi } from './ccnaDelhi';
import { ccnaHyderabad } from './ccnaHyderabad';
import { ccnaPune } from './ccnaPune';
import { ccnaBootcamp } from './ccnaBootcamp';
import { ccnpBangalore } from './ccnpBangalore';
import { ccnpDelhi } from './ccnpDelhi';
import { ccnpPune } from './ccnpPune';
import { ccnpBootcamp } from './ccnpBootcamp';
import { cloudPune } from './cloudPune';
import { cyberSecurityBootcamp } from './cyberSecurityBootcamp';
import { cyberSecurityPune } from './cyberSecurityPune';
import { cehPune } from './cehPune';
import { ccieBootcamp } from './ccieBootcamp';

const ALL_GEO_LANDING_PAGES: GeoLandingPageData[] = [
  awsPune,
  ccieDelhi,
  ccieBangalore,
  cciePune,
  ccnaChennai,
  ccnaBangalore,
  ccnaDelhi,
  ccnaHyderabad,
  ccnaPune,
  ccnaBootcamp,
  ccnpBangalore,
  ccnpDelhi,
  ccnpPune,
  ccnpBootcamp,
  cloudPune,
  cyberSecurityBootcamp,
  cyberSecurityPune,
  cehPune,
  ccieBootcamp
];

export function getAllGeoLandingPages(): GeoLandingPageData[] {
  return ALL_GEO_LANDING_PAGES;
}

export function getGeoLandingByKey(key?: string): GeoLandingPageData | undefined {
  if (!key) return undefined;
  return ALL_GEO_LANDING_PAGES.find((p) => p.key === key);
}
