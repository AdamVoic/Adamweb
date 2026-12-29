export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: 'trukme',
    question: 'Kiek laiko užtrunka sukurti svetainę?',
    answer:
      'Įprastą reprezentacinę svetainę galima paruošti maždaug per savaitę nuo visos reikiamos informacijos ir dizaino krypties suderinimo. Didesnių ar individualių funkcijų projektų terminai aptariami asmeniškai.',
  },
  {
    id: 'telefonai',
    question: 'Ar svetainė bus pritaikyta telefonams?',
    answer:
      'Taip. Kiekviena svetainė kuriama taip, kad atrodytų profesionaliai ir būtų patogi naudoti telefonuose, planšetėse, nešiojamuosiuose kompiuteriuose ir dideliuose monitoriuose.',
  },
  {
    id: 'atnaujinimas',
    question: 'Ar galima atnaujinti esamą svetainę?',
    answer:
      'Taip. Galime atnaujinti esamos svetainės dizainą, pagerinti jos struktūrą, greitį, mobilųjį patogumą ir techninį paruošimą paieškos sistemoms.',
  },
  {
    id: 'seo',
    question: 'Ar pasirūpinsite SEO?',
    answer:
      'Taip. Kiekviename projekte sutvarkome techninius SEO pagrindus: semantinę HTML struktūrą, aiškias antraštes, lietuviškus metaduomenis, Open Graph informaciją ir paveikslėlių aprašymus.',
  },
  {
    id: 'analytics',
    question: 'Ar galima prijungti Google Analytics?',
    answer:
      'Taip. Galime įdiegti pasirenkamą Google Analytics 4 integraciją su vartotojo sutikimo mechanizmu, kad galėtumėte atsakingai stebėti lankytojų srautus ir svarbiausius veiksmus.',
  },
  {
    id: 'domenas',
    question: 'Ar galite prijungti svetainę prie mano domeno?',
    answer:
      'Taip. Pasirūpiname talpinimo aplinka, DNS nustatymais, saugiu SSL sertifikatu ir pilnu svetainės paleidimu Jūsų turimame arba naujai įsigytame domene.',
  },
  {
    id: 'anglu-versija',
    question: 'Ar galima sukurti anglišką versiją?',
    answer:
      'Taip. Priklausomai nuo poreikio, galime sukurti patogų kalbos perjungimą ir pilnai pritaikytą anglišką svetainės versiją.',
  },
  {
    id: 'dizaino-suderinimas',
    question: 'Kaip suderinamas dizainas?',
    answer:
      'Po trumpo verslo aptarimo paruošiame pirminį dizaino prototipą. Kartu peržiūrime vizualinę kryptį, spalvas, tekstus ir funkcijas, atliekame reikiamus patikslinimus ir tik tuomet pradedame galutinį programavimą.',
  },
];
