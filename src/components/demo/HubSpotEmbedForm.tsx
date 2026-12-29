import React, { useEffect, useId, useState } from 'react';
import { Mail, MessageCircle, PhoneCall } from 'lucide-react';
import styles from './DemoRequestSection.module.css';

declare global {
  interface Window {
    hbspt?: {
      forms?: {
        create: (options: {
          portalId: string;
          formId: string;
          region?: string;
          target?: string;
          onFormReady?: () => void;
        }) => void;
      };
    };
  }
}

export interface HubSpotEmbedFormProps {
  portalId: string;
  formId: string;
  region?: string;
}

const HUBSPOT_SCRIPT_ID = 'hubspot-forms-v2-embed-script';

export const HubSpotEmbedForm: React.FC<HubSpotEmbedFormProps> = ({
  portalId,
  formId,
  region = 'na2'
}) => {
  const reactId = useId();
  const containerId = `hs-embed-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let cancelled = false;

    const mountForm = () => {
      if (cancelled || !window.hbspt?.forms?.create) return;
      const targetEl = document.getElementById(containerId);
      if (!targetEl) return;

      targetEl.innerHTML = '';
      window.hbspt.forms.create({
        portalId,
        formId,
        region,
        target: `#${containerId}`,
        onFormReady: () => {
          if (!cancelled) setStatus('ready');
        }
      });

      // Fallback in case onFormReady fires asynchronously or portal omits callback
      window.setTimeout(() => {
        if (!cancelled) setStatus('ready');
      }, 1200);
    };

    const scriptSrc = `https://js-${region}.hsforms.net/forms/embed/v2.js`;
    let script = document.getElementById(HUBSPOT_SCRIPT_ID) as HTMLScriptElement | null;

    if (window.hbspt?.forms?.create) {
      mountForm();
      return () => {
        cancelled = true;
      };
    }

    const onLoad = () => mountForm();
    const onError = () => {
      if (!cancelled) setStatus('error');
    };

    if (!script) {
      script = document.createElement('script');
      script.id = HUBSPOT_SCRIPT_ID;
      script.charset = 'utf-8';
      script.type = 'text/javascript';
      script.src = scriptSrc;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    script.addEventListener('load', onLoad);
    script.addEventListener('error', onError);

    return () => {
      cancelled = true;
      script?.removeEventListener('load', onLoad);
      script?.removeEventListener('error', onError);
    };
  }, [containerId, portalId, formId, region]);

  return (
    <div className={styles.hsEmbedWrapper}>
      {status === 'loading' && (
        <div className={styles.hsSkeleton} aria-live="polite" aria-busy="true">
          <div className={styles.hsSkeletonLineWide} />
          <div className={styles.hsSkeletonRow}>
            <div className={styles.hsSkeletonBox} />
            <div className={styles.hsSkeletonBox} />
          </div>
          <div className={styles.hsSkeletonBox} />
          <div className={styles.hsSkeletonBtn} />
        </div>
      )}

      {status === 'error' ? (
        <div className={styles.hsFallbackBox} role="alert">
          <p className={styles.hsFallbackText}>
            Unable to load the HubSpot form right now (possibly blocked by a browser privacy extension). Reach Admissions directly:
          </p>
          <div className={styles.hsFallbackActions}>
            <a
              href="https://wa.me/918750004411?text=Hi%20I-Medita%20Admissions%2C%20I%20would%20like%20to%20book%20a%20Free%20Live%20Demo."
              target="_blank"
              rel="noopener noreferrer"
              className={styles.hsFallbackBtnPrimary}
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>Book via WhatsApp</span>
            </a>
            <a href="mailto:info@imedita.com" className={styles.hsFallbackBtnSecondary}>
              <Mail size={15} aria-hidden="true" />
              <span>info@imedita.com</span>
            </a>
            <a href="tel:+918750004411" className={styles.hsFallbackBtnSecondary}>
              <PhoneCall size={15} aria-hidden="true" />
              <span>+91 87500 04411</span>
            </a>
          </div>
        </div>
      ) : (
        <div id={containerId} className={styles.hsEmbedHost} />
      )}
    </div>
  );
};

export default HubSpotEmbedForm;
