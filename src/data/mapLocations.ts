export interface StrategicMapLocation {
  id: string;
  name: string;
  hindiName: string;
  region: string;
  category: "High-Altitude Battlefield" | "Historical War Theatre" | "Strategic Border Node" | "Naval & Maritime Bastion" | "Missile Test Range & Airbase";
  latitude: number;
  longitude: number;
  svgCoords: { x: number; y: number }; // Relative percentage on India SVG map (0 to 100)
  altitudeOrSeaDepth?: string;
  strategicImportance: string;
  majorOperationsAndWars: string[];
  associatedHeroes: {
    name: string;
    award: string;
    action: string;
  }[];
  terrainAndWeather: string;
  examHighlights: string[];
}

export const STRATEGIC_MAP_LOCATIONS: StrategicMapLocation[] = [
  {
    id: "siachen-glacier",
    name: "Siachen Glacier & Saltoro Ridge",
    hindiName: "सियाचिन ग्लेशियर",
    region: "Eastern Karakoram, Ladakh",
    category: "High-Altitude Battlefield",
    latitude: 35.5,
    longitude: 77.0,
    svgCoords: { x: 37, y: 12 },
    altitudeOrSeaDepth: "18,000 to 22,000 ft (5,400 – 6,700 m)",
    strategicImportance: "Acts as a geographic wedge preventing Pakistani and Chinese military linkup between Pakistan-occupied Kashmir (PoK) and the Shaksgam Valley ceded to China. Dominates the Nubra Valley and northern access to Leh.",
    majorOperationsAndWars: ["Operation Meghdoot (1984)", "Operation Rajiv (1987)"],
    associatedHeroes: [
      { name: "Subedar Major Bana Singh", award: "Param Vir Chakra", action: "Scaled 1,500-ft ice wall at 21,153 ft to conquer Quaid Post (Bana Top)." },
      { name: "2/Lt Rajiv Pande", award: "Maha Vir Chakra (Posthumous)", action: "Heroic reconnaissance on the sheer ice wall." },
      { name: "Capt Shiva Chouhan", award: "Historical First", action: "First woman army officer operationally deployed at Kumar Post." }
    ],
    terrainAndWeather: "Temperatures dip to -50°C; severe blizzards, crevasses, frostbite, and pulmonary edema present greater hazards than enemy fire.",
    examHighlights: [
      "World's highest and coldest operational battlefield.",
      "The 76-km-long Siachen Glacier is the second-longest non-polar glacier in the world.",
      "Map coordinate NJ9842 marks the terminal point of the 1972 LoC demarcation; beyond it lies Siachen.",
      "Secured on 13 April 1984 under Operation Meghdoot."
    ]
  },
  {
    id: "kargil-dras",
    name: "Kargil, Dras & Mushkoh Valley",
    hindiName: "कारगिल एवं द्रास सेक्टर",
    region: "Kargil District, Ladakh",
    category: "Historical War Theatre",
    latitude: 34.43,
    longitude: 75.75,
    svgCoords: { x: 34, y: 15 },
    altitudeOrSeaDepth: "10,000 to 17,500 ft",
    strategicImportance: "Directly overlooks National Highway 1D (Srinagar-Leh highway). Whoever holds these peaks commands the only road lifeline supplying the entire Ladakh region and Siachen garrison.",
    majorOperationsAndWars: ["1999 Kargil War (Operation Vijay)", "Operation Safed Sagar (IAF)", "1948 Kashmir War (Zojila assault)"],
    associatedHeroes: [
      { name: "Capt Vikram Batra", award: "Param Vir Chakra (Posthumous)", action: "Captured Point 5140 and Batra Top (Point 4875)." },
      { name: "Capt Manoj Kumar Pandey", award: "Param Vir Chakra (Posthumous)", action: "Cleared 4 bunkers on Khalubar in Batalik." },
      { name: "Grenadier Yogendra Singh Yadav", award: "Param Vir Chakra", action: "Conquered Tiger Hill vertical cliff with multiple gunshot wounds." },
      { name: "Capt Saurabh Kalia", award: "Supreme Sacrifice", action: "Patrol officer of 4 JAT who resisted brutal enemy captivity." }
    ],
    terrainAndWeather: "Dras is the second coldest inhabited place on Earth (recorded -60°C); stark vertical scree and jagged granite cliffs.",
    examHighlights: [
      "Tiger Hill (Point 5065) and Tololing were the decisive heights of the Dras sector.",
      "Kargil Vijay Diwas is commemorated on 26 July.",
      "Operation Safed Sagar marked the first high-altitude precision laser-bombing by IAF Mirage 2000s."
    ]
  },
  {
    id: "galwan-valley",
    name: "Galwan Valley & Pangong Tso",
    hindiName: "गलवान घाटी एवं पैंगोंग त्सो",
    region: "Eastern Ladakh (LAC)",
    category: "Strategic Border Node",
    latitude: 34.76,
    longitude: 78.23,
    svgCoords: { x: 42, y: 16 },
    altitudeOrSeaDepth: "14,000 to 17,000 ft",
    strategicImportance: "Flanks the vital 255-km Darbuk-Shyok-Daulat Beg Oldie (DS-DBO) all-weather strategic road connecting Leh to India's northernmost advanced landing ground near the Karakoram Pass.",
    majorOperationsAndWars: ["1962 Sino-Indian War", "June 2020 Galwan Clash"],
    associatedHeroes: [
      { name: "Colonel B. Santosh Babu", award: "Maha Vir Chakra (Posthumous)", action: "Commanding Officer of 16 Bihar who stood his ground against PLA intrusion on 15 June 2020." },
      { name: "Naib Subedar Nuduram Soren", award: "Vir Chakra (Posthumous)", action: "Displayed fierce hand-to-hand valor." }
    ],
    terrainAndWeather: "Fast-flowing icy Galwan river at sub-zero temperatures, sheer river canyons, and barren rocky heights.",
    examHighlights: [
      "The DS-DBO road terminates at Daulat Beg Oldie, India's highest military airstrip at 16,614 ft.",
      "Pangong Tso is an endorheic lake at 14,270 ft; the Line of Actual Control runs through the lake's fingers."
    ]
  },
  {
    id: "rezang-la",
    name: "Rezang La & Chushul",
    hindiName: "रेज़ांग ला एवं चुशूल",
    region: "Chushul Sector, Eastern Ladakh",
    category: "Historical War Theatre",
    latitude: 33.43,
    longitude: 78.85,
    svgCoords: { x: 44, y: 19 },
    altitudeOrSeaDepth: "16,000 ft (4,880 m)",
    strategicImportance: "Gaurds the Chushul Valley gateway leading directly into the heart of Ladakh. The vital Chushul airfield was defended here in 1962.",
    majorOperationsAndWars: ["1962 Sino-Indian War (Battle of Rezang La)", "2020 Kailash Range Occupation"],
    associatedHeroes: [
      { name: "Major Shaitan Singh", award: "Param Vir Chakra (Posthumous)", action: "Led 120 soldiers of 13 Kumaon Charlie Company; fought to the last man and last round, eliminating over 1,000 Chinese attackers." }
    ],
    terrainAndWeather: "Treeless, windswept ridge swept by freezing gale-force winds exceeding 80 km/h.",
    examHighlights: [
      "Of the 120 men of Charlie Company 13 Kumaon, 114 laid down their lives; almost all were Ahirs from Haryana.",
      "Lord Farrington of the British War Memorial remarked: 'The stand at Rezang La has no parallel in world military history.'"
    ]
  },
  {
    id: "longewala",
    name: "Longewala & Tanot",
    hindiName: "लोंगेवाला (थार मरुस्थल)",
    region: "Jaisalmer District, Thar Desert, Rajasthan",
    category: "Historical War Theatre",
    latitude: 27.52,
    longitude: 70.15,
    svgCoords: { x: 23, y: 35 },
    altitudeOrSeaDepth: "Desert Sand Dunes",
    strategicImportance: "Key desert outpost guarding the axis to Jaisalmer. Pakistan's plan was to capture Longewala, breakfast at Ramgarh, and lunch at Jaisalmer.",
    majorOperationsAndWars: ["1971 Indo-Pak War (Battle of Longewala, 4-7 Dec 1971)"],
    associatedHeroes: [
      { name: "Major Kuldip Singh Chandpuri", award: "Maha Vir Chakra", action: "Commanded 120 men of 23 Punjab with a single RCL gun, holding off 40+ Pakistani tanks through the night." },
      { name: "Wing Commander M.S. Bawa", award: "Ati Vishisht Seva Medal", action: "Directed IAF Hawker Hunter tank-hunting sorties at dawn." }
    ],
    terrainAndWeather: "Shifting Thar sand dunes; extreme temperature swings between 50°C daytime heat and near-freezing desert winter nights.",
    examHighlights: [
      "Inspired the Bollywood blockbuster film 'Border' (1997).",
      "Over 40 Pakistani tanks and armored vehicles were destroyed or abandoned in the sand.",
      "The historic Tanot Mata temple near Longewala remained unscathed despite hundreds of Pakistani artillery shells."
    ]
  },
  {
    id: "asal-uttar",
    name: "Asal Uttar (Patton Nagar)",
    hindiName: "असल उत्तर (खेमकरण)",
    region: "Tarn Taran / Khemkaran, Punjab",
    category: "Historical War Theatre",
    latitude: 31.15,
    longitude: 74.55,
    svgCoords: { x: 30, y: 24 },
    altitudeOrSeaDepth: "Punjab Agricultural Plains",
    strategicImportance: "Guards the direct approach to the Grand Trunk Road and Beas river bridge. A Pakistani breakthrough here would have cut off Amritsar.",
    majorOperationsAndWars: ["1965 Indo-Pak War (Battle of Asal Uttar, 8-10 Sept 1965)"],
    associatedHeroes: [
      { name: "CQMH Abdul Hamid", award: "Param Vir Chakra (Posthumous)", action: "Destroyed 7 Patton tanks using a jeep-mounted recoilless gun." },
      { name: "Maj Gen Gurbakhsh Singh", award: "Maha Vir Chakra", action: "Engineered the horseshoe ambush by breaching irrigation canals." }
    ],
    terrainAndWeather: "Lush sugarcane fields deliberately flooded by Indian engineers to trap heavy enemy armor in deep mud.",
    examHighlights: [
      "Known in military history as 'Patton Nagar' because nearly 100 Patton tanks were destroyed or captured.",
      "Turned the tide of the 1965 war in favor of India.",
      "CQMH Abdul Hamid was the only non-commissioned officer awarded the PVC in 1965."
    ]
  },
  {
    id: "nathu-la",
    name: "Nathu La & Cho La",
    hindiName: "नाथू ला दर्रा",
    region: "East Sikkim District, Sikkim",
    category: "Strategic Border Node",
    latitude: 27.38,
    longitude: 88.83,
    svgCoords: { x: 74, y: 35 },
    altitudeOrSeaDepth: "14,140 ft (4,310 m)",
    strategicImportance: "The strategic Himalayan pass linking Sikkim to Tibet's Chumbi Valley. Dominates the vital Siliguri Corridor ('Chicken's Neck') connecting mainland India to the seven northeastern states.",
    majorOperationsAndWars: ["1967 Nathu La and Cho La Clashes"],
    associatedHeroes: [
      { name: "Lt Gen Sagat Singh", award: "PVSM", action: "Refused to withdraw from the dominating ridge despite orders, securing Indian tactical dominance." },
      { name: "Capt P.S. Dagar", award: "Vir Chakra (Posthumous)", action: "Led 2 Grenadiers defense of the pass." }
    ],
    terrainAndWeather: "High-altitude mountain pass prone to heavy snowfall, dense fog, and sub-zero temperatures.",
    examHighlights: [
      "In September 1967, Indian troops decisively repulsed Chinese attacks, inflicting over 300 PLA casualties.",
      "Historically part of the ancient Old Silk Route between India and Tibet."
    ]
  },
  {
    id: "abdul-kalam-island",
    name: "Dr. APJ Abdul Kalam Island (Wheeler Island)",
    hindiName: "डॉ एपीजे अब्दुल कलाम द्वीप",
    region: "Bhadrak District, Bay of Bengal, Odisha",
    category: "Missile Test Range & Airbase",
    latitude: 20.91,
    longitude: 87.05,
    svgCoords: { x: 67, y: 55 },
    altitudeOrSeaDepth: "Island at Sea Level",
    strategicImportance: "India's premier high-tech missile testing facility for strategic ballistic missiles, anti-ballistic missile (ABM) shields, and hypersonic technology demonstrators.",
    majorOperationsAndWars: ["Testing of Agni-I to Agni-V, Prithvi, BrahMos, Mission Shakti (A-SAT), Mission Divyastra (MIRV)"],
    associatedHeroes: [
      { name: "Dr. A.P.J. Abdul Kalam", award: "Bharat Ratna", action: "Identified the island in 1993 as the ideal uninhabited missile testing sanctuary." }
    ],
    terrainAndWeather: "Sandy coastal island 10 km off the Odisha coast, surrounded by the Bay of Bengal.",
    examHighlights: [
      "Renamed in September 2015 from Wheeler Island in honor of former President Dr. A.P.J. Abdul Kalam.",
      "Site of the historic Mission Divyastra (Agni-V with MIRV) test on 11 March 2024."
    ]
  },
  {
    id: "ins-kadamba-karwar",
    name: "INS Kadamba (Karwar Naval Base) — Project Seabird",
    hindiName: "आईएनएस कदंब (कारवार)",
    region: "Karwar, Uttara Kannada, Karnataka",
    category: "Naval & Maritime Bastion",
    latitude: 14.8,
    longitude: 74.13,
    svgCoords: { x: 31, y: 72 },
    altitudeOrSeaDepth: "Deep-water Natural Port",
    strategicImportance: "The largest naval base east of the Suez Canal, built under 'Project Seabird'. Located outside the range of adversary coastal strike aircraft, it provides unhindered deep-water berthing for aircraft carriers, destroyers, and nuclear submarines.",
    majorOperationsAndWars: ["Base for INS Vikramaditya, Western Fleet forward operations"],
    associatedHeroes: [
      { name: "Admiral J.G. Nadkarni", award: "PVSM, AVSM", action: "Steered early development of Project Seabird." }
    ],
    terrainAndWeather: "Deep natural harbor sheltered by the Western Ghats and Arabian Sea barrier islands.",
    examHighlights: [
      "Commissioned under Project Seabird, India's most ambitious naval infrastructure endeavor.",
      "Home base to India's aircraft carriers and strategic strike groups."
    ]
  },
  {
    id: "port-blair-anc",
    name: "Port Blair (Andaman & Nicobar Command)",
    hindiName: "पोर्ट ब्लेयर (अंडमान और निकोबार कमान)",
    region: "Andaman & Nicobar Islands, Bay of Bengal",
    category: "Naval & Maritime Bastion",
    latitude: 11.66,
    longitude: 92.73,
    svgCoords: { x: 86, y: 78 },
    altitudeOrSeaDepth: "Island Archipelagic Bastion",
    strategicImportance: "Overlooks the Malacca Strait, Sunda Strait, and Six Degree Channel—choke points through which over 60% of world maritime trade and energy supplies pass. Serves as India's unsinkable aircraft carrier in the Indo-Pacific.",
    majorOperationsAndWars: ["Raised in 2001 following the Kargil Review Committee", "Operation Samudra Setu", "Bilateral drills with ASEAN navies"],
    associatedHeroes: [
      { name: "Netaji Subhas Chandra Bose", award: "Patriotic Hero", action: "First hoisted the Indian Tricolour on Indian soil at Port Blair on 30 December 1943." }
    ],
    terrainAndWeather: "Tropical maritime archipelago consisting of 572 islands.",
    examHighlights: [
      "India's first and only operational unified Tri-Service Theatre Command, established in October 2001.",
      "Command rotates among Army, Navy, and Air Force three-star commanders."
    ]
  },
  {
    id: "daulat-beg-oldie",
    name: "Daulat Beg Oldie (DBO) & Sub-Sector North",
    hindiName: "दौलत बेग ओल्डी",
    region: "Sub-Sector North, Karakoram, Eastern Ladakh",
    category: "High-Altitude Battlefield",
    latitude: 35.35,
    longitude: 77.92,
    svgCoords: { x: 39, y: 10 },
    altitudeOrSeaDepth: "16,614 ft (5,064 m)",
    strategicImportance: "World's highest operational airstrip, situated just 9 km south of the Karakoram Pass and 8 km northwest of the Aksai Chin LAC. Secures India's northernmost geopolitical frontier.",
    majorOperationsAndWars: ["1962 Sino-Indian War", "Operation Falcon", "C-130J Super Hercules landing (2013)"],
    associatedHeroes: [
      { name: "Air Commodore Suryakant Chafekar", award: "AVSM, SC", action: "Pioneered the historic reactivation of DBO with AN-32 transport aircraft." },
      { name: "Group Captain Tejit Singh", award: "Vir Chakra", action: "Executed tactical landing of C-130J Super Hercules at DBO." }
    ],
    terrainAndWeather: "Arid high-altitude plateau with extreme hypoxia, razor-sharp gravel, and winter temperatures under -45°C.",
    examHighlights: [
      "World's highest operational advanced landing ground (ALG) at 16,614 feet.",
      "Terminal destination of the strategic 255 km Darbuk-Shyok-Daulat Beg Oldie (DS-DBO) road.",
      "Key strategic asset overseeing the Karakoram Highway and Shaksgam Valley."
    ]
  },
  {
    id: "tawang-bumla",
    name: "Tawang & Bum La Pass",
    hindiName: "तवांग एवं बुम ला दर्रा",
    region: "Tawang District, Arunachal Pradesh",
    category: "Strategic Border Node",
    latitude: 27.58,
    longitude: 91.86,
    svgCoords: { x: 80, y: 31 },
    altitudeOrSeaDepth: "15,200 ft (4,630 m)",
    strategicImportance: "High mountain pass on the McMahon Line connecting Tawang to southern Tibet. Vital gateway commanding the Kameng sector and protecting the Brahmaputra Valley.",
    majorOperationsAndWars: ["1962 Sino-Indian War (Battle of Bum La)", "2022 Yangtse Clash"],
    associatedHeroes: [
      { name: "Subedar Joginder Singh", award: "Param Vir Chakra (Posthumous)", action: "Held Bum La against three waves of Chinese assaults with 1 Sikh, eliminating dozens with bayonets." },
      { name: "Rifleman Jaswant Singh Rawat", award: "Maha Vir Chakra (Posthumous)", action: "Fought solo for 72 hours at Jaswant Garh, holding off hundreds of enemy troops." }
    ],
    terrainAndWeather: "Rugged alpine terrain with heavy blizzards, dense cloud cover, and sheer cliff descents.",
    examHighlights: [
      "Subedar Joginder Singh was awarded the PVC for his legendary last stand at Bum La.",
      "Jaswant Garh memorial near Sela Pass honors Rifleman Jaswant Singh Rawat of 4 Garhwal Rifles.",
      "Tawang Monastery is the largest monastery in India and second largest in the world."
    ]
  },
  {
    id: "pokhran-test-range",
    name: "Pokhran Field Firing Range",
    hindiName: "पोखरण परीक्षण रेंज",
    region: "Jaisalmer District, Thar Desert, Rajasthan",
    category: "Missile Test Range & Airbase",
    latitude: 27.02,
    longitude: 71.75,
    svgCoords: { x: 25, y: 33 },
    altitudeOrSeaDepth: "Desert Firing Grounds",
    strategicImportance: "India's premier weapons, artillery, and nuclear testing range in the Thar Desert. Proving ground for indigenous tanks (Arjun Mk-1A), artillery (ATAGS, Dhanush), and aerial strikes.",
    majorOperationsAndWars: ["Operation Smiling Buddha (1974)", "Operation Shakti (Pokhran-II, 1998)", "Exercise Vayu Shakti"],
    associatedHeroes: [
      { name: "Dr. A.P.J. Abdul Kalam", award: "Bharat Ratna", action: "Scientific coordinator for Operation Shakti, successfully keeping tests hidden from CIA spy satellites." },
      { name: "Dr. R. Chidambaram", award: "Padma Vibhushan", action: "Led nuclear device engineering and physics teams during Pokhran-II." }
    ],
    terrainAndWeather: "Vast expanse of sandy, arid scrubland; surface temperatures routinely surpass 50°C during summer trials.",
    examHighlights: [
      "National Technology Day is celebrated every year on 11 May to commemorate Operation Shakti (1998).",
      "India declared itself a full nuclear weapons state after the five detonations on 11 and 13 May 1998.",
      "Host to IAF Exercise Vayu Shakti demonstrating day-and-night precision fire power."
    ]
  },
  {
    id: "ambala-air-force-station",
    name: "Air Force Station Ambala",
    hindiName: "वायु सेना स्टेशन अंबाला",
    region: "Ambala, Haryana",
    category: "Missile Test Range & Airbase",
    latitude: 30.37,
    longitude: 76.81,
    svgCoords: { x: 33, y: 22 },
    altitudeOrSeaDepth: "900 ft (Northern Plains)",
    strategicImportance: "One of the oldest and most strategically vital forward fighter airbases of the Indian Air Force. Home to No. 17 Squadron 'Golden Arrows' operating the Dassault Rafale fighter aircraft.",
    majorOperationsAndWars: ["1965 Indo-Pak Air War", "1971 Indo-Pak War", "1999 Operation Safed Sagar", "Induction of Rafale (2020)"],
    associatedHeroes: [
      { name: "Wing Commander Trevor Keelor", award: "Vir Chakra", action: "Scored IAF's first aerial victory in a Folland Gnat over PAF Sabre (Ambala)." },
      { name: "Flying Officer Nirmal Jit Singh Sekhon", award: "Param Vir Chakra (Posthumous)", action: "Trained and operated with 18 Squadron associated with Ambala & Srinagar airfields." }
    ],
    terrainAndWeather: "Northern Gangetic plains with extreme smog/fog in winter and intense dry heat in summer.",
    examHighlights: [
      "Home base for India's first squadron of Dassault Rafale multirole omnirole fighter jets (17 Squadron 'Golden Arrows').",
      "Known as the cradle of IAF fighter aviation, founded in 1948.",
      "Equipped with SCALP cruise missiles and Meteor beyond-visual-range air-to-air missiles."
    ]
  }
];
