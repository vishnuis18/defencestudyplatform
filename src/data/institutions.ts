export interface DefenceInstitution {
  id: string;
  name: string;
  hindiName: string;
  type: "Premier Officer Academy" | "Staff & Higher Command College" | "R&D Organization" | "Defence Public Sector Undertaking (DPSU)";
  location: string;
  state: string;
  established: string;
  motto: string;
  mottoTranslation: string;
  entryRoutes: string[];
  trainingDuration?: string;
  overview: string;
  traditionsAndSymbols: string[];
  examHighlights: string[];
}

export const DEFENCE_INSTITUTIONS_DATA: DefenceInstitution[] = [
  {
    id: "nda",
    name: "National Defence Academy (NDA)",
    hindiName: "राष्ट्रीय रक्षा अकादमी",
    type: "Premier Officer Academy",
    location: "Khadakwasla, Pune",
    state: "Maharashtra",
    established: "16 January 1949 (Formally opened in Khadakwasla on 16 January 1955)",
    motto: "Seva Paramo Dharma",
    mottoTranslation: "Service Before Self",
    entryRoutes: ["UPSC NDA & NA Examination (Twice a year for 10+2 candidates) followed by 5-day SSB interview"],
    trainingDuration: "3 Years at NDA (awarding BA/BSc/BTech degrees from JNU) + 1 Year at IMA/INA/AFA",
    overview: "The National Defence Academy (NDA) is the world's first tri-service military academy where cadets of the Army, Navy, and Air Force train together before proceeding to their respective pre-commissioning academies. Located on the serene shores of Lake Khadakwasla with the historic Sinhagad Fort in the background.",
    traditionsAndSymbols: [
      "Habibullah Hall: The iconic central building with the Academy Crest and clock tower.",
      "18 Cadets Squadrons organized into five Battalions (Alpha to Romeo).",
      "Passing Out Parade (POP) conducted on the sacred Khetarpal Parade Ground.",
      "President's Colours presented in 1950."
    ],
    examHighlights: [
      "World's first tri-service military academy.",
      "Female cadets inducted starting in 2022 following a landmark Supreme Court directive.",
      "The NDA grounds feature the Sudan Block, built using a £100,000 gift from the Sudanese Government in gratitude for Indian soldiers' sacrifice in WWII."
    ]
  },
  {
    id: "ima",
    name: "Indian Military Academy (IMA)",
    hindiName: "भारतीय सैन्य अकादमी",
    type: "Premier Officer Academy",
    location: "Dehradun",
    state: "Uttarakhand",
    established: "1 October 1932 (Inaugurated by Field Marshal Sir Philip Chetwode)",
    motto: "Veerta Aur Vivek",
    mottoTranslation: "Valour and Wisdom",
    entryRoutes: ["UPSC CDS Examination (Direct Entry)", "Technical Graduate Course (TGC)", "University Entry Scheme (UES)", "Army Cadet College (ACC) wing"],
    trainingDuration: "1 to 1.5 Years depending on entry scheme",
    overview: "The cradle of leadership for the Indian Army, IMA trains gentlemen cadets for permanent commissions in the regular army. The Academy's ethos is immortalized in the 'Chetwode Motto' inscribed in the forecourt of Chetwode Hall.",
    traditionsAndSymbols: [
      "The Chetwode Motto: 'The safety, honour and welfare of your country come first, always and every time. The honour, welfare and comfort of the men you command come next. Your own ease, comfort and safety come last, always and every time.'",
      "The 'Antim Pag' (Final Step): Crossing the bronze threshold of Chetwode Hall, signifying transition from Gentleman Cadet to commissioned Lieutenant.",
      "The Sword of Honour: Awarded to the best all-round Gentleman Cadet of the passing-out course."
    ],
    examHighlights: [
      "First Commandant was Brigadier L.P. Collins.",
      "First batch of 40 cadets was known as the 'Pioneers', including Field Marshal Sam Manekshaw and Pakistan's General Muhammad Musa.",
      "Houses the War Memorial commemorating alumni who made the supreme sacrifice."
    ]
  },
  {
    id: "ota-chennai",
    name: "Officers Training Academy (OTA Chennai)",
    hindiName: "अधिकारी प्रशिक्षण अकादमी (चेन्नई)",
    type: "Premier Officer Academy",
    location: "St. Thomas Mount, Chennai",
    state: "Tamil Nadu",
    established: "15 January 1963 (Following 1962 Sino-Indian War as Officers Training School)",
    motto: "Serve with Honour",
    mottoTranslation: "Serve with Honour (Madhya Pradesh/Sanskrit equivalent: 'Satya Meve Jayate')",
    entryRoutes: ["UPSC CDS Examination (Non-Technical for SSC)", "NCC Special Entry Scheme", "JAG Entry", "Technical Short Service Commission"],
    trainingDuration: "49 Weeks (approx 11 months)",
    overview: "OTA Chennai trains gentlemen and lady cadets for Short Service Commission (SSC) in the Indian Army. It was the pioneer institution to commission women officers into the Indian Army starting in 1992.",
    traditionsAndSymbols: [
      "Pioneered commissioning of women officers in combat support arms in 1992.",
      "Parade Ground: Parameswaran Drill Square (named after Maj R. Parameswaran, PVC).",
      "Passing Out Parade featuring the traditional pipping ceremony by parents."
    ],
    examHighlights: [
      "Major R. Parameswaran, PVC (Operation Pawan) was an alumnus of OTA.",
      "Women officers commissioned from OTA Chennai received permanent commission following the 2020 landmark judgement."
    ]
  },
  {
    id: "ina",
    name: "Indian Naval Academy (INA)",
    hindiName: "भारतीय नौसेना अकादमी",
    type: "Premier Officer Academy",
    location: "Ezhimala, Kannur",
    state: "Kerala",
    established: "8 January 2009 (Permanent campus inaugurated by Prime Minister Dr. Manmohan Singh)",
    motto: "Vidyaya Amrutam Ashnute",
    mottoTranslation: "Attain Immortality through Knowledge (from Isha Upanishad)",
    entryRoutes: ["UPSC NDA & NA Examination", "10+2 B.Tech Cadet Entry Scheme", "CDS Entry for Naval Academy", "Direct Short Service Commission"],
    trainingDuration: "4 Years (B.Tech degree in Applied Electronics / Mechanical Engineering accredited by AICTE)",
    overview: "Spanning over 2,450 acres nestled between the Arabian Sea and the Kavvayi backwaters, INA Ezhimala is Asia's largest naval training academy. Cadets from friendly foreign countries also undergo commissioning training here.",
    traditionsAndSymbols: [
      "Cadets march through the 'Sea Facing Quarterdeck' during the Passing Out Parade.",
      "Surrounded by historic Mount Dilli, an ancient maritime landmark for Phoenician and Arab traders.",
      "Operates the watermanship training facility on the Kavvayi backwaters."
    ],
    examHighlights: [
      "Asia's largest naval academy campus.",
      "Located in Ezhimala, Kannur district, Kerala.",
      "Offers 4-year B.Tech degree to all executive, engineering, and electrical cadets."
    ]
  },
  {
    id: "afa",
    name: "Air Force Academy (AFA)",
    hindiName: "वायु सेना अकादमी",
    type: "Premier Officer Academy",
    location: "Dundigal, Hyderabad",
    state: "Telangana",
    established: "1971",
    motto: "Shramena Vijayate",
    mottoTranslation: "Victory through Hard Work",
    entryRoutes: ["AFCAT (Air Force Common Admission Test)", "UPSC CDS Examination", "UPSC NDA & NA Examination", "NCC Special Entry"],
    trainingDuration: "1 Year for Flying, Technical, and Ground Duty branches",
    overview: "AFA Dundigal is the alma mater of all Indian Air Force commissioned officers. It provides Stage-I flying training on Pilatus PC-7 Mk II basic trainer aircraft before pilots stream into fighter, transport, or helicopter streams.",
    traditionsAndSymbols: [
      "Combined Graduation Parade (CGP) inspected by the President or Chiefs of Staff.",
      "Pipping Ceremony and Fly-Past by indigenous aerobatic teams (Suryakiran & Sarang).",
      "The 'Wings and Brevet' presentation ceremony."
    ],
    examHighlights: [
      "Stationed at Dundigal, 25 km from Hyderabad.",
      "Operates Pilatus PC-7 Mk II basic turbo-prop trainers.",
      "Fighter pilots proceed to AFS Hakimpet / Bidar for Stage-II and Stage-III training on Hawk Mk132 advanced jet trainers."
    ]
  },
  {
    id: "drdo",
    name: "Defence Research and Development Organisation (DRDO)",
    hindiName: "रक्षा अनुसंधान एवं विकास संगठन",
    type: "R&D Organization",
    location: "DRDO Bhawan, New Delhi",
    state: "Delhi NCR",
    established: "1958 (by amalgamating Technical Development Establishment and DSO)",
    motto: "Balasya Mulam Vijnanam",
    mottoTranslation: "The source of strength is knowledge",
    entryRoutes: ["DRDO RAC Scientist 'B' through GATE / Written Examination"],
    overview: "The premier military R&D agency under the Ministry of Defence. With a network of over 50 specialized national laboratories, DRDO develops missiles, radars, electronic warfare systems, armored fighting vehicles, naval sonars, and combat aircraft systems.",
    traditionsAndSymbols: [
      "Key Labs: DRDL (Missiles, Hyderabad), ADE (Aeronautics, Bengaluru), ARDE (Armaments, Pune), CVRDE (Tanks, Avadi), NPOL (Sonars, Kochi).",
      "Celebrates National Technology Day on 11 May (commemorating the 1998 Pokhran-II nuclear tests)."
    ],
    examHighlights: [
      "Formed in 1958.",
      "Headquarters: DRDO Bhawan, New Delhi.",
      "Works under the Department of Defence R&D, Ministry of Defence.",
      "Motto: 'Balasya Mulam Vijnanam' (Strength's origin is in science)."
    ]
  }
];
