export interface ArmedForceCommand {
  name: string;
  hq: string;
  state: string;
  role: string;
  established?: string;
  commanderTitle: string;
}

export interface EquivalentRank {
  army: string;
  navy: string;
  airForce: string;
  category: "Commissioned Officers" | "Junior Commissioned Officers (JCO)" | "Other Ranks / Non-Commissioned";
  insigniaDescription: string;
  levelOrder: number; // 1 to 10 for sorting
}

export interface RegimentInfo {
  name: string;
  arm: "Infantry" | "Armoured Corps" | "Artillery" | "Special Forces" | "Engineers" | "Combat Support";
  motto: string;
  warCry: string;
  regimentalCentre: string;
  established: string;
  notableWars: string[];
  keyFact: string;
}

export interface ArmedForceBranch {
  id: string;
  name: string;
  hindiName: string;
  motto: string;
  mottoTranslation: string;
  mottoOrigin: string;
  supremeCommander: string;
  currentChiefTitle: string;
  establishedDate: string;
  headquarters: string;
  colorTheme: string;
  historySummary: string;
  commands: ArmedForceCommand[];
  trainingAcademies: {
    name: string;
    location: string;
    established: string;
    role: string;
  }[];
  specialForce: {
    name: string;
    raised: string;
    motto: string;
    insignia: string;
    operationalProfile: string;
  };
  examHighlights: string[];
}

export const EQUIVALENT_RANKS: EquivalentRank[] = [
  // 5-Star (Honorary / War time)
  {
    army: "Field Marshal (e.g. Sam Manekshaw, K.M. Cariappa)",
    navy: "Admiral of the Fleet (Never awarded yet)",
    airForce: "Marshal of the Indian Air Force (Arjan Singh)",
    category: "Commissioned Officers",
    insigniaDescription: "National emblem over crossed baton and saber in a lotus blossom wreath",
    levelOrder: 10
  },
  // 4-Star (Chiefs & CDS)
  {
    army: "General (Chief of Army Staff / CDS)",
    navy: "Admiral (Chief of Naval Staff / CDS)",
    airForce: "Air Chief Marshal (Chief of Air Staff / CDS)",
    category: "Commissioned Officers",
    insigniaDescription: "National emblem over crossed sword and baton, with a four-pointed star",
    levelOrder: 9
  },
  // 3-Star (Army Commander / Vice Chief)
  {
    army: "Lieutenant General",
    navy: "Vice Admiral",
    airForce: "Air Marshal",
    category: "Commissioned Officers",
    insigniaDescription: "National emblem over crossed sword and baton",
    levelOrder: 8
  },
  // 2-Star (Divisional Commander)
  {
    army: "Major General",
    navy: "Rear Admiral",
    airForce: "Air Vice Marshal",
    category: "Commissioned Officers",
    insigniaDescription: "Five-pointed star over crossed sword and baton",
    levelOrder: 7
  },
  // 1-Star (Brigade Commander)
  {
    army: "Brigadier",
    navy: "Commodore",
    airForce: "Air Commodore",
    category: "Commissioned Officers",
    insigniaDescription: "National emblem over three five-pointed stars in triangular formation",
    levelOrder: 6
  },
  // Senior Field Officers
  {
    army: "Colonel",
    navy: "Captain",
    airForce: "Group Captain",
    category: "Commissioned Officers",
    insigniaDescription: "National emblem over two five-pointed stars",
    levelOrder: 5
  },
  {
    army: "Lieutenant Colonel",
    navy: "Commander",
    airForce: "Wing Commander",
    category: "Commissioned Officers",
    insigniaDescription: "National emblem over one five-pointed star",
    levelOrder: 4
  },
  {
    army: "Major",
    navy: "Lieutenant Commander",
    airForce: "Squadron Leader",
    category: "Commissioned Officers",
    insigniaDescription: "National emblem (Lion Capital of Ashoka)",
    levelOrder: 3
  },
  // Junior Officers
  {
    army: "Captain",
    navy: "Lieutenant",
    airForce: "Flight Lieutenant",
    category: "Commissioned Officers",
    insigniaDescription: "Three five-pointed stars",
    levelOrder: 2
  },
  {
    army: "Lieutenant",
    navy: "Sub Lieutenant",
    airForce: "Flying Officer",
    category: "Commissioned Officers",
    insigniaDescription: "Two five-pointed stars",
    levelOrder: 1
  },
  // JCO Ranks
  {
    army: "Subedar Major",
    navy: "Master Chief Petty Officer 1st Class",
    airForce: "Master Warrant Officer",
    category: "Junior Commissioned Officers (JCO)",
    insigniaDescription: "Gold national emblem with red-gold-red stripe ribbon bar",
    levelOrder: 0.3
  },
  {
    army: "Subedar",
    navy: "Master Chief Petty Officer 2nd Class",
    airForce: "Warrant Officer",
    category: "Junior Commissioned Officers (JCO)",
    insigniaDescription: "Two gold stars with red-gold-red ribbon bar",
    levelOrder: 0.2
  },
  {
    army: "Naib Subedar",
    navy: "Chief Petty Officer",
    airForce: "Junior Warrant Officer",
    category: "Junior Commissioned Officers (JCO)",
    insigniaDescription: "One gold star with red-gold-red ribbon bar",
    levelOrder: 0.1
  }
];

export const ARMED_FORCES_BRANCHES: ArmedForceBranch[] = [
  {
    id: "army",
    name: "Indian Army",
    hindiName: "भारतीय थलसेना",
    motto: "Seva Paramo Dharma",
    mottoTranslation: "Service Before Self",
    mottoOrigin: "Bhagavad Gita / Ancient Indian martial ethic",
    supremeCommander: "President of India",
    currentChiefTitle: "Chief of the Army Staff (COAS)",
    establishedDate: "1 April 1895 (Modern Indian Army: 15 Jan 1949 under Gen Cariappa)",
    headquarters: "Integrated Defence Headquarters, South Block, New Delhi",
    colorTheme: "from-emerald-950 via-stone-900 to-amber-950",
    historySummary: "The Indian Army is the land-based branch and largest component of the Indian Armed Forces. With a battle-tested heritage spanning World War I & II, the 1947-48 Kashmir War, 1962 Sino-Indian War, 1965 and 1971 Indo-Pak Wars, and the 1999 Kargil conflict, it is celebrated as one of the world's most disciplined and formidable high-altitude mountain combat forces.",
    commands: [
      {
        name: "Northern Command",
        hq: "Udhampur",
        state: "Jammu & Kashmir",
        role: "Guards borders along LoC (Pakistan) and LAC (China in Ladakh); handles Siachen Glacier, Kargil, and counter-insurgency.",
        commanderTitle: "General Officer Commanding-in-Chief (GOC-in-C)"
      },
      {
        name: "Western Command",
        hq: "Chandimandir",
        state: "Haryana / Chandigarh",
        role: "Defends the fertile plains of Punjab and Jammu border; historically commanded during 1965 and 1971 wars.",
        commanderTitle: "GOC-in-C Western Command"
      },
      {
        name: "Eastern Command",
        hq: "Fort William, Kolkata",
        state: "West Bengal",
        role: "Guards the LAC with China in Sikkim and Arunachal Pradesh, and borders with Bangladesh and Myanmar.",
        commanderTitle: "GOC-in-C Eastern Command"
      },
      {
        name: "Southern Command",
        hq: "Pune",
        state: "Maharashtra",
        role: "Covers Rajasthan desert (Longewala sector), Gujarat, and Peninsular India; oldest command of the Army.",
        commanderTitle: "GOC-in-C Southern Command"
      },
      {
        name: "Central Command",
        hq: "Lucknow",
        state: "Uttar Pradesh",
        role: "Maintains middle LAC sector along Uttarakhand and Himachal Pradesh; manages logistics and reserve strike corps.",
        commanderTitle: "GOC-in-C Central Command"
      },
      {
        name: "South Western Command ('Sapta Shakti')",
        hq: "Jaipur",
        state: "Rajasthan",
        role: "Raised in 2005 to guard the strategic desert-plains corridor between Southern and Western commands.",
        commanderTitle: "GOC-in-C South Western Command"
      },
      {
        name: "Army Training Command (ARTRAC)",
        hq: "Shimla",
        state: "Himachal Pradesh",
        role: "Formulates operational doctrines, military strategy, institutional training, and jointness concepts.",
        commanderTitle: "GOC-in-C ARTRAC"
      }
    ],
    trainingAcademies: [
      {
        name: "National Defence Academy (NDA)",
        location: "Khadakwasla, Pune, Maharashtra",
        established: "1954 (First tri-service military academy in the world)",
        role: "Joint training for Army, Navy, and Air Force cadets leading to a Bachelor's degree."
      },
      {
        name: "Indian Military Academy (IMA)",
        location: "Dehradun, Uttarakhand",
        established: "1932 (Inaugurated by Field Marshal Philip Chetwode)",
        role: "Premier commissioning academy for permanent commission officers in the Indian Army."
      },
      {
        name: "Officers Training Academy (OTA)",
        location: "Chennai, Tamil Nadu",
        established: "1963",
        role: "Trains gentlemen and lady cadets for Short Service Commission (SSC)."
      }
    ],
    specialForce: {
      name: "Para (Special Forces) — 'The Red Devils'",
      raised: "1966 (originally Meghdoot Force in 1965)",
      motto: "Men Apart, Every Man an Emperor",
      insignia: "Balidan Badge (Dagger pointing downwards flanked by upward spreading wings)",
      operationalProfile: "Airborne assault, counter-terrorism, deep reconnaissance, surgical strikes, hostage rescue, and unconventional warfare."
    },
    examHighlights: [
      "Army Day is celebrated every year on January 15, commemorating Gen K.M. Cariappa taking over as the first Indian Commander-in-Chief in 1949.",
      "Field Marshal Sam Manekshaw and Field Marshal K.M. Cariappa are the only two officers to have held the 5-star rank.",
      "The Indian Army operates the highest battlefield on Earth at Siachen Glacier (up to 22,000 ft).",
      "Tri-Service Command: Andaman and Nicobar Command (ANC) at Port Blair is India's only operational unified theater command."
    ]
  },
  {
    id: "navy",
    name: "Indian Navy",
    hindiName: "भारतीय नौसेना",
    motto: "Sham No Varunah",
    mottoTranslation: "May the Lord of Water (Varuna) be auspicious unto us",
    mottoOrigin: "Taittiriya Upanishad (Rigveda)",
    supremeCommander: "President of India",
    currentChiefTitle: "Chief of the Naval Staff (CNS)",
    establishedDate: "26 January 1950 (Royal Indian Navy roots date to 1612)",
    headquarters: "Integrated Headquarters of Ministry of Defence (Navy), New Delhi",
    colorTheme: "from-blue-950 via-slate-900 to-cyan-950",
    historySummary: "The Indian Navy is the maritime branch of the Armed Forces, tasked with securing the Indian Ocean Region (IOR), sea lanes of communication (SLOC), and projecting blue-water power across the Malacca Strait to the Persian Gulf. Celebrated for decisive victories such as Operation Trident (1971 sinking of PNS Khaibar and attack on Karachi port), it operates aircraft carriers, nuclear ballistic submarines (SSBNs), guided-missile destroyers, and stealth frigates.",
    commands: [
      {
        name: "Western Naval Command",
        hq: "Mumbai",
        state: "Maharashtra",
        role: "Sword Arm of the Navy; controls Western Fleet, INS Vikramaditya base, and Arabian Sea security.",
        commanderTitle: "Flag Officer Commanding-in-Chief (FOC-in-C) Western Command"
      },
      {
        name: "Eastern Naval Command",
        hq: "Visakhapatnam",
        state: "Andhra Pradesh",
        role: "Guards the Bay of Bengal, SLOCs toward Malacca Strait; headquarters for nuclear submarine fleet and Eastern Fleet.",
        commanderTitle: "FOC-in-C Eastern Command"
      },
      {
        name: "Southern Naval Command",
        hq: "Kochi",
        state: "Kerala",
        role: "Primary training command for officers and sailors across all technical and seamanship schools.",
        commanderTitle: "FOC-in-C Southern Command"
      }
    ],
    trainingAcademies: [
      {
        name: "Indian Naval Academy (INA)",
        location: "Ezhimala, Kannur, Kerala",
        established: "2009 (Asia's largest naval academy campus)",
        role: "Premier commissioning academy for officers of the Indian Navy and Indian Coast Guard."
      }
    ],
    specialForce: {
      name: "MARCOS (Marine Commandos) — 'The Marcos' / 'Dadiwala Fauj'",
      raised: "1987 (originally Indian Marine Special Force)",
      motto: "The Few, The Fearless",
      insignia: "Dagger entwined with two fish wings over an anchor",
      operationalProfile: "Amphibious reconnaissance, combat diving, counter-piracy in Gulf of Aden, maritime counter-terrorism, and hostage rescue."
    },
    examHighlights: [
      "Navy Day is celebrated on December 4 to commemorate Operation Trident (the 1971 missile boat attack on Karachi harbor).",
      "INS Vikrant (IAC-1) commissioned in September 2022 is India's first indigenously designed and constructed aircraft carrier (built by Cochin Shipyard Limited).",
      "INS Arihant completed India's nuclear triad, making India one of only six nations capable of launching nuclear strikes from land, air, and sea.",
      "New Naval Ensign (Nishan) unveiled in 2022 drops the colonial St. George's cross, adopting the blue octagonal shield inspired by Chhatrapati Shivaji Maharaj's naval seal."
    ]
  },
  {
    id: "air-force",
    name: "Indian Air Force",
    hindiName: "भारतीय वायु सेना",
    motto: "Nabhaḥ Sprśaṁ Dīptam",
    mottoTranslation: "Touch the Sky with Glory",
    mottoOrigin: "Bhagavad Gita (Chapter 11, Verse 24 - Lord Krishna's Vishwaroopam)",
    supremeCommander: "President of India",
    currentChiefTitle: "Chief of the Air Staff (CAS)",
    establishedDate: "8 October 1932 (Royal Indian Air Force; 'Royal' dropped in 1950)",
    headquarters: "Air Headquarters (Vayu Bhavan), New Delhi",
    colorTheme: "from-sky-950 via-slate-900 to-indigo-950",
    historySummary: "The Indian Air Force (IAF) is the fourth largest air force in the world. It provides aerial air defense, strategic deterrence, deep precision strike capability, and critical humanitarian airlift support. Renowned for surgical strikes in Balakot (Operation Bandar), high-altitude operations in Kargil (Operation Safed Sagar), and aerial warfare in 1971, it fields state-of-the-art multirole platforms including Dassault Rafale, Su-30MKI, indigenous Tejas, and S-400 Sudharshan air defense systems.",
    commands: [
      {
        name: "Western Air Command (WAC)",
        hq: "Subroto Park, New Delhi",
        state: "Delhi NCR",
        role: "Largest and most critical operational command; defends airspace from Ladakh (Siachen) to Rajasthan borders.",
        commanderTitle: "Air Officer Commanding-in-Chief (AOC-in-C)"
      },
      {
        name: "Eastern Air Command (EAC)",
        hq: "Shillong",
        state: "Meghalaya",
        role: "Defends northeastern airspace, McMahon line (Arunachal Pradesh), and borders with Bangladesh.",
        commanderTitle: "AOC-in-C Eastern Air Command"
      },
      {
        name: "Central Air Command (CAC)",
        hq: "Bamrauli, Prayagraj",
        state: "Uttar Pradesh",
        role: "Controls strategic strike squadrons, Bareilly, and central Himalayan airspace.",
        commanderTitle: "AOC-in-C Central Air Command"
      },
      {
        name: "South Western Air Command (SWAC)",
        hq: "Gandhinagar",
        state: "Gujarat",
        role: "Guards skies over Gujarat and Rajasthan; controls Jamnagar, Bhuj, and Uttarlai airfields.",
        commanderTitle: "AOC-in-C SWAC"
      },
      {
        name: "Southern Air Command (SAC)",
        hq: "Thiruvananthapuram",
        state: "Kerala",
        role: "Controls airspace over southern peninsula and maritime air defense of Indian Ocean.",
        commanderTitle: "AOC-in-C Southern Air Command"
      },
      {
        name: "Training Command",
        hq: "Bengaluru",
        state: "Karnataka",
        role: "Supervises all flying, technical, and ground training institutions of the Air Force.",
        commanderTitle: "AOC-in-C Training Command"
      },
      {
        name: "Maintenance Command",
        hq: "Nagpur",
        state: "Maharashtra",
        role: "Responsible for overhaul, repair, supply chain, and life-extension of all aircraft and missiles.",
        commanderTitle: "AOC-in-C Maintenance Command"
      }
    ],
    trainingAcademies: [
      {
        name: "Air Force Academy (AFA)",
        location: "Dundigal, Hyderabad, Telangana",
        established: "1971",
        role: "Premier training institution where flight cadets earn their wings and President's Commission."
      },
      {
        name: "Air Force Technical College (AFTC)",
        location: "Jalahalli, Bengaluru, Karnataka",
        established: "1949",
        role: "Trains Aeronautical Engineering officers in avionics and mechanical systems."
      }
    ],
    specialForce: {
      name: "Garud Commando Force",
      raised: "2004 (Following terrorist attacks on air bases)",
      motto: "Prahar Se Raksha (Defence Through Strike)",
      insignia: "Garuda eagle with wings spread, holding radar dish and lightning bolts",
      operationalProfile: "Airfield defense, Combat Search and Rescue (CSAR), laser target designation for air strikes, airborne interdiction."
    },
    examHighlights: [
      "Air Force Day is celebrated every year on 8 October.",
      "Marshal of the Indian Air Force Arjan Singh is the only officer of the IAF to be promoted to five-star rank (in 2002).",
      "Flying Officer Nirmal Jit Singh Sekhon is the sole IAF recipient of the Param Vir Chakra.",
      "First supersonic fighter aircraft inducted into the IAF was the MiG-21 in 1963."
    ]
  },
  {
    id: "coast-guard",
    name: "Indian Coast Guard",
    hindiName: "भारतीय तटरक्षक",
    motto: "Vayam Rakshamah",
    mottoTranslation: "We Protect",
    mottoOrigin: "Sanskrit affirmation of coastal guardianship",
    supremeCommander: "President of India",
    currentChiefTitle: "Director General Indian Coast Guard (DGICG)",
    establishedDate: "1 February 1977 (Coast Guard Act passed on 18 August 1978)",
    headquarters: "Coast Guard Headquarters, New Delhi (Under Ministry of Defence)",
    colorTheme: "from-blue-900 via-stone-900 to-teal-950",
    historySummary: "The Indian Coast Guard (ICG) is an armed force of the Union protecting India's maritime zones, Exclusive Economic Zone (EEZ) spanning 2.01 million sq km, and 7,516 km of coastline. It conducts search and rescue (SAR), marine anti-pollution operations, anti-smuggling, and enforces maritime law in close coordination with the Navy.",
    commands: [
      {
        name: "Regional Headquarters (West)",
        hq: "Mumbai",
        state: "Maharashtra",
        role: "Covers Gujarat (south), Maharashtra, Goa coastlines and Bombay High offshore oil platforms.",
        commanderTitle: "Inspector General"
      },
      {
        name: "Regional Headquarters (East)",
        hq: "Chennai",
        state: "Tamil Nadu",
        role: "Covers Tamil Nadu, Andhra Pradesh, and Palk Bay maritime security.",
        commanderTitle: "Inspector General"
      },
      {
        name: "Regional Headquarters (North East)",
        hq: "Kolkata",
        state: "West Bengal",
        role: "Covers West Bengal and Odisha coasts, Sundarbans delta, and northern Bay of Bengal.",
        commanderTitle: "Inspector General"
      },
      {
        name: "Regional Headquarters (Andaman & Nicobar)",
        hq: "Port Blair",
        state: "Andaman & Nicobar Islands",
        role: "Secures the island territories, EEZ, and vital international shipping choke points near Malacca.",
        commanderTitle: "Inspector General"
      },
      {
        name: "Regional Headquarters (North West)",
        hq: "Gandhinagar",
        state: "Gujarat",
        role: "Raised in 2009 to protect the sensitive Sir Creek and Gujarat maritime frontier bordering Pakistan.",
        commanderTitle: "Inspector General"
      }
    ],
    trainingAcademies: [
      {
        name: "Indian Coast Guard Academy (ICGA)",
        location: "Mangaluru, Karnataka",
        established: "Under commissioning / training hosted at INA Ezhimala",
        role: "Dedicated academy for specialized maritime law enforcement and search-and-rescue."
      }
    ],
    specialForce: {
      name: "Special Operations Section (Boarding Teams)",
      raised: "1980s",
      motto: "Vayam Rakshamah",
      insignia: "Coast Guard crest with crossed anchors",
      operationalProfile: "High-speed vessel boarding, anti-narcotics interdiction at sea, counter-smuggling, and marine counter-hijack."
    },
    examHighlights: [
      "Coast Guard Day is celebrated every year on February 1.",
      "The Rustamji Committee (1974) recommended the creation of the Indian Coast Guard to curb smuggling and protect offshore oil fields.",
      "India's Exclusive Economic Zone (EEZ) measures over 2 million square kilometers, guarded by the ICG.",
      "The motto 'Vayam Rakshamah' means 'We Protect'."
    ]
  }
];

export const FAMOUS_REGIMENTS: RegimentInfo[] = [
  {
    name: "Brigade of The Guards",
    arm: "Infantry",
    motto: "Pahla Hamesha Pahla (First Always First)",
    warCry: "Garud Ka Hun Bol Pyare",
    regimentalCentre: "Kamptee, Maharashtra",
    established: "1949 (Raised by Field Marshal K.M. Cariappa)",
    notableWars: ["1962 Sino-Indian War", "1965 War", "1971 Bangladesh Liberation War", "UN Peacekeeping"],
    keyFact: "First mixed-class, all-India recruitment regiment of the Indian Army."
  },
  {
    name: "Parachute Regiment",
    arm: "Special Forces",
    motto: "Shatrujeet (The Conqueror)",
    warCry: "Balidan Param Dharma",
    regimentalCentre: "Bengaluru, Karnataka",
    established: "1945",
    notableWars: ["1971 Tangail Airdrop", "Operation Cactus (Maldives)", "Operation Meghdoot", "Kargil 1999", "2016 Surgical Strikes"],
    keyFact: "Comprises both Airborne Battalions and elite Para (Special Forces) units donning the Maroon Beret."
  },
  {
    name: "Rajputana Rifles",
    arm: "Infantry",
    motto: "Veer Bhogya Vasundhara (The Brave Shall Inherit the Earth)",
    warCry: "Raja Ramchandra Ki Jai!",
    regimentalCentre: "Delhi Cantonment",
    established: "1775 (Oldest rifle regiment of the Indian Army)",
    notableWars: ["Battle of Tololing (Kargil 1999 - 2 Rajputana Rifles)", "Asal Uttar (1965)", "1971 War"],
    keyFact: "Awarded six Victoria Crosses pre-independence and Captain CHM Piru Singh won PVC in 1948."
  },
  {
    name: "Sikh Regiment",
    arm: "Infantry",
    motto: "Nischay Kar Apni Jeet Karon (With Determination, I Will Triumph)",
    warCry: "Jo Bole So Nihal, Sat Sri Akal!",
    regimentalCentre: "Ramgarh Cantonment, Jharkhand",
    established: "1846",
    notableWars: ["Battle of Saragarhi (1897)", "1947 Badgam", "1962 Walong", "1965 Barki", "1999 Tiger Hill"],
    keyFact: "The most decorated regiment of the Indian Army; 21 soldiers of 36th Sikhs fought to the last man at Saragarhi."
  },
  {
    name: "Kumaon Regiment",
    arm: "Infantry",
    motto: "Parakramo Vijayate (Valour Triumphs)",
    warCry: "Kalika Mata Ki Jai!",
    regimentalCentre: "Ranikhet, Uttarakhand",
    established: "1813",
    notableWars: ["1947 Badgam (Maj Somnath Sharma)", "1962 Rezang La (Maj Shaitan Singh)", "1984 Siachen (Op Meghdoot)"],
    keyFact: "Has produced two Param Vir Chakra recipients (Maj Somnath Sharma and Maj Shaitan Singh) and three Army Chiefs."
  },
  {
    name: "17 Poona Horse",
    arm: "Armoured Corps",
    motto: "Rann Banka Rathore (Gallant in War)",
    warCry: "Bolo Shri Chhatrapati Shivaji Maharaj Ki Jai!",
    regimentalCentre: "Ahmednagar, Maharashtra",
    established: "1817",
    notableWars: ["Battle of Chawinda 1965 (Lt Col Tarapore PVC)", "Battle of Basantar 1971 (2/Lt Arun Khetarpal PVC)"],
    keyFact: "Only regiment in the Indian Army to be awarded two Param Vir Chakras in two separate wars."
  }
];
