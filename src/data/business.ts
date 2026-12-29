/**
 * „Adam Studija“ verslo ir kontaktų duomenys.
 */
export interface BusinessConfig {
  brandName: string;
  tagline: string;
  location: string;
  ownerPhotoUrl: string;
  ownerPhotoAlt: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  emailSubjectPrefix: string;
  responseTimeNote: string;
  standardTimelineNote: string;
  analytics: {
    gaMeasurementId: string;
  };
  searchConsole: {
    verificationToken: string;
  };
  hasVerifiedEmail: boolean;
}

export const businessConfig: BusinessConfig = {
  brandName: 'Adam Studija',
  tagline: 'Individualus dizainas · SEO optimizacija · Mobilioji versija',
  location: 'Lietuva',
  ownerPhotoUrl: '/src/assets/images/about_web_studio_1798534303013.jpg',
  ownerPhotoAlt: 'Adam Studija skaitmeninio dizaino ir svetainių kūrimo darbo vieta',
  phoneDisplay: '+370 689 32005',
  phoneHref: 'tel:+37068932005',
  email: 'judoadamv@gmail.com',
  emailHref: 'mailto:judoadamv@gmail.com',
  emailSubjectPrefix: 'Nauja užklausa – Adam Studija',
  responseTimeNote: 'Į užklausas atsakome per 1 darbo dieną.',
  standardTimelineNote:
    'Įprasta reprezentacinė svetainė gali būti paruošta maždaug per savaitę nuo informacijos suderinimo. Sudėtingesnių projektų terminai derinami individualiai.',
  analytics: {
    gaMeasurementId: '',
  },
  searchConsole: {
    verificationToken: '',
  },
  hasVerifiedEmail: true,
};
