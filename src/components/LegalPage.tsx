/**
 * LegalPage Component
 *
 * Displays legal content (Imprint or Privacy Policy).
 * Content is fully localized through i18n.
 * Based on FirstContact project structure.
 */

import { useTranslation } from 'react-i18next';

interface LegalPageProps {
  type: 'imprint' | 'privacy';
  onBack: () => void;
}

export function LegalPage({ type, onBack }: LegalPageProps) {
  const { t } = useTranslation();

  const title = type === 'imprint' ? t('legal.imprint.title') : t('legal.privacy.title');

  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto">
      {/* Back button */}
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        {t('legal.back')}
      </button>

      {/* Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">{title}</h2>

        {type === 'imprint' ? <ImprintContent /> : <PrivacyContent />}
      </div>
    </div>
  );
}

function ImprintContent() {
  const { t } = useTranslation();

  return (
    <div className="prose prose-gray max-w-none space-y-6">
      {/* Info */}
      <p className="text-gray-600 italic">
        {t('legal.imprint.info')}
      </p>

      {/* Operator */}
      <section>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.imprint.operator')}
        </h3>
        <p className="text-gray-600">
          {t('legal.imprint.operatorName')}<br />
          {t('legal.imprint.operatorCallsign')}<br />
          {t('legal.imprint.operatorAddress')}<br />
          {t('legal.imprint.operatorCountry')}
        </p>
      </section>

      {/* Contact */}
      <section>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.imprint.contact')}
        </h3>
        <p className="text-gray-600">
          <a
            href={`mailto:${t('legal.imprint.contactEmail')}`}
            className="text-blue-600 hover:text-blue-800"
          >
            {t('legal.imprint.contactEmail')}
          </a>
        </p>
      </section>

      {/* Liability */}
      <section>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.imprint.liability.title')}
        </h3>
        <p className="text-gray-600">
          {t('legal.imprint.liability.text')}
        </p>
      </section>

      {/* Copyright */}
      <section>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.imprint.copyright.title')}
        </h3>
        <p className="text-gray-600">
          {t('legal.imprint.copyright.text')}
        </p>
      </section>
    </div>
  );
}

function PrivacyContent() {
  const { t } = useTranslation();

  return (
    <div className="prose prose-gray max-w-none space-y-6">
      {/* Intro */}
      <p className="text-gray-600">
        {t('legal.privacy.intro')}
      </p>

      {/* No Data Collection */}
      <section>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.privacy.noData.title')}
        </h3>
        <p className="text-gray-600 mb-2">
          {t('legal.privacy.noData.text')}
        </p>
        <ul className="list-disc list-inside text-gray-600 space-y-1">
          <li>{t('legal.privacy.noDataList.forms')}</li>
          <li>{t('legal.privacy.noDataList.cookies')}</li>
          <li>{t('legal.privacy.noDataList.tracking')}</li>
          <li>{t('legal.privacy.noDataList.server')}</li>
        </ul>
      </section>

      {/* Local Storage */}
      <section>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.privacy.localStorage.title')}
        </h3>
        <p className="text-gray-600">
          {t('legal.privacy.localStorage.text')}
        </p>
      </section>

      {/* Cloudflare */}
      <section>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.privacy.cloudflare.title')}
        </h3>
        <p className="text-gray-600">
          {t('legal.privacy.cloudflare.text')}
        </p>
      </section>

      {/* Rights */}
      <section>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.privacy.rights.title')}
        </h3>
        <p className="text-gray-600">
          {t('legal.privacy.rights.text')}
        </p>
      </section>

      {/* Contact */}
      <section>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.privacy.contact.title')}
        </h3>
        <p className="text-gray-600">
          {t('legal.privacy.contact.text')}{' '}
          <a
            href={`mailto:${t('legal.imprint.contactEmail')}`}
            className="text-blue-600 hover:text-blue-800"
          >
            {t('legal.imprint.contactEmail')}
          </a>
        </p>
      </section>
    </div>
  );
}
