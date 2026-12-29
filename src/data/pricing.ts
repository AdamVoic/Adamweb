/**
 * Redaguojami „Adam Studija“ kainodaros paketai.
 */
export interface PricingPackage {
  id: string;
  name: string;
  priceLabel: string;
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
}

export const pricingPackages: PricingPackage[] = [
  {
    id: 'pradinis',
    name: 'Pradinis',
    priceLabel: 'Individualus pasiūlymas',
    features: [
      'Reprezentacinė svetainė.',
      'Individualus dizainas.',
      'Mobilioji versija.',
      'Kontaktų skiltis.',
      'Bazinis SEO.',
    ],
    ctaLabel: 'Aptarti projektą',
  },
  {
    id: 'verslo',
    name: 'Verslo',
    priceLabel: 'Individualus pasiūlymas',
    highlighted: true,
    features: [
      'Didesnė svetainė.',
      'Paslaugų katalogas.',
      'Projektų ar nuotraukų galerija.',
      'Kontaktų funkcijos.',
      'SEO paruošimas.',
      'Analitikos integracija.',
    ],
    ctaLabel: 'Aptarti projektą',
  },
  {
    id: 'individualus',
    name: 'Individualus',
    priceLabel: 'Individualus pasiūlymas',
    features: [
      'Individualus dizainas.',
      'Sudėtingesnės funkcijos.',
      'Interaktyvūs elementai.',
      'Individualūs integravimo sprendimai.',
      'Projekto paleidimas.',
    ],
    ctaLabel: 'Aptarti projektą',
  },
];
