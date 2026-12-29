export type ServiceIconKey =
  | 'globe'
  | 'refresh'
  | 'search'
  | 'bar-chart'
  | 'radar'
  | 'cloud';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  detailedDescription: string;
  deliverables: string[];
  idealFor: string;
  icon: ServiceIconKey;
}

export const servicesList: ServiceItem[] = [
  {
    id: 'svetainiu-kurimas',
    index: '01',
    title: 'Interneto svetainių kūrimas',
    description:
      'Individualios svetainės, pritaikytos įmonės veiklai, auditorijai ir prekės ženklui.',
    detailedDescription:
      'Kuriame unikalias reprezentacines ir paslaugų svetaines nuo pirmo struktūros plano iki pilno techninio įgyvendinimo. Kiekvienas sprendimas pritaikomas taip, kad lankytojas aiškiai suprastų Jūsų pasiūlą ir lengvai susisiektų bet kuriame įrenginyje.',
    deliverables: [
      'Individualus UI dizainas ir informacinė architektūra',
      'Švarus, greitas React / TypeScript programavimas',
      'Pilnai pritaikyta mobilioji ir planšetės versija',
      'Kontaktų forma ir tiesioginiai skambučio mygtukai',
    ],
    idealFor: 'Naujiems ir augantiems Lietuvos verslams, norintiems išsiskirti profesionaliu įvaizdžiu.',
    icon: 'globe',
  },
  {
    id: 'svetainiu-atnaujinimas',
    index: '02',
    title: 'Svetainių atnaujinimas',
    description:
      'Esamų svetainių dizaino, struktūros, greičio ir mobiliosios versijos gerinimas.',
    detailedDescription:
      'Atnaujiname morališkai pasenusias ar lėtai veikiančias svetaines. Pageriname vizualinę kokybę, supaprastiname navigaciją, optimizuojame įkrovimo spartą ir pritaikome puslapį šiuolaikiniams telefonų ekranams.',
    deliverables: [
      'Esamos svetainės struktūros ir naudojimo analizė',
      'Modernus vizualinis atnaujinimas ir tipografijos tvarka',
      'Mobiliosios versijos ir greičio optimizavimas',
      'Sklandus perkėlimas neprarandant adreso ir struktūros',
    ],
    idealFor: 'Įmonėms, kurių svetainė nebeatspindi paslaugų kokybės arba nepatogi telefone.',
    icon: 'refresh',
  },
  {
    id: 'seo-optimizacija',
    index: '03',
    title: 'SEO optimizacija',
    description:
      'Techninis svetainės paruošimas Google paieškai, metaduomenys ir aiški puslapių struktūra.',
    detailedDescription:
      'Kiekvieną svetainę paruošiame taip, kad paieškos sistemos lengvai suprastų jos turinį. Sutvarkome semantines antraštes, unikalius metaduomenis, Open Graph dalijimosi korteles, struktūrinius duomenis ir greičio rodiklius.',
    deliverables: [
      'Semantinė HTML ir H1–H3 antraščių hierarchija',
      'Lietuviški title, meta description ir Open Graph duomenys',
      'Schema.org struktūriniai duomenys verslui',
      'Paveikslėlių aprašymai (alt) ir įkrovimo optimizavimas',
    ],
    idealFor: 'Verslams, siekiantiems ilgalaikio ir kokybiško matomumo Google paieškoje.',
    icon: 'search',
  },
  {
    id: 'google-analytics',
    index: '04',
    title: 'Google Analytics',
    description: 'Lankytojų ir svarbių veiksmų analizės įrankių paruošimas.',
    detailedDescription:
      'Paruošiame atsakingą Google Analytics 4 integraciją su vartotojo sutikimo mechanizmu. Galėsite suprasti, iš kurių kanalų ateina lankytojai, kurios skiltys jiems aktualiausios ir kurie mygtukai generuoja daugiausiai užklausų.',
    deliverables: [
      'GA4 matavimo prijungimas su vartotojo sutikimo juosta',
      'Pagrindinių lankytojų srauto ir įsitraukimo įvykių stebėjimas',
      'Privatumo principus atitinkantis įkėlimas tik po sutikimo',
      'Trumpa instrukcija, kaip peržiūrėti svarbiausius rodiklius',
    ],
    idealFor: 'Sprendimų priėmimui remiantis realiais lankytojų elgsenos duomenimis.',
    icon: 'bar-chart',
  },
  {
    id: 'google-search-console',
    index: '05',
    title: 'Google Search Console',
    description:
      'Svetainės matomumo Google paieškoje stebėjimas ir indeksavimo įrankių prijungimas.',
    detailedDescription:
      'Prijungiame svetainę prie Google Search Console, kad matytumėte, pagal kokias užklausas Jūsų puslapis randamas, ar visi puslapiai sėkmingai indeksuoti ir ar nekyla techninių klaidų.',
    deliverables: [
      'Nuosavybės patvirtinimo metaduomenų paruošimas',
      'Indeksavimo būklės ir paieškos užklausų stebėsena',
      'Svetainės žemėlapio ir techninių signalų patikra',
      'Aiški techninė bazė tolesniam SEO augimui',
    ],
    idealFor: 'Verslams, norintiems skaidriai stebėti savo pozicijas ir sveikatą Google paieškoje.',
    icon: 'radar',
  },
  {
    id: 'svetaines-paleidimas',
    index: '06',
    title: 'Svetainės paleidimas',
    description: 'Techninis projekto paruošimas, talpinimas ir domeno prijungimas.',
    detailedDescription:
      'Pasirūpiname, kad svetainė saugiai ir greitai pasiektų lankytojus. Paruošiame projektą Cloudflare Workers infrastruktūrai, prijungiame Jūsų domeną, įjungiame SSL sertifikatą ir patikriname veikimą viešame tinkle.',
    deliverables: [
      'Projektui paruošta Cloudflare Workers konfigūracija',
      'Domeno ir DNS įrašų prijungimas',
      'Automatinis HTTPS / SSL saugumo sertifikatas',
      'Galutinė nuorodų, formų ir mobiliojo veikimo patikra',
    ],
    idealFor: 'Tiems, kurie nori gauti pilnai paleistą sprendimą be papildomų techninių rūpesčių.',
    icon: 'cloud',
  },
];

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export const workflowSteps: WorkflowStep[] = [
  {
    step: '01',
    title: 'Verslo aptarimas',
    description: 'Išsiaiškiname Jūsų veiklą, tikslus ir svetainės poreikius.',
  },
  {
    step: '02',
    title: 'Dizaino prototipas',
    description: 'Paruošiame pirminę svetainės viziją.',
  },
  {
    step: '03',
    title: 'Sprendimų suderinimas',
    description: 'Suderiname dizainą, turinį ir funkcijas.',
  },
  {
    step: '04',
    title: 'Programavimas ir patikra',
    description: 'Įgyvendiname svetainę ir patikriname jos veikimą.',
  },
  {
    step: '05',
    title: 'Svetainės paleidimas',
    description: 'Prijungiame svetainę prie domeno ir paruošiame paieškos sistemoms.',
  },
];
