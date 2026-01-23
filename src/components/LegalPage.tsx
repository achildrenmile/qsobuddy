/**
 * LegalPage Component
 *
 * Displays legal content (Imprint or Privacy Policy).
 * Content is fully localized through i18n.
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
    <div className="prose prose-gray max-w-none">
      {/* Responsible party */}
      <section className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.imprint.responsibleParty')}
        </h3>
        <p className="text-gray-600 whitespace-pre-line">
          {t('legal.imprint.responsiblePartyContent')}
        </p>
      </section>

      {/* Contact */}
      <section className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.imprint.contact')}
        </h3>
        <p className="text-gray-600 whitespace-pre-line">
          {t('legal.imprint.contactContent')}
        </p>
      </section>

      {/* Disclaimer */}
      <section className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.imprint.disclaimer')}
        </h3>
        <p className="text-gray-600">
          {t('legal.imprint.disclaimerContent')}
        </p>
      </section>

      {/* External Links */}
      <section>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.imprint.externalLinks')}
        </h3>
        <p className="text-gray-600">
          {t('legal.imprint.externalLinksContent')}
        </p>
      </section>
    </div>
  );
}

function PrivacyContent() {
  const { t } = useTranslation();

  return (
    <div className="prose prose-gray max-w-none">
      {/* Overview */}
      <section className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.privacy.overview')}
        </h3>
        <p className="text-gray-600">
          {t('legal.privacy.overviewContent')}
        </p>
      </section>

      {/* Data Collection */}
      <section className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.privacy.dataCollection')}
        </h3>
        <p className="text-gray-600">
          {t('legal.privacy.dataCollectionContent')}
        </p>
      </section>

      {/* Local Storage */}
      <section className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.privacy.localStorage')}
        </h3>
        <p className="text-gray-600">
          {t('legal.privacy.localStorageContent')}
        </p>
      </section>

      {/* Hosting */}
      <section className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.privacy.hosting')}
        </h3>
        <p className="text-gray-600 whitespace-pre-line">
          {t('legal.privacy.hostingContent')}
        </p>
      </section>

      {/* Cookies */}
      <section className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.privacy.cookies')}
        </h3>
        <p className="text-gray-600">
          {t('legal.privacy.cookiesContent')}
        </p>
      </section>

      {/* Your Rights */}
      <section className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.privacy.yourRights')}
        </h3>
        <p className="text-gray-600 whitespace-pre-line">
          {t('legal.privacy.yourRightsContent')}
        </p>
      </section>

      {/* Contact */}
      <section>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {t('legal.privacy.contact')}
        </h3>
        <p className="text-gray-600">
          {t('legal.privacy.contactContent')}
        </p>
      </section>
    </div>
  );
}
