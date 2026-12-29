/**
 * Patvirtintų klientų atsiliepimų duomenų failas.
 * Kai `verifiedTestimonials` sąrašas tuščias, svetainė automatiškai ir skaidriai rodo
 * išbaigtą skiltį „Projektų apžvalgos“ su konkrečių dizaino sprendimų aprašymais.
 */

export interface VerifiedTestimonial {
  id: string;
  /** Kliento vardas ir pavardės inicialas, pvz. "Tomas K." */
  name: string;
  /** Įmonės pavadinimas (jei klientas sutiko skelbti) */
  company?: string;
  /** Paslaugos kategorija */
  serviceCategory: string;
  /** Patvirtintas atsiliepimo tekstas */
  quote: string;
  /** Tikra kliento nuotrauka (jei gautas leidimas) */
  avatarUrl?: string;
  avatarAlt?: string;
  /** Įvertinimas (1–5), jei klientas pateikė */
  rating?: number;
  /** Atsiliepimo data, jei klientas pateikė */
  date?: string;
}

export const verifiedTestimonials: VerifiedTestimonial[] = [];
