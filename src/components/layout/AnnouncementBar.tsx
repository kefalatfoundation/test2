import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ORGANIZATION } from '../../data/kefalat';
import { useLanguage } from '../../i18n/LanguageContext';
import './Layout.css';

export function AnnouncementBar() {
  const { t } = useLanguage();

  const message = t({
    nl: `Erkende ANBI-stichting sinds ${ORGANIZATION.anbiDate.nl}`,
    en: `Recognized ANBI charity since ${ORGANIZATION.anbiDate.en}`,
    da: `بنیاد رسمی با وضعیت ANBI از ${ORGANIZATION.anbiDate.da}`,
  });

  const ariaLabel = t({
    nl: 'Lees meer over onze ANBI-status en transparantie',
    en: 'Learn more about our ANBI status and transparency',
    da: 'اطلاعات بیشتر درباره وضعیت ANBI و شفافیت بنیاد',
  });

  return (
    <div className="announcement-bar" role="region" aria-label="ANBI">
      <div className="container announcement-bar__inner">
        <Link to="/anbi" className="announcement-bar__link" aria-label={ariaLabel}>
          <span className="announcement-bar__badge">ANBI</span>
          <span className="announcement-bar__text">{message}</span>
          <ArrowRight
            size={15}
            strokeWidth={1.75}
            className="announcement-bar__arrow"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  );
}

export default AnnouncementBar;
