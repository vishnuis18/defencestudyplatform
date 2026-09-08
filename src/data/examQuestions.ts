export interface ExamQuestion {
  id: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  category: "Gallantry & Heroes" | "Missiles & Tech" | "Ranks & Commands" | "Wars & Operations" | "Geography & Map" | "Military Exercises & Current Affairs";
  targetExams: ("CDS" | "NDA" | "AFCAT" | "CAPF" | "Agniveer")[];
  difficulty: "Easy" | "Medium" | "Hard";
  examCitation?: string;
  relatedSlug?: string;
}

export const EXAM_QUESTIONS_DATA: ExamQuestion[] = [
  // --- GALLANTRY & HEROES ---
  {
    id: "q1",
    question: "Who was the first recipient of the Param Vir Chakra, India's highest wartime gallantry award?",
    options: [
      "Major Somnath Sharma",
      "Captain Vikram Batra",
      "Second Lieutenant Arun Khetarpal",
      "Major Shaitan Singh"
    ],
    correctOptionIndex: 0,
    explanation: "Major Somnath Sharma of 4 Kumaon was posthumously awarded India's first Param Vir Chakra for defending Srinagar Airfield against 700 tribal raiders in the Battle of Badgam on 3 November 1947.",
    category: "Gallantry & Heroes",
    targetExams: ["CDS", "NDA", "AFCAT", "CAPF", "Agniveer"],
    difficulty: "Easy",
    examCitation: "NDA I 2021, CDS II 2019",
    relatedSlug: "somnath-sharma"
  },
  {
    id: "q2",
    question: "Which of the following is India's highest peacetime gallantry award?",
    options: [
      "Param Vir Chakra",
      "Maha Vir Chakra",
      "Ashoka Chakra",
      "Kirti Chakra"
    ],
    correctOptionIndex: 2,
    explanation: "The Ashoka Chakra is India's highest peacetime military decoration awarded for valor, courageous action or self-sacrifice away from the battlefield. It is equivalent in status to the Param Vir Chakra.",
    category: "Gallantry & Heroes",
    targetExams: ["CDS", "NDA", "AFCAT", "CAPF", "Agniveer"],
    difficulty: "Easy",
    examCitation: "CDS I 2022"
  },
  {
    id: "q3",
    question: "Who is the only officer of the Indian Air Force to have been decorated with the Param Vir Chakra?",
    options: [
      "Air Marshal Arjan Singh",
      "Flying Officer Nirmal Jit Singh Sekhon",
      "Wing Commander Abhinandan Varthaman",
      "Squadron Leader Rakesh Sharma"
    ],
    correctOptionIndex: 1,
    explanation: "Flying Officer Nirmal Jit Singh Sekhon is the sole IAF recipient of the Param Vir Chakra. Flying a Folland Gnat, he defended Srinagar airfield against six PAF Sabres in December 1971, downing two enemy jets.",
    category: "Gallantry & Heroes",
    targetExams: ["CDS", "NDA", "AFCAT"],
    difficulty: "Easy",
    examCitation: "AFCAT II 2023, NDA II 2020",
    relatedSlug: "nirmal-jit-sekhon"
  },
  {
    id: "q4",
    question: "Point 4875 in the Kargil war theatre was renamed after which hero?",
    options: [
      "Capt Manoj Pandey",
      "Capt Vikram Batra",
      "Capt Anuj Nayyar",
      "Major Somnath Sharma"
    ],
    correctOptionIndex: 1,
    explanation: "Point 4875 in the Mushkoh Valley was captured by 13 JAK RIF and was officially christened 'Batra Top' in honor of Captain Vikram Batra, PVC, who attained martyrdom on its crest on 7 July 1999.",
    category: "Gallantry & Heroes",
    targetExams: ["CDS", "NDA", "AFCAT", "Agniveer"],
    difficulty: "Easy",
    examCitation: "CDS II 2021",
    relatedSlug: "vikram-batra"
  },
  {
    id: "q5",
    question: "Who designed the Param Vir Chakra medal?",
    options: [
      "Rabindranath Tagore",
      "Savitri Khanolkar (Eve Yvonne Maday de Maros)",
      "Nandalal Bose",
      "Pingali Venkayya"
    ],
    correctOptionIndex: 1,
    explanation: "Savitri Khanolkar, born Eve Yvonne Maday de Maros in Switzerland and married to Major General Vikram Khanolkar of the Indian Army, was requested by the Adjutant General to design the medal. She drew inspiration from Sage Dadhichi's sacrifice and Indra's Vajra.",
    category: "Gallantry & Heroes",
    targetExams: ["CDS", "NDA", "CAPF"],
    difficulty: "Medium",
    examCitation: "CDS I 2020, CAPF AC 2022"
  },
  {
    id: "q6",
    question: "Second Lieutenant Arun Khetarpal was awarded the Param Vir Chakra posthumously for his valor in which battle?",
    options: [
      "Battle of Longewala",
      "Battle of Basantar",
      "Battle of Asal Uttar",
      "Battle of Tololing"
    ],
    correctOptionIndex: 1,
    explanation: "2/Lt Arun Khetarpal of 17 Poona Horse displayed exceptional valor in the Battle of Basantar (Shakargarh Bulge) on 16 December 1971. Commanding his Centurion tank 'Famagusta', he destroyed multiple Pakistani Patton tanks before being fatally hit at age 21.",
    category: "Gallantry & Heroes",
    targetExams: ["CDS", "NDA", "AFCAT"],
    difficulty: "Medium",
    examCitation: "NDA II 2021",
    relatedSlug: "arun-khetarpal"
  },
  {
    id: "q7",
    question: "Which Indian Army soldier was posthumously awarded the Maha Vir Chakra for defending Nuranang against the Chinese for 72 hours in 1962?",
    options: [
      "Major Shaitan Singh",
      "Rifleman Jaswant Singh Rawat",
      "Subedar Joginder Singh",
      "Major Dhan Singh Thapa"
    ],
    correctOptionIndex: 1,
    explanation: "Rifleman Jaswant Singh Rawat of 4 Garhwal Rifles held off the PLA at Nuranang (near Sela Pass, Arunachal Pradesh) for 72 hours by running between three bunkers to fire different weapons. The memorial 'Jaswant Garh' stands in his honor.",
    category: "Gallantry & Heroes",
    targetExams: ["CDS", "NDA", "AFCAT"],
    difficulty: "Medium",
    examCitation: "CDS I 2023",
    relatedSlug: "jaswant-singh-rawat"
  },

  // --- MISSILES & TECH ---
  {
    id: "q8",
    question: "Under which code name did India conduct the maiden flight test of the indigenous Agni-V missile with Multiple Independently Targetable Re-entry Vehicle (MIRV) technology in March 2024?",
    options: [
      "Mission Shakti",
      "Mission Divyastra",
      "Mission Sudharshan",
      "Mission Prachand"
    ],
    correctOptionIndex: 1,
    explanation: "On 11 March 2024, Prime Minister Narendra Modi announced the successful flight test of Agni-V with MIRV technology under 'Mission Divyastra', executed by DRDO from Dr APJ Abdul Kalam Island.",
    category: "Missiles & Tech",
    targetExams: ["CDS", "NDA", "AFCAT", "CAPF"],
    difficulty: "Medium",
    examCitation: "Current Affairs CDS II 2024"
  },
  {
    id: "q9",
    question: "What is the operational speed of the BrahMos supersonic cruise missile?",
    options: [
      "Subsonic (Mach 0.8)",
      "Transonic (Mach 1.2)",
      "Supersonic (Mach 2.8 to 3.0)",
      "Hypersonic (Mach 7.0)"
    ],
    correctOptionIndex: 2,
    explanation: "BrahMos is the world's fastest operational supersonic cruise missile, cruising at Mach 2.8 to 3.0 (nearly 3 times the speed of sound) using a solid rocket booster and liquid ramjet engine.",
    category: "Missiles & Tech",
    targetExams: ["CDS", "NDA", "AFCAT", "Agniveer"],
    difficulty: "Easy",
    examCitation: "NDA I 2023"
  },
  {
    id: "q10",
    question: "Which of the following was NOT among the five missiles developed under Dr. A.P.J. Abdul Kalam's Integrated Guided Missile Development Programme (IGMDP) launched in 1983?",
    options: [
      "Prithvi",
      "Akash",
      "BrahMos",
      "Trishul"
    ],
    correctOptionIndex: 2,
    explanation: "The five missiles developed under the IGMDP (1983) were Prithvi (surface-to-surface), Agni (re-entry technology demonstrator), Trishul (short-range SAM), Nag (anti-tank), and Akash (medium-range SAM) — remembered by the acronym 'PATNA'. BrahMos was a separate 1998 Indo-Russian joint venture.",
    category: "Missiles & Tech",
    targetExams: ["CDS", "NDA", "CAPF"],
    difficulty: "Medium",
    examCitation: "CDS II 2022, CAPF AC 2020"
  },
  {
    id: "q11",
    question: "India's first indigenously designed and built aircraft carrier is:",
    options: [
      "INS Vikramaditya",
      "INS Vikrant (IAC-1)",
      "INS Viraat",
      "INS Vishal"
    ],
    correctOptionIndex: 1,
    explanation: "INS Vikrant (IAC-1) was constructed by Cochin Shipyard Limited (CSL) in Kochi and commissioned into the Indian Navy on 2 September 2022 by Prime Minister Narendra Modi. INS Vikramaditya was acquired from Russia.",
    category: "Missiles & Tech",
    targetExams: ["CDS", "NDA", "AFCAT", "CAPF", "Agniveer"],
    difficulty: "Easy",
    examCitation: "CDS I 2023, NDA II 2022"
  },
  {
    id: "q12",
    question: "Which submarine completed India's nuclear triad by conducting its maiden deterrence patrol in 2018?",
    options: [
      "INS Kalvari",
      "INS Chakra",
      "INS Arihant",
      "INS Khanderi"
    ],
    correctOptionIndex: 2,
    explanation: "INS Arihant (SSBN-80) completed India's nuclear triad in November 2018. It is armed with K-15 Sagarika and K-4 submarine-launched ballistic missiles (SLBMs), ensuring a credible second-strike capability.",
    category: "Missiles & Tech",
    targetExams: ["CDS", "NDA", "CAPF"],
    difficulty: "Medium",
    examCitation: "CAPF AC 2019, CDS I 2021"
  },
  {
    id: "q13",
    question: "What is the name of India's indigenous Beyond Visual Range Air-to-Air Missile (BVRAAM)?",
    options: [
      "Akash",
      "Astra",
      "Helina",
      "Pralay"
    ],
    correctOptionIndex: 1,
    explanation: "Astra is an all-weather beyond-visual-range air-to-air missile developed by DRDO and manufactured by BDL. It can engage supersonic targets at ranges beyond 110 km (Astra Mk-1).",
    category: "Missiles & Tech",
    targetExams: ["CDS", "NDA", "AFCAT"],
    difficulty: "Easy",
    examCitation: "AFCAT I 2023"
  },
  {
    id: "q14",
    question: "Which attack helicopter holds the distinction of being the only combat helicopter in the world capable of operating at 5,000 meters altitude (e.g. Siachen Glacier)?",
    options: [
      "AH-64E Apache",
      "HAL LCH Prachand",
      "Mi-35 Hind",
      "HAL Rudra"
    ],
    correctOptionIndex: 1,
    explanation: "HAL Light Combat Helicopter (LCH) 'Prachand' is the world's only attack helicopter designed to take off and land at altitudes of 5,000 meters carrying weapon payloads, specifically engineered for high-altitude mountain combat.",
    category: "Missiles & Tech",
    targetExams: ["CDS", "NDA", "AFCAT"],
    difficulty: "Medium",
    examCitation: "CDS I 2024"
  },

  // --- RANKS & COMMANDS ---
  {
    id: "q15",
    question: "What is the equivalent rank in the Indian Navy for an Indian Army Colonel?",
    options: [
      "Commander",
      "Captain",
      "Commodore",
      "Lieutenant Commander"
    ],
    correctOptionIndex: 1,
    explanation: "The equivalent rank of an Army Colonel is Captain in the Indian Navy and Group Captain in the Indian Air Force.",
    category: "Ranks & Commands",
    targetExams: ["CDS", "NDA", "AFCAT", "Agniveer"],
    difficulty: "Medium",
    examCitation: "NDA I 2022, AFCAT I 2021"
  },
  {
    id: "q16",
    question: "Where is the Headquarters of the South Western Command of the Indian Army located?",
    options: [
      "Chandimandir",
      "Jaipur",
      "Udhampur",
      "Pune"
    ],
    correctOptionIndex: 1,
    explanation: "The South Western Command ('Sapta Shakti' Command) was raised in 2005 and is headquartered in Jaipur, Rajasthan.",
    category: "Ranks & Commands",
    targetExams: ["CDS", "NDA", "AFCAT", "CAPF"],
    difficulty: "Medium",
    examCitation: "CDS II 2020"
  },
  {
    id: "q17",
    question: "Where is the headquarters of India's only operational Tri-Service theater command located?",
    options: [
      "Karwar",
      "Port Blair",
      "Kochi",
      "Visakhapatnam"
    ],
    correctOptionIndex: 1,
    explanation: "The Andaman and Nicobar Command (ANC), headquartered at Port Blair, was established in 2001 and remains India's only fully unified tri-service geographical operational command.",
    category: "Ranks & Commands",
    targetExams: ["CDS", "NDA", "CAPF"],
    difficulty: "Easy",
    examCitation: "NDA II 2023, CDS I 2020"
  },
  {
    id: "q18",
    question: "What is the motto of the Indian Air Force and from which ancient text is it derived?",
    options: [
      "Nabhaḥ Sprśaṁ Dīptam (Bhagavad Gita)",
      "Sham No Varunah (Rigveda)",
      "Seva Paramo Dharma (Mahabharata)",
      "Veer Bhogya Vasundhara (Upanishads)"
    ],
    correctOptionIndex: 0,
    explanation: "The motto of the IAF is 'Nabhaḥ Sprśaṁ Dīptam' (Touch the Sky with Glory), taken from Chapter 11, Verse 24 of the Bhagavad Gita during Lord Krishna's discourse to Arjuna showing his Vishwaroopam.",
    category: "Ranks & Commands",
    targetExams: ["CDS", "NDA", "AFCAT"],
    difficulty: "Easy",
    examCitation: "AFCAT II 2022"
  },
  {
    id: "q19",
    question: "Which of the following is the highest rank ever held by an officer in the Indian Air Force?",
    options: [
      "Air Chief Marshal",
      "Air Marshal",
      "Marshal of the Indian Air Force",
      "General of the Air Force"
    ],
    correctOptionIndex: 2,
    explanation: "Marshal of the Indian Air Force is a five-star rank. Arjan Singh is the only officer to have been promoted to this rank in January 2002 in recognition of his leadership during the 1965 war.",
    category: "Ranks & Commands",
    targetExams: ["CDS", "NDA", "AFCAT"],
    difficulty: "Easy",
    examCitation: "CDS I 2021"
  },

  // --- WARS & OPERATIONS ---
  {
    id: "q20",
    question: "Under which operation did the Indian Army secure the Siachen Glacier on 13 April 1984?",
    options: [
      "Operation Vijay",
      "Operation Meghdoot",
      "Operation Rajiv",
      "Operation Pawan"
    ],
    correctOptionIndex: 1,
    explanation: "Operation Meghdoot was launched on 13 April 1984 under Lt Gen P.N. Hoon, air-dropping troops onto the Saltoro Ridge to establish control over Siachen Glacier.",
    category: "Wars & Operations",
    targetExams: ["CDS", "NDA", "AFCAT", "CAPF"],
    difficulty: "Easy",
    examCitation: "CDS II 2023, NDA I 2020"
  },
  {
    id: "q21",
    question: "Which operation was launched by the Indian Navy during the 1971 war to attack Karachi harbor using missile boats?",
    options: [
      "Operation Python",
      "Operation Trident",
      "Operation Talwar",
      "Operation Cactus"
    ],
    correctOptionIndex: 1,
    explanation: "Operation Trident was launched on the night of 4-5 December 1971 by Vidyut-class missile boats (INS Nipat, Nirghat, Veer), sinking PNS Khaibar and PNS Muhafiz and setting Karachi oil depots ablaze. 4 December is celebrated as Navy Day.",
    category: "Wars & Operations",
    targetExams: ["CDS", "NDA", "AFCAT"],
    difficulty: "Easy",
    examCitation: "AFCAT I 2022, CDS I 2020"
  },
  {
    id: "q22",
    question: "The tank battle of Asal Uttar during the 1965 Indo-Pak War is associated with which famous moniker?",
    options: [
      "Tiger Hill",
      "Patton Nagar",
      "Shakargarh Bulge",
      "Cactus Ridge"
    ],
    correctOptionIndex: 1,
    explanation: "The battlefield in Khemkaran, Punjab became famous as 'Patton Nagar' because nearly 100 American-made Pakistani M47 and M48 Patton tanks were destroyed or captured by Indian forces, including 7 destroyed by CQMH Abdul Hamid (PVC).",
    category: "Wars & Operations",
    targetExams: ["CDS", "NDA", "CAPF"],
    difficulty: "Medium",
    examCitation: "CDS I 2022"
  },
  {
    id: "q23",
    question: "In which year did the Indian Armed Forces execute Operation Cactus to rescue the Maldivian government from a mercenary coup?",
    options: [
      "1984",
      "1987",
      "1988",
      "1999"
    ],
    correctOptionIndex: 2,
    explanation: "Operation Cactus was launched on 3 November 1988 by the 50th Independent Parachute Brigade and the IAF within nine hours of request by President Maumoon Abdul Gayoom of Maldives, swiftly capturing PLOTE mercenaries.",
    category: "Wars & Operations",
    targetExams: ["CDS", "NDA", "CAPF"],
    difficulty: "Medium",
    examCitation: "CAPF AC 2021"
  },
  {
    id: "q24",
    question: "What was the code name of the Indian Air Force's precision air strikes on terrorist training camps in Balakot in February 2019?",
    options: [
      "Operation Safed Sagar",
      "Operation Bandar",
      "Operation Khatma",
      "Operation Black Tornado"
    ],
    correctOptionIndex: 1,
    explanation: "The IAF's pre-dawn air strike on the Jaish-e-Mohammed terrorist facility in Balakot, Pakistan on 26 February 2019 using Mirage 2000 aircraft was code-named 'Operation Bandar'.",
    category: "Wars & Operations",
    targetExams: ["CDS", "NDA", "AFCAT", "CAPF"],
    difficulty: "Easy",
    examCitation: "NDA II 2020, AFCAT II 2021"
  },

  // --- GEOGRAPHY & MAP ---
  {
    id: "q25",
    question: "Which strategic pass connects Srinagar to Leh via Kargil along National Highway 1D (NH 1D)?",
    options: [
      "Khardung La",
      "Zojila Pass",
      "Nathu La",
      "Rohtang Pass"
    ],
    correctOptionIndex: 1,
    explanation: "Zojila Pass (elevation 11,575 ft) is the crucial Himalayan mountain pass connecting the Kashmir Valley with Dras and Ladakh along NH 1D. In 1948, Gen K.S. Thimayya famously drove Stuart light tanks across Zojila to recapture it.",
    category: "Geography & Map",
    targetExams: ["CDS", "NDA", "CAPF", "Agniveer"],
    difficulty: "Easy",
    examCitation: "CDS I 2021, NDA I 2022"
  },
  {
    id: "q26",
    question: "Project Seabird is associated with which premier naval base of the Indian Navy?",
    options: [
      "INS Shivaji (Lonavala)",
      "INS Kadamba (Karwar, Karnataka)",
      "INS Dega (Visakhapatnam)",
      "INS Hansa (Goa)"
    ],
    correctOptionIndex: 1,
    explanation: "Project Seabird is the massive modern naval infrastructure program developed at INS Kadamba in Karwar, Karnataka. Located south of Goa, it is the largest naval base east of the Suez Canal.",
    category: "Geography & Map",
    targetExams: ["CDS", "NDA", "CAPF"],
    difficulty: "Medium",
    examCitation: "CDS II 2022"
  },
  {
    id: "q27",
    question: "Dr. A.P.J. Abdul Kalam Island (Wheeler Island), used as India's primary missile testing range, is situated off the coast of which state?",
    options: [
      "Andhra Pradesh",
      "Odisha",
      "Tamil Nadu",
      "West Bengal"
    ],
    correctOptionIndex: 1,
    explanation: "Dr APJ Abdul Kalam Island (formerly Wheeler Island) is located off the coast of Odisha in the Bay of Bengal, approximately 10 km from Chandipur. Most Indian ballistic and cruise missiles are tested here.",
    category: "Geography & Map",
    targetExams: ["CDS", "NDA", "AFCAT", "CAPF"],
    difficulty: "Easy",
    examCitation: "NDA II 2021"
  },

  // --- MILITARY EXERCISES & CURRENT AFFAIRS ---
  {
    id: "q28",
    question: "Which of the following is a bilateral maritime exercise conducted between the navies of India and the United States (later joined by Japan and Australia as Quad)?",
    options: [
      "Varuna",
      "Malabar",
      "Indra",
      "Simmbex"
    ],
    correctOptionIndex: 1,
    explanation: "Exercise Malabar began in 1992 as a bilateral naval drill between India and the US. It subsequently expanded to include Japan and Australia, forming the Quad quadrilateral maritime exercise.",
    category: "Military Exercises & Current Affairs",
    targetExams: ["CDS", "NDA", "AFCAT", "CAPF"],
    difficulty: "Easy",
    examCitation: "CDS I 2024, NDA I 2023"
  },
  {
    id: "q29",
    question: "Exercise 'Yudh Abhyas' is a joint military combat training exercise between the armies of India and:",
    options: [
      "United Kingdom",
      "France",
      "United States",
      "Russia"
    ],
    correctOptionIndex: 2,
    explanation: "Exercise Yudh Abhyas is the flagship bilateral annual combat exercise conducted between the Indian Army and the United States Army.",
    category: "Military Exercises & Current Affairs",
    targetExams: ["CDS", "NDA", "AFCAT"],
    difficulty: "Easy",
    examCitation: "AFCAT I 2023"
  },
  {
    id: "q30",
    question: "What is the name of the annual joint military exercise conducted between India and France?",
    options: [
      "Shakti (Army) / Varuna (Navy) / Garuda (Air Force)",
      "Surya Kiran",
      "Mitra Shakti",
      "Sampriti"
    ],
    correctOptionIndex: 0,
    explanation: "India and France conduct Exercise Shakti (Army), Exercise Varuna (Navy), and Exercise Garuda (Air Force). Surya Kiran is with Nepal, Mitra Shakti is with Sri Lanka, and Sampriti is with Bangladesh.",
    category: "Military Exercises & Current Affairs",
    targetExams: ["CDS", "NDA", "AFCAT", "CAPF"],
    difficulty: "Medium",
    examCitation: "CDS II 2023"
  }
];
