export interface EnquiryPayload {
  formType:
    | 'course_hero'
    | 'geo_hero'
    | 'home_demo'
    | 'contact'
    | 'demo_modal'
    | 'voucher_hero'
    | 'voucher_cta'
    | 'corporate_training'
    | 'hire_from_us'
    | 'industrial_visit'
    | 'support_ticket'
    | 'visa_help_desk'
    | 'accommodation_stay'
    | 'register_for_demo'
    | 'info_page';
  name: string;
  email?: string;
  phone: string;
  course?: string;
  mode?: string;
  city?: string;
  country?: string;
  message?: string;
  sourceUrl?: string;
  companyTrap?: string;
  captchaToken?: string;
}

export interface EnquirySubmissionResult {
  persisted: boolean;
  httpStatus?: number;
  errorCode?: string;
  referenceId?: string;
  provider?: string;
  statusMessage: string;
  whatsappUrl: string;
  mailtoUrl: string;
}

export function buildEnquiryFallbackUrls(payload: EnquiryPayload) {
  const lines = [
    `Course / Topic: ${payload.course || 'General Training Enquiry'}`,
    payload.mode ? `Preferred Mode: ${payload.mode}` : '',
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    payload.email ? `Email: ${payload.email}` : '',
    payload.city || payload.country ? `Location: ${[payload.city, payload.country].filter(Boolean).join(', ')}` : '',
    payload.message ? `Notes: ${payload.message}` : '',
    payload.sourceUrl ? `Page: ${payload.sourceUrl}` : ''
  ].filter(Boolean);

  const summaryText = lines.join('\n');

  return {
    whatsappUrl: `https://wa.me/918750004411?text=${encodeURIComponent(`Hi I-Medita Admissions,\n${summaryText}`)}`,
    mailtoUrl: `mailto:info@imedita.com?subject=${encodeURIComponent(
      `Training Enquiry: ${payload.course || 'I-Medita Courses'}`
    )}&body=${encodeURIComponent(summaryText)}`
  };
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquirySubmissionResult> {
  const { whatsappUrl, mailtoUrl } = buildEnquiryFallbackUrls(payload);
  const sourceUrl =
    payload.sourceUrl || (typeof window !== 'undefined' ? window.location.href : 'https://www.imedita.com/');

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        ...payload,
        sourceUrl,
        ...(payload.captchaToken ? { captchaToken: payload.captchaToken } : {})
      })
    });

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return {
        persisted: false,
        httpStatus: response.status,
        errorCode: 'NON_JSON_RESPONSE',
        statusMessage:
          'Automated CRM backend is not connected in this preview environment. Your details have not been saved remotely — please send your pre-filled enquiry directly via WhatsApp, Email, or Phone below.',
        whatsappUrl,
        mailtoUrl
      };
    }

    const data = await response.json();
    if (response.ok && data?.persisted === true) {
      return {
        persisted: true,
        httpStatus: response.status,
        referenceId: data.referenceId,
        provider: data.provider,
        statusMessage: 'Your enquiry has been received by I-Medita Admissions.',
        whatsappUrl,
        mailtoUrl
      };
    }

    return {
      persisted: false,
      httpStatus: response.status,
      errorCode: data?.code,
      statusMessage:
        data?.error ||
        'CRM endpoint returned unconfigured status. Your enquiry was not stored automatically — please dispatch it via WhatsApp, Email, or Phone below.',
      whatsappUrl,
      mailtoUrl
    };
  } catch {
    return {
      persisted: false,
      statusMessage:
        'CRM backend is offline or unconfigured in this preview environment. Your details were not saved remotely — please send your pre-filled enquiry via WhatsApp, Email, or Phone below.',
      whatsappUrl,
      mailtoUrl
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
