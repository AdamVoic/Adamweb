export type ProjectCategoryKey = 'autoservisai' | 'spa' | 'gyvunai' | 'mada';

export interface ProjectMockupTheme {
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  accent: string;
  accentSoft: string;
  ctaInk?: string;
  heroTitle: string;
  heroSubtitle: string;
  ctaLabel: string;
  navItems: string[];
  services: { title: string; detail: string }[];
  badgeText: string;
  hoursLabel: string;
  styleVariant: 'dark-tech' | 'industrial' | 'craft-auto' | 'pet-warm' | 'zen-spa' | 'atelier';
}

export interface PortfolioProject {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  categoryKey: ProjectCategoryKey;
  statusLabel: string;
  summary: string;
  description: string;
  designFocus: string;
  mobileFocus: string;
  highlights: string[];
  /** Tikro projekto veikimo nuoroda (paliekama `null` prototipams) */
  liveUrl: string | null;
  /** Reprezentacinė projekto nuotrauka, naudojama maketo viduje ir kortelėje */
  photoUrl: string;
  photoAlt: string;
  /** Vertikali nuotraukos fokusavimo pozicija (0 = viršus, 0.5 = centras) */
  photoFocusY?: number;
  /** Jei yra pilna galutinės svetainės ekrano nuotrauka – nurodoma čia */
  screenshotUrl: string | null;
  mobileScreenshotUrl: string | null;
  mockup: ProjectMockupTheme;
}

export const projectCategories: { key: 'visi' | ProjectCategoryKey; label: string }[] = [
  { key: 'visi', label: 'Visi' },
  { key: 'autoservisai', label: 'Autoservisai' },
  { key: 'spa', label: 'Grožis ir SPA' },
  { key: 'gyvunai', label: 'Gyvūnų priežiūra' },
  { key: 'mada', label: 'Mada' },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'teksaka-autoservisas',
    title: 'Teksaka autoservisas',
    shortTitle: 'Teksaka',
    category: 'Autoservisai',
    categoryKey: 'autoservisai',
    statusLabel: 'Veikianti svetainė',
    summary:
      'Moderni autoserviso Kaune (Partizanų g. 27) svetainė su kontrastinga tamsia palete, diagnostikos paslaugomis ir greitu skambučio keliu.',
    description:
      'Sukurta ir paleista TEKSAKA autoserviso Kaune svetainė (Partizanų g. 27). Visų markių automobilių diagnostika, remontas ir techninė priežiūra su ypatinga patirtimi dirbant su švediškais automobiliais. Tamsi architektūrinė paletė su ryškiu žaliosios citrinos (#B8F500) akcentu išryškina svarbiausius veiksmus.',
    designFocus:
      'Tamsus #0A0B0C fonas, kontrastingas #B8F500 akcentas ir aiški paslaugų bei kontaktų struktūra.',
    mobileFocus:
      'Greitas skambutis (+370 614 38383), darbo laikas ir aiškus paslaugų sąrašas patogiam naršymui telefone.',
    highlights: [
      'Greita registracija ir tiesioginis skambutis iš pirmo ekrano',
      'Kategorizuotas remonto ir diagnostikos paslaugų katalogas',
      'Struktūruoti Kauno vietos, darbo laiko ir vietinio SEO duomenys',
    ],
    liveUrl: 'https://teksaka-website.judoadamv.workers.dev/',
    photoUrl: '/src/assets/images/real_teksaka_hero.jpg',
    photoAlt: 'TEKSAKA autoserviso Kaune pagrindinė nuotrauka su švedišku automobiliu ant keltuvo',
    screenshotUrl: null,
    mobileScreenshotUrl: null,
    mockup: {
      bg: '#0A0B0C',
      surface: '#14171A',
      ink: '#F5F7F8',
      muted: '#A3ABB2',
      accent: '#B8F500',
      accentSoft: 'rgba(184, 245, 0, 0.16)',
      ctaInk: '#0A0B0C',
      heroTitle: 'Automobilių diagnostika ir remontas Kaune',
      heroSubtitle: 'Visų markių priežiūra ir ypatinga patirtis su švediškais automobiliais.',
      ctaLabel: 'Registruotis vizitui',
      navItems: ['Paslaugos', 'Diagnostika', 'Kontaktai'],
      services: [
        { title: 'Automobilių diagnostika', detail: 'Klaidų nuskaitymas' },
        { title: 'Automobilių remontas', detail: 'Variklis ir stabdžiai' },
        { title: 'Techninė priežiūra', detail: 'Partizanų g. 27' },
      ],
      badgeText: 'Autoservisas · Kaunas',
      hoursLabel: 'I–V 09:00–18:00',
      styleVariant: 'dark-tech',
    },
  },
  {
    id: 'deikara-autoservisas',
    title: 'Deikara autoservisas',
    shortTitle: 'Deikara',
    category: 'Autoservisai',
    categoryKey: 'autoservisai',
    statusLabel: 'Veikianti svetainė',
    summary:
      'Veikianti DEIKARA autoserviso Kaune (Šilalės g. 6) svetainė su tamsiu mėlynu fonu, raudonais akcentais ir aiškia paslaugų struktūra.',
    description:
      'Sukurta ir paleista DEIKARA autoserviso Kaune svetainė (Šilalės g. 6). Automobilių remontas, ratų suvedimas, alyvos keitimas ir patikra prieš pirkimą. Griežta tamsi mėlyna paletė (#0B1018) su ryškiu raudonu (#E53935) akcentu išlaiko aiškią hierarchiją ir patogią registraciją.',
    designFocus:
      'Gilus #0B1018 fonas, raudonas #E53935 akcentas ir aiškus svarbiausių autoserviso paslaugų pateikimas.',
    mobileFocus:
      'Vieno paspaudimo skambutis (+370 679 05855) ir patogi registracija paslaugai tiesiai iš telefono.',
    highlights: [
      'Aiškiai išskirtos remonto, ratų suvedimo ir patikros paslaugos',
      'Kryptinga registracija vizitui ir patogus kontaktų pasiekiamumas',
      'Sutvarkyta vietinio SEO struktūra Kauno auditorijai',
    ],
    liveUrl: 'https://deikara-website.judoadamv.workers.dev/',
    photoUrl: '/src/assets/images/real_deikara_hero.jpg',
    photoAlt: 'DEIKARA autoserviso Kaune pagrindinė nuotrauka su automobiliu ant keltuvo',
    screenshotUrl: null,
    mobileScreenshotUrl: null,
    mockup: {
      bg: '#0B1018',
      surface: '#131A26',
      ink: '#F4F6F8',
      muted: '#A9B4C3',
      accent: '#E53935',
      accentSoft: 'rgba(229, 57, 53, 0.16)',
      ctaInk: '#FFFFFF',
      heroTitle: 'Automobilių remontas ir ratų suvedimas Kaune',
      heroSubtitle: 'Ratų geometrija, alyvos keitimas ir patikra prieš pirkimą Šilalės g. 6.',
      ctaLabel: 'Registruotis vizitui',
      navItems: ['Remontas', 'Suvedimas', 'Kontaktai'],
      services: [
        { title: 'Automobilių remontas', detail: 'Gedimų šalinimas' },
        { title: 'Ratų suvedimas', detail: 'Geometrijos patikra' },
        { title: 'Alyvos keitimas', detail: 'Filtrai ir priežiūra' },
      ],
      badgeText: 'Autoservisas · Kaunas',
      hoursLabel: 'Šilalės g. 6, Kaunas',
      styleVariant: 'industrial',
    },
  },
  {
    id: 'juliaus-autodirbtuves',
    title: 'Juliaus autodirbtuvės',
    shortTitle: 'Juliaus dirbtuvės',
    category: 'Autoservisai',
    categoryKey: 'autoservisai',
    statusLabel: 'Veikianti svetainė',
    summary:
      'Veikianti UAB „Juliaus autodirbtuvės“ Vilniuje (Savanorių pr. 174A-2) svetainė su tamsiu industriniu stiliumi ir šilto oranžinio akcento kontrastu.',
    description:
      'Sukurta ir paleista autoserviso Vilniuje svetainė (Savanorių pr. 174A-2). Automobilių diagnostika, variklio ir kėbulo remontas, autoelektrika bei techninė priežiūra. Tamsi grafito paletė (#0C0D0F) su oranžiniu (#E86A28) akcentu išryškina kontaktus ir paslaugų grupes.',
    designFocus:
      'Industrinis #0C0D0F fonas, šiltas #E86A28 akcentas ir aiškiai struktūruotas Vilniaus autoserviso paslaugų pateikimas.',
    mobileFocus:
      'Greitas skambutis (+370 670 31877) ir aiški paslaugų peržiūra patogiam naudojimui telefone.',
    highlights: [
      'Diagnostikos, variklio, kėbulo ir autoelektrikos paslaugos',
      'Aiškus Vilniaus adreso ir greito skambučio pateikimas',
      'Sutvarkyta vietinio SEO struktūra AutoRepair schema',
    ],
    liveUrl: 'https://juliaus-website.judoadamv.workers.dev/',
    photoUrl: '/src/assets/images/real_julius_hero.jpg',
    photoAlt: 'Juliaus autodirbtuvės Vilniuje pagrindinė nuotrauka su automobiliu ant keltuvo ir meistru',
    photoFocusY: 0.45,
    screenshotUrl: null,
    mobileScreenshotUrl: null,
    mockup: {
      bg: '#0C0D0F',
      surface: '#16181D',
      ink: '#F3F4F6',
      muted: '#9CA3AF',
      accent: '#E86A28',
      accentSoft: 'rgba(232, 106, 40, 0.16)',
      ctaInk: '#FFFFFF',
      heroTitle: 'Automobilių remontas ir diagnostika Vilniuje',
      heroSubtitle: 'Diagnostika, variklio ir kėbulo darbai, autoelektrika Savanorių pr. 174A-2.',
      ctaLabel: 'Skambinti servisui',
      navItems: ['Paslaugos', 'Dirbtuvės', 'Kontaktai'],
      services: [
        { title: 'Diagnostika', detail: 'Sistemų patikra' },
        { title: 'Variklio ir kėbulo', detail: 'Remonto darbai' },
        { title: 'Autoelektrika', detail: 'Gedimų šalinimas' },
      ],
      badgeText: 'Autoservisas · Vilnius',
      hoursLabel: 'Savanorių pr. 174A-2',
      styleVariant: 'craft-auto',
    },
  },
  {
    id: 'daisy-sunu-kirpykla',
    title: 'Daisy šunų kirpykla',
    shortTitle: 'Daisy kirpykla',
    category: 'Gyvūnų priežiūra',
    categoryKey: 'gyvunai',
    statusLabel: 'Veikianti svetainė',
    summary:
      'Veikianti Daisy šunų kirpyklos Kaune (Gričiupio g. 3) svetainė su šilta smėlio ir šalavijų žalios spalvų palete.',
    description:
      'Sukurta ir paleista šunų kirpyklos Kaune svetainė (Gričiupio g. 3). Šunų kirpimas, maudymas, higieninis ir nagų kirpimas, kailio priežiūra bei nukailinimas. Šviesus #FAF7F2 fonas ir ramus #849481 šalavijų atspalvis kuria jaukią ir patikimą atmosferą šeimininkams.',
    designFocus:
      'Šviesi #FAF7F2 dramblio kaulo ir šalavijų žalios #849481 paletė su šilta augintinių fotografija.',
    mobileFocus:
      'Greitas skambutis (+370 617 47722), darbo laikas ir aiškus procedūrų sąrašas telefone.',
    highlights: [
      'Visas šunų kirpimo, maudymo ir kailio priežiūros katalogas',
      'Aiškiai pateiktas Kauno adresas ir darbo laikas',
      'LocalBusiness SEO struktūra su paslaugų sąrašu',
    ],
    liveUrl: 'https://daisy-website.judoadamv.workers.dev/',
    photoUrl: '/src/assets/images/real_daisy_hero.jpg',
    photoAlt: 'Daisy šunų kirpykla Kaune pagrindinė nuotrauka su baltu šuniuku studijoje',
    photoFocusY: 0.42,
    screenshotUrl: null,
    mobileScreenshotUrl: null,
    mockup: {
      bg: '#FAF7F2',
      surface: '#FFFFFF',
      ink: '#292B28',
      muted: '#646A62',
      accent: '#849481',
      accentSoft: 'rgba(132, 148, 129, 0.16)',
      ctaInk: '#FFFFFF',
      heroTitle: 'Švelni šunų kirpykla Kaune',
      heroSubtitle: 'Kirpimas, maudymas, higieninė ir kailio priežiūra Gričiupio g. 3.',
      ctaLabel: 'Registruotis vizitui',
      navItems: ['Paslaugos', 'Apie studiją', 'Kontaktai'],
      services: [
        { title: 'Šunų kirpimas', detail: 'Formavimas ir stilius' },
        { title: 'Maudymas ir kailis', detail: 'Nukailinimas, išpešimas' },
        { title: 'Higieninis kirpimas', detail: 'Nagai ir priežiūra' },
      ],
      badgeText: 'Šunų kirpykla · Kaunas',
      hoursLabel: 'I–V 09:00–18:00',
      styleVariant: 'pet-warm',
    },
  },
  {
    id: 'gero-masazo-namai',
    title: 'Gero masažo namai',
    shortTitle: 'Gero masažo namai',
    category: 'Grožis ir SPA',
    categoryKey: 'spa',
    statusLabel: 'Veikianti svetainė',
    summary:
      'Veikianti Gero masažo namų Marijampolėje (Vytauto g. 27A) svetainė su ramia lino smėlio, bronzos ir šalavijų palete.',
    description:
      'Sukurta ir paleista masažų ir SPA ritualų studijos Marijampolėje svetainė (Vytauto g. 27A). Atpalaiduojantys ir klasikiniai masažai, masažai dviem, SPA ritualai, veido ir kūno priežiūros procedūros. Šiltas #F7F2E9 fonas, #302A26 tipografija ir #A57C58 bronzos akcentas perteikia tikrą poilsio atmosferą.',
    designFocus:
      'Šviesi #F7F2E9 lino, #302A26 teksto ir #A57C58 bronzos paletė su rafinuota serif tipografija.',
    mobileFocus:
      'Patogus masažų bei SPA ritualų sąrašas ir tiesioginis skambutis (+370 673 75548) telefone.',
    highlights: [
      'Atpalaiduojantys, klasikiniai masažai ir ritualai dviem',
      'Švelni SPA vizualinė atmosfera su veido ir kūno procedūromis',
      'Marijampolės vietos ir darbo laiko DaySpa SEO duomenys',
    ],
    liveUrl: 'https://geromasazonamai.judoadamv.workers.dev/',
    photoUrl: '/src/assets/images/real_geromasazo_hero.jpg',
    photoAlt: 'Gero masažo namai Marijampolėje šviesus SPA interjeras su lino užuolaidomis ir akmenimis',
    photoFocusY: 0.5,
    screenshotUrl: null,
    mobileScreenshotUrl: null,
    mockup: {
      bg: '#F7F2E9',
      surface: '#FCF9F4',
      ink: '#302A26',
      muted: '#6E645C',
      accent: '#A57C58',
      accentSoft: 'rgba(165, 124, 88, 0.16)',
      ctaInk: '#FFFFFF',
      heroTitle: 'Masažai ir SPA ritualai Marijampolėje',
      heroSubtitle: 'Skirkite laiko sau ramioje aplinkoje Vytauto g. 27A.',
      ctaLabel: 'Užsisakyti laiką',
      navItems: ['Masažai', 'SPA ritualai', 'Kontaktai'],
      services: [
        { title: 'Atpalaiduojantis', detail: 'Ir klasikinis masažas' },
        { title: 'Masažas dviem', detail: 'SPA ritualai poilsiui' },
        { title: 'Veido ir kūno', detail: 'Priežiūros procedūros' },
      ],
      badgeText: 'SPA · Marijampolė',
      hoursLabel: 'I–V 09:00–18:00',
      styleVariant: 'zen-spa',
    },
  },
  {
    id: 'mamos-atelier',
    title: 'Mamos Atelier',
    shortTitle: 'Mamos Atelier',
    category: 'Mada',
    categoryKey: 'mada',
    statusLabel: 'Veikianti svetainė',
    summary:
      'Veikianti drabužių taisymo ir siuvyklos Vilniuje (Konstitucijos pr. 8A) svetainė su šilta redakcine estetika ir konsultacijų registracija.',
    description:
      'Sukurta ir paleista Mamos Atelier svetainė Vilniuje (Konstitucijos pr. 8A). Drabužių taisymas, suknelių ir švarkų koregavimas, kelnių trumpinimas bei individualus pritaikymas. Šviesi #FAF7F2 dramblio kaulo ir #30251F espreso paletė pabrėžia rankų darbo kruopštumą ir kokybę.',
    designFocus:
      'Redakcinė #FAF7F2 ir #30251F espreso spalvų paletė su šilta rankų darbo fotografija.',
    mobileFocus:
      'Patogi registracija konsultacijai internetu ir tiesioginis skambutis (+370 618 46856).',
    highlights: [
      'Drabužių taisymo, koregavimo ir individualaus pritaikymo paslaugos',
      'Integruota registracija konsultacijai per Calendly',
      'Vilniaus vietos ir darbo laiko LocalBusiness SEO duomenys',
    ],
    liveUrl: 'https://mamosatelier-website.judoadamv.workers.dev/',
    photoUrl: '/src/assets/images/real_mamosatelier_hero.jpg',
    photoAlt: 'Mamos Atelier Vilniuje siuvėjos rankų darbas koreguojant šviesų švarką',
    photoFocusY: 0.36,
    screenshotUrl: null,
    mobileScreenshotUrl: null,
    mockup: {
      bg: '#FAF7F2',
      surface: '#FFFFFF',
      ink: '#30251F',
      muted: '#73655B',
      accent: '#30251F',
      accentSoft: 'rgba(48, 37, 31, 0.12)',
      ctaInk: '#FAF7F2',
      heroTitle: 'Drabužių taisymas ir siuvykla Vilniuje',
      heroSubtitle: 'Kruopštus koregavimas ir individualus pritaikymas Konstitucijos pr. 8A.',
      ctaLabel: 'Registruotis konsultacijai',
      navItems: ['Paslaugos', 'Apie ateljė', 'Kontaktai'],
      services: [
        { title: 'Suknelių koregavimas', detail: 'Tikslus pritaikymas' },
        { title: 'Švarkų taisymas', detail: 'Rankų darbo kokybė' },
        { title: 'Kelnių trumpinimas', detail: 'Greiti sprendimai' },
      ],
      badgeText: 'Ateljė · Vilnius',
      hoursLabel: 'I–V 10:00–18:00',
      styleVariant: 'atelier',
    },
  },
];
