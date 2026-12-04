// Seed collection for The Endangered Archive.
// Add a language by appending an object here; visitors can also add one
// through the "Add a language" form (stored in their browser).

export const CONTINENTS = [
  { slug: 'north-america', name: 'North America', short: 'N. America' },
  { slug: 'south-america', name: 'South America', short: 'S. America' },
  { slug: 'europe', name: 'Europe', short: 'Europe' },
  { slug: 'africa', name: 'Africa', short: 'Africa' },
  { slug: 'asia', name: 'Asia', short: 'Asia' },
  { slug: 'australia-oceania', name: 'Australia / Oceania', short: 'Oceania' },
]

export const STATUSES = [
  'Vulnerable',
  'Definitely endangered',
  'Severely endangered',
  'Critically endangered',
  'Extinct',
  'Reawakening',
]

export const LANGUAGES = [
  {
    slug: 'ainu',
    name: 'Ainu',
    nativeName: 'アイヌ・イタㇰ (Aynu itak)',
    status: 'Critically endangered',
    speakers: 10,
    country: 'Japan',
    continent: 'asia',
    region: 'Hokkaidō and the Kuril islands, Japan',
    blurb:
      'The language of the Ainu people of northern Japan, carried for centuries in sung epics rather than writing.',
    history:
      'Ainu is a language isolate: no relative has ever been proven. It was once spoken across Hokkaidō, Sakhalin and the Kuril islands. Assimilation policies from the late nineteenth century banned its use in schools, and within a few generations it had almost no first-language speakers. Japan recognised the Ainu as an Indigenous people in 2019, and revival classes and radio lessons continue today.',
    culture:
      'Ainu knowledge lived in oral literature: the yukar, long heroic epics, and the kamuy yukar, songs in which gods and animals tell their own stories. Embroidery, woodcarving and the iyomante ceremony are bound up with the language.',
    words: [
      { word: 'iyairaykere', meaning: 'thank you', pronunciation: 'ee-yai-rai-KE-re' },
      { word: 'irankarapte', meaning: 'hello / how are you', pronunciation: 'ee-ran-ka-RAP-te', note: 'Literally "let me softly touch your heart".' },
      { word: 'kamuy', meaning: 'god / spirit of nature', pronunciation: 'KA-mooy' },
      { word: 'cise', meaning: 'house', pronunciation: 'CHI-se' },
      { word: 'wakka', meaning: 'water', pronunciation: 'WAK-ka' },
    ],
  },
  {
    slug: 'bade',
    name: 'Bade',
    nativeName: '',
    status: 'Vulnerable',
    speakers: 250000,
    country: 'Nigeria',
    continent: 'africa',
    region: 'Yobe State, northern Nigeria',
    blurb:
      'A West Chadic language of north-eastern Nigeria, under pressure from Hausa in markets, schools and radio.',
    history:
      'Bade belongs to the Chadic branch of the Afro-Asiatic family. Its speakers live around Gashua and the wetlands of the Yobe river. Many younger speakers now grow up using Hausa as their main language, and some neighbouring dialects have already gone silent.',
    culture:
      'The Bade emirate at Gashua keeps a traditional court, and farming and fishing along the river shape much of the everyday vocabulary.',
    words: [],
  },
  {
    slug: 'badeshi',
    name: 'Badeshi',
    nativeName: 'Badakhshi',
    status: 'Extinct',
    speakers: 3,
    country: 'Pakistan',
    continent: 'asia',
    region: 'Bishigram valley, Swat, Pakistan',
    blurb:
      'Long thought gone, Badeshi was found again in a single mountain valley, kept alive by a handful of elderly men.',
    history:
      'Badeshi is an Iranian language whose speakers settled in the Bishigram valley generations ago. Their families switched to Torwali, the language around them, and by the 2000s only a few elderly men still remembered it. It is often listed as extinct because no children have learned it.',
    culture:
      'What survives is mostly everyday vocabulary and short phrases, remembered by the last speakers and recorded by visiting researchers.',
    words: [],
  },
  {
    slug: 'banjari',
    name: 'Banjari',
    nativeName: 'Lambadi / Gorboli / Gor',
    status: 'Vulnerable',
    speakers: 4000000,
    country: 'India',
    continent: 'asia',
    region: 'Telangana, Karnataka, Maharashtra and beyond, India',
    blurb:
      'The language of the Banjara, once travelling traders. Millions speak it, but it has no script of its own and is rarely taught.',
    history:
      'Banjari is an Indo-Aryan language linked to Rajasthani. The Banjara moved goods across India by bullock caravan for centuries, which is why their communities, called tandas, are spread across many states. With no official status, children are schooled in the regional language and Banjari is passed on mostly at home.',
    culture:
      'Banjara women are known for mirror-work embroidery and heavy silver jewellery. Songs and dances at the Teej festival are performed in Banjari.',
    words: [],
  },
  {
    slug: 'cornish',
    name: 'Cornish',
    nativeName: 'Kernewek',
    status: 'Reawakening',
    speakers: 600,
    country: 'United Kingdom',
    continent: 'europe',
    region: 'Cornwall, United Kingdom',
    blurb:
      'Declared dead in the eighteenth century and brought back by learners. Some children now grow up speaking it.',
    history:
      'Cornish is a Brittonic Celtic language, close to Breton and Welsh. It lost ground to English after the Reformation, and by the late 1700s it was no longer spoken as a community language. Revivalists rebuilt it from old texts in the twentieth century. UNESCO changed its status from "extinct" in 2010.',
    culture:
      'Cornish lives on in place names across Cornwall, in medieval mystery plays such as the Ordinalia, and in new music, poetry and road signs.',
    words: [
      { word: 'Dydh da', meaning: 'good day / hello', pronunciation: 'deeth DAH' },
      { word: 'Meur ras', meaning: 'thank you', pronunciation: 'mur RAHS' },
      { word: 'Kernow', meaning: 'Cornwall', pronunciation: 'KER-now' },
      { word: 'Yeghes da', meaning: 'good health / cheers', pronunciation: 'YEH-hez dah' },
    ],
  },
  {
    slug: 'guato',
    name: 'Guató',
    nativeName: '',
    status: 'Critically endangered',
    speakers: 5,
    country: 'Brazil',
    continent: 'south-america',
    region: 'Pantanal wetlands, Mato Grosso do Sul, Brazil',
    blurb:
      'Spoken by canoe people of the Pantanal. The Guató were once declared extinct as a people; only a few elders still speak the language.',
    history:
      'The Guató lived on the rivers and lagoons of the Pantanal. Disease and the loss of their land scattered them, and in the mid-twentieth century they were officially thought to have vanished. They were recognised again in the 1970s, but by then very few people still spoke the language.',
    culture:
      'Guató life centred on the canoe, fishing and the seasonal floods of the wetlands.',
    words: [],
  },
  {
    slug: 'mikmaq',
    name: "Mi'kmaq",
    nativeName: "Mi'kmawi'simk",
    status: 'Vulnerable',
    speakers: 8000,
    country: 'Canada',
    continent: 'north-america',
    region: 'Nova Scotia, New Brunswick, Newfoundland and Quebec, Canada',
    blurb:
      'An Algonquian language of Canada’s Atlantic coast, with immersion schools working to raise a new generation of speakers.',
    history:
      "Mi'kmaq is an Eastern Algonquian language. Residential schools punished children for speaking it, which broke the chain of transmission in many families. Communities such as Eskasoni now run immersion programmes from kindergarten.",
    culture:
      "Mi'kmaq territory, Mi'kma'ki, is named in the language. Hieroglyphic-style symbols were used for prayers and records, and stories of the culture hero Kluskap are still told.",
    words: [
      { word: "Me' tal-wleinjin?", meaning: 'How are you?', pronunciation: 'meh tal-wleh-in-jin' },
      { word: "Wela'lin", meaning: 'thank you', pronunciation: 'weh-LAH-lin' },
    ],
  },
]
