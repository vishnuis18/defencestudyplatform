export interface StoryChapter {
  chapterNumber: number;
  title: string;
  location: string;
  coordinates?: string;
  year: string;
  summary: string;
  narrative: string[];
  keyQuote?: string;
  examHighlight?: string;
  tacticalMapNote?: string;
}

export interface HeroProfile {
  id: string;
  name: string;
  hindiName?: string;
  rank: string;
  service: "Army" | "Navy" | "Air Force" | "Coast Guard";
  regimentUnit: string;
  conflict: string;
  conflictYear: string;
  gallantryAward: "Param Vir Chakra" | "Maha Vir Chakra" | "Vir Chakra" | "Ashoka Chakra" | "Kirti Chakra" | "Shaurya Chakra";
  posthumous: boolean;
  mottoOrCallsign?: string;
  hometown: string;
  bornDate: string;
  martyrdomDate: string;
  shortBio: string;
  portraitPlaceholderBg: string;
  examFacts: {
    rankAtSacrifice: string;
    unit: string;
    operation: string;
    conflict: string;
    keyPeakOrSector: string;
    awardCitationDate: string;
    notableTrivia: string[];
    potentialExamQuestions: {
      question: string;
      answer: string;
    }[];
  };
  chapters: StoryChapter[];
}

export const HEROES_DATA: HeroProfile[] = [
  {
    id: "vikram-batra",
    name: "Captain Vikram Batra",
    hindiName: "कैप्टन विक्रम बत्रा",
    rank: "Captain",
    service: "Army",
    regimentUnit: "13 Jammu & Kashmir Rifles (13 JAK RIF)",
    conflict: "Kargil War (Operation Vijay)",
    conflictYear: "1999",
    gallantryAward: "Param Vir Chakra",
    posthumous: true,
    mottoOrCallsign: "Sher Shah / 'Yeh Dil Maange More!'",
    hometown: "Palampur, Kangra District, Himachal Pradesh",
    bornDate: "9 September 1974",
    martyrdomDate: "7 July 1999",
    shortBio: "Known affectionately across India as 'Sher Shah', Capt Vikram Batra displayed unprecedented valor during the Kargil War of 1999, capturing Point 5140 and later Point 4875 where he made the supreme sacrifice while pulling a wounded comrade to safety.",
    portraitPlaceholderBg: "from-amber-700 to-stone-900",
    examFacts: {
      rankAtSacrifice: "Captain (promoted to Captain during the war after Pt 5140 victory)",
      unit: "13 JAK RIF (Jammu and Kashmir Rifles)",
      operation: "Operation Vijay (1999)",
      conflict: "Kargil Conflict, Dras & Mushkoh Sectors",
      keyPeakOrSector: "Point 5140 & Point 4875 (now named Batra Top)",
      awardCitationDate: "15 August 1999 (Independence Day gazette)",
      notableTrivia: [
        "Code name given by Indian Army Command was 'Sher Shah'.",
        "Famous victory signal sent over radio to Commanding Officer Col Y.K. Joshi was 'Yeh Dil Maange More!'.",
        "Point 4875 in the Mushkoh Valley was officially renamed 'Batra Top' in his honor.",
        "While rescuing Subedar Raghunath Singh under heavy machine-gun fire, he famously uttered: 'You have a family, move aside, I will lead from the front.'"
      ],
      potentialExamQuestions: [
        {
          question: "Which peak was renamed 'Batra Top' after Capt Vikram Batra?",
          answer: "Point 4875 in the Mushkoh Valley."
        },
        {
          question: "What was the battle cry of 13 JAK RIF during Operation Vijay?",
          answer: "Durge Mata Ki Jai!"
        },
        {
          question: "Who was the Commanding Officer of 13 JAK RIF during the Kargil War who later became Northern Army Commander?",
          answer: "Lt Gen Y.K. Joshi (then Lt Col)."
        }
      ]
    },
    chapters: [
      {
        chapterNumber: 1,
        title: "The Boy from Palampur",
        location: "Palampur, Kangra, Himachal Pradesh",
        year: "1974 - 1995",
        summary: "Childhood in the verdant shadows of the Dhauladhar mountains, nurturing an iron resolve to wear the Olive Green uniform.",
        narrative: [
          "Born as the elder of twin brothers (Luv and Kush) to Girdhari Lal Batra and Kamal Kanta Batra in Palampur, young Vikram grew up surrounded by the snow-clad peaks of the Himalayas.",
          "He was a gifted table-tennis player, NCC cadet (Air Wing), and represented his university at national youth parades. Despite being selected as a Merchant Navy cadet in Hong Kong with immense financial prospects, he smiled and declined.",
          "Vikram told his mother: 'Money is not everything in life. I have to do something extraordinary for my country. I want to serve in the Indian Army.'"
        ],
        keyQuote: "I want to serve my nation in the finest uniform of the world.",
        examHighlight: "Commissioned into 13 JAK RIF from the Indian Military Academy (IMA), Dehradun, Manekshaw Battalion (1997)."
      },
      {
        chapterNumber: 2,
        title: "The Crucible of the Indian Military Academy",
        location: "IMA Dehradun",
        year: "1996 - 1997",
        summary: "Rigorous transformation from a bright college graduate to an officer of the Indian Army with the motto 'Veer Bhogya Vasundhara'.",
        narrative: [
          "Vikram joined the Indian Military Academy in June 1996 as part of the Manekshaw Battalion. He thrived in jungle warfare drills, night navigation, and tactical obstacle courses.",
          "On 6 December 1997, he marched across the sacred 'Antim Pag' (Final Step) of the Chetwode Hall as a commissioned Lieutenant in 13 Jammu and Kashmir Rifles.",
          "His first posting was at Sopore in Baramulla district, Jammu & Kashmir, where he swiftly earned the respect of his troops for his fearlessness in counter-insurgency operations."
        ],
        keyQuote: "Either I will come back after hoisting the Tricolour, or I will come back wrapped in it, but I will be back for sure.",
        examHighlight: "13 JAK RIF regimental motto: 'Veer Bhogya Vasundhara' (The Brave Shall Inherit the Earth)."
      },
      {
        chapterNumber: 3,
        title: "Operation Vijay — The Drums of War",
        location: "Dras Sector, Kargil, J&K",
        coordinates: "34.4280° N, 75.7511° E",
        year: "June 1999",
        summary: "The battalion is summoned to Dras under the 79 Mountain Brigade to evict entrenched Pakistani infiltrators on dominating heights.",
        narrative: [
          "In May 1999, Pakistani Northern Light Infantry regulars disguised as mujahideen intruded across the Line of Control, occupying fortified bunkers on razor-sharp Himalayan cliffs overlooking National Highway 1D (NH 1D).",
          "13 JAK RIF reached Dras on 6 June 1999 as reserves to 56 Mountain Brigade. The harsh sub-zero cold, lack of acclimatization, and incessant artillery shelling made movement nearly suicidal.",
          "Vikram's delta company was tasked with the assault on Point 5140, the highest strategic peak in the Tololing ridge sector."
        ],
        keyQuote: "Sher Shah reporting! We are ready to strike deep into the enemy's heart.",
        examHighlight: "NH 1D connects Srinagar to Leh via Kargil and Zojila Pass. Securing it was the vital strategic objective of Operation Vijay."
      },
      {
        chapterNumber: 4,
        title: "The Assault on Point 5140",
        location: "Tololing Ridge, Kargil",
        coordinates: "34.4500° N, 75.8100° E",
        year: "20 June 1999",
        summary: "A daring vertical cliff ascent in pitch darkness that surprised the enemy machine-gun nests and liberated the peak.",
        narrative: [
          "Point 5140 towered at an altitude of 17,000 feet. The enemy had heavy machine guns commanding all direct approaches. Vikram decided to approach the mountain face from the rear, scaling a near-vertical 80-degree icy cliff in darkness.",
          "As they reached within grenade distance, the Pakistani sangars opened fire. Batra hurled two grenades directly into the bunker, silenced the machine gun, and charged in hand-to-hand combat, eliminating 3 enemy soldiers.",
          "By 0330 hours on 20 June 1999, Point 5140 was liberated without a single casualty to Delta Company."
        ],
        keyQuote: "Yeh Dil Maange More!",
        examHighlight: "Point 5140 was the turning point in the Dras sector, exposing Pakistani positions on Tiger Hill and Pt 4875."
      },
      {
        chapterNumber: 5,
        title: "Promotion and The Call of Point 4875",
        location: "Mushkoh Valley",
        coordinates: "34.4300° N, 75.6800° E",
        year: "1 - 5 July 1999",
        summary: "Promoted to Captain on the battlefield, Batra volunteered to lead the assault on Point 4875 despite high fever and fatigue.",
        narrative: [
          "Following the conquest of Pt 5140, Vikram was promoted to the rank of Captain. His photographs flashing the V-for-victory sign galvanized the entire nation.",
          "However, the battle was far from over. Point 4875 in the Mushkoh Valley remained a lethal obstacle, enabling the enemy to dominate Highway 1D with direct mortar and machine-gun fire.",
          "Though running a high fever and recovering from earlier injuries, Capt Batra insisted on leading the reserve assault team to reinforce Capt Anuj Nayyar and the forward troops."
        ],
        keyQuote: "I will not sleep until every inch of our sacred soil is cleared.",
        examHighlight: "Point 4875 is situated at an elevation of 4,875 meters (approx 16,000 ft) in the Mushkoh Valley."
      },
      {
        chapterNumber: 6,
        title: "The Final Ridge of Fire",
        location: "Area Flat Top, Point 4875",
        coordinates: "34.4325° N, 75.6820° E",
        year: "6 - 7 July 1999",
        summary: "Navigating a knife-edge ridge in freezing fog to eliminate the last heavily fortified enemy sangar.",
        narrative: [
          "On the night of 6 July 1999, Capt Batra and his buddy, Subedar Raghunath Singh, moved stealthily along a narrow ridge flanked by vertical drop-offs on both sides.",
          "Dense fog enveloped the crest. Enemy snipers were zeroed in on every gap. Vikram maneuvered with uncanny agility, lobbing grenades into enemy positions and neutralizing multiple machine-gun bunkers.",
          "His fierce battle cry 'Durge Mata Ki Jai!' echoed through the Mushkoh gorge, striking terror into the defenders."
        ],
        keyQuote: "Durge Mata Ki Jai!",
        examHighlight: "Capt Anuj Nayyar (17 JAT) also fought valiantly on Point 4875 and was posthumously awarded the Maha Vir Chakra."
      },
      {
        chapterNumber: 7,
        title: "The Supreme Sacrifice",
        location: "Peak 4875 Crest (Batra Top)",
        coordinates: "34.4330° N, 75.6825° E",
        year: "7 July 1999 (0400 hours)",
        summary: "While pulling an injured junior officer to cover, Captain Batra was struck by an enemy sniper bullet, attaining immortality.",
        narrative: [
          "In the early dawn hours of 7 July, as the final enemy post was being overrun, Subedar Raghunath Singh was critically wounded in the crossfire.",
          "Without hesitation, Captain Batra stepped into the open to drag him behind a boulder. Pushing Raghunath behind him, Batra said: 'Tu peeche hat, tere baal-bache hain' (Step back, you have a family).",
          "A burst of sniper fire caught Vikram in the chest. Mortally wounded, he collapsed onto the snow, gasping 'Jai Hind' with his final breath as the Indian tricolour was planted on the crest."
        ],
        keyQuote: "Jai Hind!",
        examHighlight: "Point 4875 was captured on 7 July 1999. The date is commemorated as Batra Top Liberation Day."
      },
      {
        chapterNumber: 8,
        title: "Param Vir Chakra Citation",
        location: "Rashtrapati Bhavan, New Delhi",
        year: "26 January 2000",
        summary: "The nation confers its highest wartime gallantry decoration upon Captain Vikram Batra.",
        narrative: [
          "On Republic Day 2000, President K.R. Narayanan presented the Param Vir Chakra to Vikram's father, Girdhari Lal Batra.",
          "The official citation lauded his 'conspicuous bravery, intrepid courage, and supreme leadership in the face of the enemy in the most treacherous terrain.'",
          "His deeds continue to serve as the highest benchmark of selfless military leadership taught at the National Defence Academy and the Indian Military Academy."
        ],
        keyQuote: "His bravery inspired the entire army and turned the tide of the war.",
        examHighlight: "Capt Batra was one of four Param Vir Chakra recipients of the 1999 Kargil War (alongside Manoj Kumar Pandey, Yogendra Singh Yadav, and Sanjay Kumar)."
      },
      {
        chapterNumber: 9,
        title: "The Immortal Legacy",
        location: "Pan-India Memory",
        year: "2000 - Present",
        summary: "A symbol of eternal youth, patriotism, and military excellence inspiring millions of defence aspirants.",
        narrative: [
          "Today, Point 4875 is universally recognized as Batra Top. In IMA Dehradun, a cadet mess and training area bear his name.",
          "The battle cry 'Yeh Dil Maange More!' has transcended pop-culture into an emblem of relentless aspiration for perfection in service of the motherland.",
          "For defence aspirants appearing in NDA, CDS, AFCAT, and SSB interviews, Captain Batra epitomizes Officer Like Qualities (OLQ): Courage, Initiative, Loyalty, and Selflessness."
        ],
        keyQuote: "A soldier does not die when he is shot; he dies when he is forgotten.",
        examHighlight: "SSB interviews frequently cite Captain Batra's decision-making under fire as a case study in tactical leadership."
      }
    ]
  },
  {
    id: "somnath-sharma",
    name: "Major Somnath Sharma",
    hindiName: "मेजर सोमनाथ शर्मा",
    rank: "Major",
    service: "Army",
    regimentUnit: "4 Kumaon",
    conflict: "Indo-Pakistani War of 1947–1948",
    conflictYear: "1947",
    gallantryAward: "Param Vir Chakra",
    posthumous: true,
    mottoOrCallsign: "First Recipient of the Param Vir Chakra",
    hometown: "Dadh, Kangra District, Himachal Pradesh",
    bornDate: "31 January 1923",
    martyrdomDate: "3 November 1947",
    shortBio: "The first recipient of India's highest wartime gallantry decoration, Major Somnath Sharma led his company in the Battle of Badgam with a plaster cast on his broken left arm, holding off 700 tribal raiders and saving the Srinagar Airfield from falling.",
    portraitPlaceholderBg: "from-stone-700 to-amber-950",
    examFacts: {
      rankAtSacrifice: "Major",
      unit: "4 Kumaon (formerly 8/19 Hyderabad Regiment)",
      operation: "1947–48 Jammu & Kashmir Operations",
      conflict: "First Indo-Pak War",
      keyPeakOrSector: "Battle of Badgam, Srinagar Valley",
      awardCitationDate: "21 June 1950 (first awarded retroactively to 3 Nov 1947)",
      notableTrivia: [
        "First recipient of the Param Vir Chakra in Indian military history.",
        "His left arm was in a plaster cast due to a fracture sustained on the hockey field; yet he insisted on being with his men in combat.",
        "His last radio message to Brigade HQ in Srinagar remains immortalized in Indian military lore.",
        "Saved the vital Srinagar Airfield, enabling the Indian Army to fly in reinforcements and liberate the valley."
      ],
      potentialExamQuestions: [
        {
          question: "Who was the first recipient of the Param Vir Chakra?",
          answer: "Major Somnath Sharma (4 Kumaon) for the Battle of Badgam in 1947."
        },
        {
          question: "Why was the defence of Badgam crucial on 3 November 1947?",
          answer: "It prevented Pakistani tribal raiders from capturing the Srinagar Airfield, which was the only aerial lifeline to the Kashmir Valley."
        }
      ]
    },
    chapters: [
      {
        chapterNumber: 1,
        title: "A Family of Warriors",
        location: "Kangra, Himachal Pradesh",
        year: "1923 - 1942",
        summary: "Born into a distinguished military lineage where service to the armed forces was a sacred ancestral calling.",
        narrative: [
          "Somnath Sharma was born into a martial family. His father, Major General Amar Nath Sharma, was the first Director General of the Armed Forces Medical Services.",
          "His maternal uncle, Captain K.D. Vasudeva, had fallen heroically in Malaya during World War II, defending his bridge position.",
          "Somnath attended Prince of Wales Royal Military College (now RIMC) in Dehradun and was commissioned into the 8th Battalion, 19th Hyderabad Regiment (later 4 Kumaon) in February 1942."
        ],
        keyQuote: "Duty is sacred; bravery is in our blood.",
        examHighlight: "RIMC Dehradun has produced numerous gallantry awardees including Maj Somnath Sharma."
      },
      {
        chapterNumber: 2,
        title: "The Battle of Badgam",
        location: "Badgam, 9 miles south of Srinagar",
        coordinates: "34.0200° N, 74.7200° E",
        year: "3 November 1947",
        summary: "Outnumbered seven to one, Major Sharma organized the defence of Badgam to protect Srinagar Airfield.",
        narrative: [
          "On 3 November 1947, Major Sharma's D Company of 4 Kumaon was deployed on patrol duty at Badgam. At 1430 hours, an enemy force of over 700 heavily armed tribal raiders surrounded their position from three sides.",
          "With his left hand in a plaster cast, Major Sharma ran along the trenches, personally distributing ammunition and directing mortar fire.",
          "Knowing that if Badgam fell, Srinagar airfield would be lost within hours, he refused to withdraw."
        ],
        keyQuote: "The enemies are only 50 yards from us. We are heavily outnumbered. We are under devastating fire. I shall not withdraw an inch but will fight to our last man and our last round.",
        examHighlight: "The famous 'Last Man, Last Round' transmission was sent to Col Harbaksh Singh at Brigade HQ."
      },
      {
        chapterNumber: 3,
        title: "The Supreme Stand and The First PVC",
        location: "Badgam ridge",
        year: "3 November 1947 (1700 hours)",
        summary: "A mortar shell landed on his ammunition depot, sealing his martyrdom and preserving India's gateway to Kashmir.",
        narrative: [
          "While loading a light machine gun for his gunner, a mortar shell struck the ammunition stockpile near Major Sharma, killing him instantly alongside his subedar.",
          "His company held the position for over six hours, inflicting heavy casualties and delaying the enemy advance until Indian Spitfire fighters and 1 Punjab reinforcements arrived.",
          "When the Param Vir Chakra was instituted on 26 January 1950, Major Somnath Sharma was deservedly named its inaugural recipient."
        ],
        keyQuote: "We shall not give up Srinagar.",
        examHighlight: "Param Vir Chakra was designed by Savitri Khanolkar (born Eve Yvonne Maday de Maros)."
      }
    ]
  },
  {
    id: "arun-khetarpal",
    name: "Second Lieutenant Arun Khetarpal",
    hindiName: "सेकंड लेफ्टिनेंट अरुण खेत्रपाल",
    rank: "Second Lieutenant",
    service: "Army",
    regimentUnit: "17 Poona Horse",
    conflict: "Indo-Pakistani War of 1971",
    conflictYear: "1971",
    gallantryAward: "Param Vir Chakra",
    posthumous: true,
    mottoOrCallsign: "Famagusta (Centurion Tank)",
    hometown: "Pune, Maharashtra / Delhi",
    bornDate: "14 October 1950",
    martyrdomDate: "16 December 1971",
    shortBio: "At just 21 years of age, 2/Lt Arun Khetarpal displayed breathtaking heroism during the Battle of Basantar in the 1971 War. When ordered to abandon his burning Centurion tank 'Famagusta', he refused and single-handedly destroyed multiple Pakistani Patton tanks before succumbing.",
    portraitPlaceholderBg: "from-blue-900 to-slate-900",
    examFacts: {
      rankAtSacrifice: "Second Lieutenant (Youngest PVC recipient)",
      unit: "17 Poona Horse (Armoured Corps)",
      operation: "Battle of Basantar (Shakargarh Bulge)",
      conflict: "1971 Indo-Pak War (Western Front)",
      keyPeakOrSector: "Basantar River Bridgehead, Jarpal",
      awardCitationDate: "1971 (Posthumous)",
      notableTrivia: [
        "Youngest officer ever to be awarded the Param Vir Chakra at the age of 21.",
        "Commended from the National Defence Academy (NDA) 38th Course (Foxtrot Squadron).",
        "Commanded Centurion Mk 7 Tank named 'Famagusta'.",
        "His immortal refusal to his squadron commander: 'No Sir, I will not abandon my tank. My gun is still working and I will get these bastards.'"
      ],
      potentialExamQuestions: [
        {
          question: "Who is the youngest recipient of the Param Vir Chakra?",
          answer: "Second Lieutenant Arun Khetarpal (aged 21) for the Battle of Basantar, 1971."
        },
        {
          question: "Which armoured regiment did Arun Khetarpal belong to?",
          answer: "17 Poona Horse."
        },
        {
          question: "What was the name of the Centurion tank commanded by 2/Lt Arun Khetarpal?",
          answer: "Famagusta."
        }
      ]
    },
    chapters: [
      {
        chapterNumber: 1,
        title: "The Gold Medalist at NDA",
        location: "Khadakwasla, Pune",
        year: "1967 - 1971",
        summary: "Cadet Captain at the National Defence Academy, imbued with exceptional equestrian skill and tactical fire discipline.",
        narrative: [
          "Arun Khetarpal was born into a family with deep military roots in Sargodha. His father was Brigadier M.L. Khetarpal of the Corps of Engineers.",
          "At NDA Khadakwasla, Arun was Battalion Cadet Adjutant of the 38th Course. He was commissioned into the elite 17 Poona Horse in June 1971.",
          "When war broke out in December 1971, he was barely six months into service, eager to prove his mettle at the controls of the heavy Centurion tank."
        ],
        keyQuote: "The honour of the regiment is in my keeping.",
        examHighlight: "17 Poona Horse motto: 'Rann Banka Rathore'."
      },
      {
        chapterNumber: 2,
        title: "The Battle of Basantar",
        location: "Basantar River, Shakargarh sector",
        coordinates: "32.2500° N, 75.0500° E",
        year: "16 December 1971",
        summary: "The Pakistani 8th Armoured Brigade launches a ferocious counter-attack against Indian troops defending the bridgehead.",
        narrative: [
          "On the morning of 16 December, the enemy launched a massive counter-attack with Patton tanks against the Indian bridgehead across the Basantar river at Jarpal.",
          "Outnumbered, B Squadron of 17 Poona Horse called for urgent reinforcement. 2/Lt Khetarpal, commanding the tanks of 'A' Squadron, charged across the minefield under heavy artillery fire to assist.",
          "He engaged the advancing Patton tanks in a vicious close-range duel, scoring direct hits and halting the initial assault."
        ],
        keyQuote: "No Sir, I will not abandon my tank. My gun is still functioning and I will get these bastards.",
        examHighlight: "The Battle of Basantar was one of the largest tank battles fought on the subcontinent since World War II."
      },
      {
        chapterNumber: 3,
        title: "The Duel of Famagusta",
        location: "Jarpal, Shakargarh",
        year: "16 December 1971 (1015 hours)",
        summary: "Though his tank caught fire, Khetarpal scored a fatal hit on the enemy squadron commander's tank before a final shell struck Famagusta.",
        narrative: [
          "A shell penetrated Famagusta's armor, setting the tank ablaze and severely injuring Arun in the leg. When ordered by his commanding officer to bail out, he stubbornly refused.",
          "Spotting the Pakistani squadron commander’s tank less than 100 meters away, Khetarpal fired his main 105mm gun and blew the Patton apart.",
          "At that exact split second, a counter shell pierced Famagusta's cupola, killing the young hero instantly. The enemy tank assault broke and withdrew."
        ],
        keyQuote: "Famagusta held the line.",
        examHighlight: "The Pakistani tank commander he eliminated was Major Khawaja Mohammad Nasir, who later praised Arun Khetarpal's unmatched courage."
      }
    ]
  },
  {
    id: "bana-singh",
    name: "Subedar Major (Honorary Captain) Bana Singh",
    hindiName: "सूबेदार मेजर बाना सिंह",
    rank: "Naib Subedar (later Subedar Major & Hon. Captain)",
    service: "Army",
    regimentUnit: "8 Jammu & Kashmir Light Infantry (8 JAK LI)",
    conflict: "Operation Meghdoot (Siachen Glacier)",
    conflictYear: "1987",
    gallantryAward: "Param Vir Chakra",
    posthumous: false,
    mottoOrCallsign: "Conqueror of Quaid Post (Bana Top)",
    hometown: "Kadyal, R.S. Pura, Jammu & Kashmir",
    bornDate: "6 January 1949",
    martyrdomDate: "Living Legend",
    shortBio: "Subedar Major Bana Singh scaled a 1,500-foot sheer ice wall at 21,153 feet in blizzards of minus 50°C during Operation Rajiv to capture the impregnable Pakistani 'Quaid Post' in Siachen. The post was renamed 'Bana Top' in his honor.",
    portraitPlaceholderBg: "from-cyan-900 to-slate-900",
    examFacts: {
      rankAtSacrifice: "Naib Subedar",
      unit: "8 JAK LI (Jammu and Kashmir Light Infantry)",
      operation: "Operation Rajiv (part of Operation Meghdoot)",
      conflict: "Siachen Conflict, 1987",
      keyPeakOrSector: "Quaid Post (renamed Bana Top), Saltoro Ridge at 21,153 feet",
      awardCitationDate: "26 January 1988",
      notableTrivia: [
        "Highest battlefield hand-to-hand combat action in modern military history (21,153 ft).",
        "Only living recipient of the Param Vir Chakra alongside Sanjay Kumar and Yogendra Singh Yadav.",
        "The Pakistani post was named after Muhammad Ali Jinnah ('Quaid-e-Azam'); capturing it permanently secured the Saltoro Ridge for India.",
        "Climbed an 80-degree ice wall using ice axes without fixed ropes in blizzard conditions."
      ],
      potentialExamQuestions: [
        {
          question: "Which military post at Siachen Glacier was captured by Bana Singh and renamed 'Bana Top'?",
          answer: "Quaid Post on the Saltoro Ridge."
        },
        {
          question: "Under which specific military operation did Naib Subedar Bana Singh capture the post in 1987?",
          answer: "Operation Rajiv (named after 2/Lt Rajiv Pande)."
        },
        {
          question: "What is the altitude of Bana Top in the Siachen Glacier?",
          answer: "21,153 feet (6,447 meters)."
        }
      ]
    },
    chapters: [
      {
        chapterNumber: 1,
        title: "The Fortress in the Clouds",
        location: "Saltoro Ridge, Siachen Glacier",
        coordinates: "35.5333° N, 76.8500° E",
        year: "May - June 1987",
        summary: "The Pakistani Army captures a menacing peak dominating Indian positions on Bilafond La pass.",
        narrative: [
          "In early 1987, Pakistani forces secretly occupied a 21,153-foot peak dominating the Saltoro Ridge, named 'Quaid Post'. From this eagles-nest, they could direct artillery fire on Indian helicopter supply drops and forward camps.",
          "An earlier Indian assault led by 2nd Lieutenant Rajiv Pande had been wiped out by enemy machine-gun fire, with nine soldiers laying down their lives.",
          "A second task force named 'Operation Rajiv' was formed under Major Virendra Singh, with Naib Subedar Bana Singh volunteering to lead the final assault."
        ],
        keyQuote: "We will plant the tricolour on that peak or we will not return.",
        examHighlight: "Operation Meghdoot was launched on 13 April 1984 under Lt Gen P.N. Hoon to preempt Pakistani occupation of Siachen."
      },
      {
        chapterNumber: 2,
        title: "Scaling the Vertical Ice Wall",
        location: "Bana Ridge, 20,000+ ft",
        year: "26 June 1987",
        summary: "Under zero visibility and minus 50°C, a 5-man assault party ascents where the enemy considered approach impossible.",
        narrative: [
          "Bana Singh and his four men—Chuni Lal, Laxman Das, Om Raj, and Bihari Lal—decided on a route the enemy deemed unassailable: a vertical 1,500-foot ice wall on the sheer southern face.",
          "They climbed in freezing blizzards, with hypothermia gnawing at their fingers and oxygen levels at barely one-third of sea level.",
          "Reaching the summit lip undetected, they closed within bayonet range of the enemy bunker."
        ],
        keyQuote: "In that freezing cold, the warmth of the motherland kept our blood boiling.",
        examHighlight: "Naik (later Subedar) Chuni Lal who climbed with Bana Singh was later awarded the Vir Chakra, Sena Medal, and Ashoka Chakra (posthumous)."
      },
      {
        chapterNumber: 3,
        title: "The Storming of Bana Top",
        location: "Quaid Post Summit (21,153 ft)",
        year: "26 June 1987 (1700 hours)",
        summary: "Lobbing grenades through the bunker roof and engaging in hand-to-hand bayonet combat.",
        narrative: [
          "Bana Singh quietly crawled to the rooftop of the fortified fiberglass bunker, pulled the pin on a grenade, and tossed it through the ventilation chute.",
          "He then charged inside with bayonets fixed, neutralizing the remaining Pakistani Special Services Group (SSG) commandos.",
          "By dusk, the Indian tricolour was flying at 21,153 feet. Army Commander Lt Gen B.C. Nanda ordered the post to be permanently christened 'Bana Top'."
        ],
        keyQuote: "Bharat Mata Ki Jai!",
        examHighlight: "Capturing Bana Top secured India's strategic control of the Siachen Glacier, which continues to this day."
      }
    ]
  },
  {
    id: "nirmal-jit-sekhon",
    name: "Flying Officer Nirmal Jit Singh Sekhon",
    hindiName: "फ्लाइंग ऑफिसर निर्मल जीत सिंह सेखों",
    rank: "Flying Officer",
    service: "Air Force",
    regimentUnit: "No. 18 Squadron 'Flying Bullets'",
    conflict: "Indo-Pakistani War of 1971",
    conflictYear: "1971",
    gallantryAward: "Param Vir Chakra",
    posthumous: true,
    mottoOrCallsign: "Gnat 'Sabre Slayer' Pilot",
    hometown: "Isewal, Ludhiana, Punjab",
    bornDate: "17 July 1943",
    martyrdomDate: "14 December 1971",
    shortBio: "The only Indian Air Force officer to receive the Param Vir Chakra. During the 1971 war, Flying Officer Sekhon single-handedly took off in his Folland Gnat while Srinagar airfield was being strafed by six Pakistani Sabre jets, shooting down two enemy aircraft before his plane crashed.",
    portraitPlaceholderBg: "from-sky-950 to-indigo-950",
    examFacts: {
      rankAtSacrifice: "Flying Officer",
      unit: "No. 18 Squadron IAF ('Flying Bullets')",
      operation: "1971 Indo-Pak Air War (Western Theatre)",
      conflict: "1971 War",
      keyPeakOrSector: "Srinagar Air Base, Kashmir Valley",
      awardCitationDate: "1972 (Posthumous)",
      notableTrivia: [
        "Sole Indian Air Force recipient of the Param Vir Chakra to date.",
        "Flew the indigenous license-built HAL Folland Gnat, popularly hailed as the 'Sabre Slayer'.",
        "Scored hits against 2 PAF F-86 Sabres while completely outnumbered 1 against 6.",
        "His immortal last radio transmission: 'I am on the runway... I am taking off... I am in the chase.'"
      ],
      potentialExamQuestions: [
        {
          question: "Who is the only Indian Air Force personnel to be awarded the Param Vir Chakra?",
          answer: "Flying Officer Nirmal Jit Singh Sekhon."
        },
        {
          question: "Which fighter aircraft did Nirmal Jit Singh Sekhon fly during the 1971 air defence of Srinagar?",
          answer: "Folland Gnat (HAL Gnat)."
        },
        {
          question: "Which IAF squadron was Flying Officer Sekhon part of?",
          answer: "No. 18 Squadron ('Flying Bullets')."
        }
      ]
    },
    chapters: [
      {
        chapterNumber: 1,
        title: "The Wings of Ludhiana",
        location: "Isewal, Ludhiana & AFA Hyderabad",
        year: "1943 - 1967",
        summary: "Inspired by his father Warrant Officer Tarlochan Singh Sekhon, Nirmal earned his IAF pilot wings.",
        narrative: [
          "Nirmal was born in Isewal village, Ludhiana. With his father serving as a flight engineer in the IAF, aviation coursed through his veins from childhood.",
          "He was commissioned into the Indian Air Force on 4 June 1967 as a fighter pilot and posted to No. 18 Squadron, stationed in Srinagar to defend the Kashmir valley.",
          "Piloting the tiny, ultra-nimble subsonic Folland Gnat, Sekhon mastered low-level dogfights over mountainous terrain."
        ],
        keyQuote: "The skies are the limit for a fighter pilot.",
        examHighlight: "No. 18 Squadron IAF is historically known as 'Flying Bullets'."
      },
      {
        chapterNumber: 2,
        title: "The Ambush of Srinagar Airfield",
        location: "Srinagar Airfield",
        coordinates: "33.9870° N, 74.7740° E",
        year: "14 December 1971 (0730 hours)",
        summary: "Six PAF F-86 Sabre jets strike Srinagar; Sekhon scrambles his Gnat down the bomb-cratered runway.",
        narrative: [
          "On the morning of 14 December 1971, a wave of six Pakistan Air Force F-86 Sabres swooped down on Srinagar airfield, dropping bombs and strafing the runway.",
          "Flying Officer Sekhon and Flight Lieutenant Ghumman were on alert status. Disregarding the falling bombs and exploding tarmac, Sekhon rolled his Gnat down the runway and lifted off into the middle of the enemy formation.",
          "He immediately engaged two Sabres, diving behind them and firing bursts from his 30mm Aden cannons."
        ],
        keyQuote: "I am taking off! I have two Sabres in my sight!",
        examHighlight: "The Folland Gnat earned international renown for besting larger supersonic fighters due to high maneuverability."
      },
      {
        chapterNumber: 3,
        title: "One Against Six: The Final Dogfight",
        location: "Skies over Badgam & Srinagar",
        year: "14 December 1971 (0800 hours)",
        summary: "Downing one Sabre and setting another ablaze before his own controls failed over the valley.",
        narrative: [
          "Despite being attacked from behind by multiple Sabres, Sekhon maneuvered with dazzling agility. He scored direct cannon strikes on the lead Sabre, forcing it to smoke and ditch into the valley, and damaged a second.",
          "Under concentrated fire from three remaining Sabres, Sekhon's Gnat was eventually hit. His rudder controls jammed, and the aircraft began to spiral downward.",
          "His parachute failed to deploy in time at low altitude, and the gallant aviator crashed into the snow near Badgam. His valor saved Srinagar airfield from complete destruction."
        ],
        keyQuote: "I have hit the Sabre! The bird is going down!",
        examHighlight: "Pakistani PAF flight leader Wing Commander Salim Mirza later publicly acknowledged Sekhon's superhuman courage in official accounts."
      }
    ]
  },
  {
    id: "mohit-sharma",
    name: "Major Mohit Sharma",
    hindiName: "मेजर मोहित शर्मा",
    rank: "Major",
    service: "Army",
    regimentUnit: "1 Para (Special Forces)",
    conflict: "Kupwara Counter-Insurgency",
    conflictYear: "2009",
    gallantryAward: "Ashoka Chakra",
    posthumous: true,
    mottoOrCallsign: "Iftikhar Bhatt (Undercover Identity)",
    hometown: "Rohtak, Haryana / Ghaziabad, UP",
    bornDate: "13 January 1978",
    martyrdomDate: "21 March 2009",
    shortBio: "An elite 1 Para Special Forces officer who operated deep undercover under the alias 'Iftikhar Bhatt' inside terrorist ranks. In March 2009, he eliminated four top terrorists in the Hafruda forests of Kupwara while rescuing two critically wounded commandos before laying down his life.",
    portraitPlaceholderBg: "from-emerald-950 to-stone-900",
    examFacts: {
      rankAtSacrifice: "Major",
      unit: "1 Para (Special Forces) — 'Red Devils'",
      operation: "Op Hafruda Forest, Kupwara Sector",
      conflict: "Counter-Terrorism Operations, Jammu & Kashmir",
      keyPeakOrSector: "Hafruda Forest, Kupwara",
      awardCitationDate: "26 January 2010 (Posthumous Ashoka Chakra)",
      notableTrivia: [
        "Recipient of both the Sena Medal (Gallantry) in 2004 and the Ashoka Chakra in 2010.",
        "Lived undercover for months disguised as 'Iftikhar Bhatt' with terrorist organizations in the Kashmir valley to gather strategic intelligence.",
        "Left the prestigious Delhi College of Engineering (DCE) to join the National Defence Academy.",
        "Rescued his two wounded SF buddies before charging alone into point-blank terrorist fire."
      ],
      potentialExamQuestions: [
        {
          question: "Which Special Forces unit did Ashoka Chakra recipient Major Mohit Sharma belong to?",
          answer: "1 Para (Special Forces)."
        },
        {
          question: "Where did Major Mohit Sharma perform his supreme sacrifice in March 2009?",
          answer: "Hafruda Forest, Kupwara district, Jammu & Kashmir."
        }
      ]
    },
    chapters: [
      {
        chapterNumber: 1,
        title: "The Scholar Who Chose The Maroon Beret",
        location: "Ghaziabad & NDA Khadakwasla",
        year: "1995 - 1999",
        summary: "Abandoning engineering at DCE to answer the call of the armed forces and earning the coveted Balidan badge.",
        narrative: [
          "Mohit Sharma was an academically brilliant student who secured admission into Delhi College of Engineering. However, his heart was set on the armed forces.",
          "He cleared the NDA exam and joined the 95th Course. After commissioning into 5 Madras, his passion for extreme challenges led him to volunteer for the grueling Special Forces probation.",
          "He was inducted into the elite 1 Para SF, donning the coveted Maroon Beret and Balidan badge."
        ],
        keyQuote: "Men apart, every man an emperor.",
        examHighlight: "1 Para SF is the oldest airborne unit in the Indian Army, dating back to 1761."
      },
      {
        chapterNumber: 2,
        title: "The Undercover Legend: 'Iftikhar Bhatt'",
        location: "Shopian & South Kashmir",
        year: "2004",
        summary: "Infiltrating terrorist networks under deep cover to dismantle their command infrastructure from within.",
        narrative: [
          "Major Mohit Sharma grew a long beard, perfected the Kashmiri accent, and adopted the persona of 'Iftikhar Bhatt'.",
          "He met top Hizbul Mujahideen commanders in clandestine safehouses, posing as an operative seeking arms and support.",
          "At the right moment, he neutralized the commanders and handed vital communication ciphers to military intelligence, earning him the Sena Medal (Gallantry)."
        ],
        keyQuote: "The shadow of a commando falls where the enemy least expects it.",
        examHighlight: "Sena Medal is awarded for individual acts of exceptional devotion to duty or courage in the Army."
      },
      {
        chapterNumber: 3,
        title: "The Battle of Hafruda Forest",
        location: "Hafruda Dense Jungle, Kupwara",
        coordinates: "34.4100° N, 74.2300° E",
        year: "21 March 2009",
        summary: "Surrounded by heavily armed foreign terrorists, Major Sharma saves his squad and eliminates four terrorists.",
        narrative: [
          "Leading a 1 Para SF tracking team in the snow-blanketed Hafruda forest, Major Sharma walked into a close-range ambush laid by infiltrators.",
          "When two of his comrades fell seriously wounded, Mohit crawled forward under blistering automatic fire and pulled both into safe cover.",
          "Though hit in the chest, he charged into the terrorist hideout, killing two in close-quarter battle and two more with grenades before breathing his last."
        ],
        keyQuote: "Para Commandos never leave a brother behind.",
        examHighlight: "The Ashoka Chakra is India's highest peacetime gallantry award, equivalent to the Param Vir Chakra."
      }
    ]
  },
  {
    id: "sandeep-unnikrishnan",
    name: "Major Sandeep Unnikrishnan",
    hindiName: "मेजर संदीप उन्नीकृष्णन",
    rank: "Major",
    service: "Army",
    regimentUnit: "51 Special Action Group (SAG), National Security Guard (Deputed from 7 Bihar)",
    conflict: "Operation Black Tornado (26/11 Mumbai Attacks)",
    conflictYear: "2008",
    gallantryAward: "Ashoka Chakra",
    posthumous: true,
    mottoOrCallsign: "Commander, 51 SAG NSG",
    hometown: "Bengaluru, Karnataka / Kozhikode, Kerala",
    bornDate: "15 March 1977",
    martyrdomDate: "28 November 2008",
    shortBio: "Leading the NSG commandos inside the terror-stricken Taj Mahal Palace Hotel during the 26/11 Mumbai terror attacks, Major Sandeep Unnikrishnan saved 14 hostages and his injured buddy before charging alone against the barricaded Lashkar-e-Taiba terrorists.",
    portraitPlaceholderBg: "from-amber-950 to-neutral-900",
    examFacts: {
      rankAtSacrifice: "Major",
      unit: "51 SAG, National Security Guard (Parent unit: 7 Bihar)",
      operation: "Operation Black Tornado (26/11 Mumbai Terror Attacks)",
      conflict: "26/11 Mumbai Counter-Terrorism",
      keyPeakOrSector: "Taj Mahal Palace Hotel, Mumbai",
      awardCitationDate: "26 January 2009 (Posthumous Ashoka Chakra)",
      notableTrivia: [
        "National Security Guard (NSG) 51 SAG team commander.",
        "Saved 14 trapped guests from the burning floors of the Taj Hotel.",
        "His final words to his commandos: 'Do not come up, I will handle them.'",
        "Commissioned into 7 Bihar regiment in June 1999 from IMA Dehradun."
      ],
      potentialExamQuestions: [
        {
          question: "What was the code name of the NSG operation launched during the 26/11 Mumbai attacks?",
          answer: "Operation Black Tornado."
        },
        {
          question: "Which NSG group was Major Sandeep Unnikrishnan part of?",
          answer: "51 Special Action Group (51 SAG)."
        }
      ]
    },
    chapters: [
      {
        chapterNumber: 1,
        title: "The Boy with the Tricolour in His Heart",
        location: "Bengaluru, Karnataka",
        year: "1977 - 1999",
        summary: "Growing up in Bengaluru with a singular lifelong dream of commanding Indian Army soldiers.",
        narrative: [
          "Sandeep was the only son of K. Unnikrishnan, a retired ISRO officer, and Dhanalakshmi. From childhood, he was obsessed with military books and uniforms.",
          "He graduated from the Frank Anthony Public School in Bengaluru and entered the National Defence Academy in 1995 (Oscar Squadron).",
          "Commissioned into the 7th Battalion of the Bihar Regiment, he served in the Kargil War sector, Siachen, and counter-insurgency sectors with distinction."
        ],
        keyQuote: "Life should be big, not necessarily long.",
        examHighlight: "7 Bihar motto: 'Karam Hi Dharam' (Work is Worship)."
      },
      {
        chapterNumber: 2,
        title: "Operation Black Tornado: The Siege of The Taj",
        location: "The Taj Mahal Palace, Colaba, Mumbai",
        coordinates: "18.9217° N, 72.8333° E",
        year: "27 - 28 November 2008",
        summary: "NSG Black Cats enter the labyrinthine, burning corridors of the Taj Hotel to flush out suicide terrorists.",
        narrative: [
          "On the night of 26 November 2008, ten Pakistani Lashkar-e-Taiba terrorists struck Mumbai. Major Sandeep Unnikrishnan led the 51 SAG team inside the iconic Taj Hotel.",
          "The terrorists had set carpets on fire, created barricades, and held multiple civilian hostages across the 400 rooms.",
          "Sandeep broke into multiple suites on the 3rd and 4th floors, personally leading 14 terrified civilian guests down the service stairs to safety."
        ],
        keyQuote: "Black Cats! Room by room, floor by floor, clear them out!",
        examHighlight: "National Security Guard (NSG) was raised in 1984 under the Ministry of Home Affairs following Operation Blue Star."
      },
      {
        chapterNumber: 3,
        title: "The Final Stand on the 6th Floor",
        location: "6th Floor Palm Lounge, Taj Hotel",
        year: "28 November 2008",
        summary: "When his comrade Commando Sunil Yadav was shot, Sandeep evacuated him and charged alone to protect his unit.",
        narrative: [
          "Reaching the central staircase near the Palm Lounge, Commando Sunil Kumar Yadav was hit by a burst of AK-47 fire and collapsed.",
          "Major Sandeep engaged the terrorists in heavy return fire, dragging Yadav to safety. Seeing the terrorists attempt to corner his team from above, he ordered: 'Do not come up, I will handle them.'",
          "He pursued the terrorists up the staircase single-handedly, firing until his ammunition was exhausted and taking multiple bullet wounds. His heroic diversion allowed his commandos to encircle and eliminate the terrorists."
        ],
        keyQuote: "Do not come up, I will handle them.",
        examHighlight: "Major Sandeep Unnikrishnan was awarded the Ashoka Chakra on Republic Day 2009."
      }
    ]
  },
  {
    id: "jaswant-singh-rawat",
    name: "Rifleman Jaswant Singh Rawat",
    hindiName: "राइफलमैन जसवंत सिंह रावत",
    rank: "Rifleman (Honorary Captain posthumously)",
    service: "Army",
    regimentUnit: "4 Garhwal Rifles",
    conflict: "Sino-Indian War of 1962",
    conflictYear: "1962",
    gallantryAward: "Maha Vir Chakra",
    posthumous: true,
    mottoOrCallsign: "The Hero of Nuranang / 'Baba Jaswant Singh'",
    hometown: "Baryun, Pauri Garhwal, Uttarakhand",
    bornDate: "19 August 1941",
    martyrdomDate: "17 November 1962",
    shortBio: "During the 1962 Sino-Indian War at the Battle of Nuranang, Rifleman Jaswant Singh Rawat held off the Chinese People's Liberation Army for 72 hours almost single-handedly by running across three bunkers to fire different rifles, creating the illusion of a full company.",
    portraitPlaceholderBg: "from-amber-900 to-emerald-950",
    examFacts: {
      rankAtSacrifice: "Rifleman",
      unit: "4 Garhwal Rifles",
      operation: "Battle of Nuranang (NEFA / Arunachal Pradesh)",
      conflict: "1962 Sino-Indian War",
      keyPeakOrSector: "Nuranang Pass / Sela Pass, Tawang",
      awardCitationDate: "1962 (Maha Vir Chakra)",
      notableTrivia: [
        "Held off the PLA for 72 hours, inflicting over 300 enemy casualties.",
        "Helped by two Monpa tribal girls named Sura and Noora who brought him ammunition.",
        "Still treated as a serving soldier by the Indian Army; receives promotions, leave, and his shoes are polished every morning at Jaswant Garh.",
        "Posthumously promoted all the way to Honorary Captain."
      ],
      potentialExamQuestions: [
        {
          question: "Where is the famous Jaswant Garh war memorial located?",
          answer: "Near Sela Pass, Tawang district, Arunachal Pradesh."
        },
        {
          question: "Which battle did Rifleman Jaswant Singh Rawat fight in during the 1962 War?",
          answer: "Battle of Nuranang (4 Garhwal Rifles)."
        }
      ]
    },
    chapters: [
      {
        chapterNumber: 1,
        title: "The Brave Son of Garhwal",
        location: "Pauri Garhwal, Uttarakhand",
        year: "1941 - 1960",
        summary: "Enlisting in the legendary 4th Battalion of the Garhwal Rifles.",
        narrative: [
          "Jaswant Singh was born in the rugged hills of Pauri Garhwal. At age 19, he enlisted in the Garhwal Rifles, steeped in the martial traditions of Badri Vishal Lal.",
          "In late 1962, as Chinese forces invaded the North-East Frontier Agency (NEFA, now Arunachal Pradesh), 4 Garhwal Rifles was rushed to defend Nuranang, just east of Sela Pass."
        ],
        keyQuote: "Badri Vishal Lal Ki Jai!",
        examHighlight: "Garhwal Rifles battle cry: 'Bol Badri Vishal Lal Ki Jai'."
      },
      {
        chapterNumber: 2,
        title: "The 72-Hour Stand at Nuranang",
        location: "Nuranang Gorge, Tawang",
        coordinates: "27.5500° N, 92.0100° E",
        year: "17 November 1962",
        summary: "Running between three bunkers, creating the illusion of an entire battalion defending the gorge.",
        narrative: [
          "When Chinese medium machine guns pinned down his company, Jaswant and Lance Naik Trilok Singh Negi crawled forward to silence the enemy gun nest, seizing the Chinese machine gun.",
          "When order for tactical withdrawal was issued, Jaswant chose to stay behind. Assisted by local Monpa sisters Sura and Noora, he set up rifles in three separate bunkers and ran frantically between them, firing in bursts.",
          "For three days and nights, the Chinese commanders believed a full infantry company was defending the ridge, delaying their advance by 72 vital hours."
        ],
        keyQuote: "Not an inch of our soil shall be surrendered without a fight.",
        examHighlight: "The Battle of Nuranang is cited as one of the few decisive tactical stands in the 1962 war."
      },
      {
        chapterNumber: 3,
        title: "The Legend of Jaswant Garh",
        location: "Jaswant Garh, Arunachal Pradesh",
        year: "1962 - Present",
        summary: "The Chinese beheaded him in fury, but later returned his bronze bust in deep admiration of his valor.",
        narrative: [
          "When the Chinese discovered that a single soldier had delayed an entire division, their commander was so awed by his courage that he returned his severed head alongside a bronze bust.",
          "The Indian Army built the Jaswant Garh memorial at the exact battle site. To this day, a guard of honour is mounted 24/7, his bed is made, and his uniforms are ironed daily by troops passing through Sela Pass."
        ],
        keyQuote: "A guardian spirit watches over the snowy peaks of Arunachal.",
        examHighlight: "Maha Vir Chakra is the second-highest wartime military decoration in India."
      }
    ]
  }
];

export interface PVCRecipient {
  number: number;
  name: string;
  rank: string;
  unit: string;
  conflict: string;
  year: number;
  posthumous: boolean;
  slug?: string;
  briefCitation: string;
}

export const ALL_21_PVC_RECIPIENTS: PVCRecipient[] = [
  {
    number: 1,
    name: "Major Somnath Sharma",
    rank: "Major",
    unit: "4 Kumaon",
    conflict: "Indo-Pakistani War 1947–48 (Battle of Badgam)",
    year: 1947,
    posthumous: true,
    slug: "somnath-sharma",
    briefCitation: "Saved Srinagar Airfield despite broken arm and being outnumbered 1:7 by raiders."
  },
  {
    number: 2,
    name: "Naik Jadu Nath Singh",
    rank: "Naik",
    unit: "1 Rajput",
    conflict: "Indo-Pakistani War 1947–48 (Tain Dhar, Naushera)",
    year: 1948,
    posthumous: true,
    briefCitation: "Defended forward post at Tain Dhar single-handedly after all his men fell wounded."
  },
  {
    number: 3,
    name: "Second Lieutenant Rama Raghoba Rane",
    rank: "2nd Lieutenant",
    unit: "Bombay Sappers / Corps of Engineers",
    conflict: "Indo-Pakistani War 1947–48 (Naushera-Rajouri road)",
    year: 1948,
    posthumous: false,
    briefCitation: "Cleared minefields and road blocks under continuous enemy shelling to advance Indian tanks."
  },
  {
    number: 4,
    name: "Company Havildar Major Piru Singh Shekhawat",
    rank: "CHM",
    unit: "6 Rajputana Rifles",
    conflict: "Indo-Pakistani War 1947–48 (Battle of Darapari, Tithwal)",
    year: 1948,
    posthumous: true,
    briefCitation: "Charged single-handedly through heavy machine gun fire to wipe out two enemy bunkers."
  },
  {
    number: 5,
    name: "Lance Naik Karam Singh",
    rank: "Lance Naik",
    unit: "1 Sikh",
    conflict: "Indo-Pakistani War 1947–48 (Battle of Richhmar Gali, Tithwal)",
    year: 1948,
    posthumous: false,
    briefCitation: "Fought off 8 separate enemy assaults while wounded, saving the strategic outpost."
  },
  {
    number: 6,
    name: "Captain Gurbachan Singh Salaria",
    rank: "Captain",
    unit: "3/1 Gorkha Rifles",
    conflict: "Congo Crisis (UN Peacekeeping Operation)",
    year: 1961,
    posthumous: true,
    briefCitation: "Led a fierce bayonet charge against 150 Katangese rebels in Elizabethville, Congo."
  },
  {
    number: 7,
    name: "Major Dhan Singh Thapa",
    rank: "Major",
    unit: "1/8 Gorkha Rifles",
    conflict: "Sino-Indian War 1962 (Sirijap, Pangong Tso)",
    year: 1962,
    posthumous: false,
    briefCitation: "Fought off three waves of Chinese assaults at Sirijap; captured as POW and survived."
  },
  {
    number: 8,
    name: "Subedar Joginder Singh",
    rank: "Subedar",
    unit: "1 Sikh",
    conflict: "Sino-Indian War 1962 (Tongpen La, Bum La)",
    year: 1962,
    posthumous: true,
    briefCitation: "Held Bum La axis against overwhelming Chinese forces, fixing bayonets in final countercharge."
  },
  {
    number: 9,
    name: "Major Shaitan Singh",
    rank: "Major",
    unit: "13 Kumaon (Charlie Company)",
    conflict: "Sino-Indian War 1962 (Battle of Rezang La, Chushul)",
    year: 1962,
    posthumous: true,
    briefCitation: "Commanded 120 brave Ahirs at Rezang La; wiped out over 1,000 Chinese attackers at 16,000 ft."
  },
  {
    number: 10,
    name: "Company Quarter Master Havildar Abdul Hamid",
    rank: "CQMH",
    unit: "4 Grenadiers",
    conflict: "Indo-Pakistani War 1965 (Battle of Asal Uttar)",
    year: 1965,
    posthumous: true,
    briefCitation: "Destroyed 7 Pakistani Patton tanks with his jeep-mounted RCL gun at Patton Nagar."
  },
  {
    number: 11,
    name: "Lieutenant Colonel Ardeshir Burzorji Tarapore",
    rank: "Lt Colonel",
    unit: "The Poona Horse (17 Horse)",
    conflict: "Indo-Pakistani War 1965 (Battle of Chawinda)",
    year: 1965,
    posthumous: true,
    briefCitation: "Commanded tank regiment despite severe burns, destroying sixty Pakistani tanks."
  },
  {
    number: 12,
    name: "Lance Naik Albert Ekka",
    rank: "Lance Naik",
    unit: "14 Guards",
    conflict: "Indo-Pakistani War 1971 (Battle of Gangasagar)",
    year: 1971,
    posthumous: true,
    briefCitation: "Silenced two fortified enemy machine-gun bunkers, paving the way for the liberation of Agartala."
  },
  {
    number: 13,
    name: "Flying Officer Nirmal Jit Singh Sekhon",
    rank: "Flying Officer",
    unit: "No. 18 Squadron IAF",
    conflict: "Indo-Pakistani War 1971 (Srinagar Air Base Defence)",
    year: 1971,
    posthumous: true,
    slug: "nirmal-jit-sekhon",
    briefCitation: "Only Indian Air Force officer to win the PVC; took on 6 Sabre jets in his Gnat over Srinagar."
  },
  {
    number: 14,
    name: "Second Lieutenant Arun Khetarpal",
    rank: "2nd Lieutenant",
    unit: "17 Poona Horse",
    conflict: "Indo-Pakistani War 1971 (Battle of Basantar)",
    year: 1971,
    posthumous: true,
    slug: "arun-khetarpal",
    briefCitation: "Youngest PVC at 21; destroyed multiple Patton tanks in burning Centurion 'Famagusta'."
  },
  {
    number: 15,
    name: "Major Hoshiar Singh Dahiya",
    rank: "Major",
    unit: "3 Grenadiers",
    conflict: "Indo-Pakistani War 1971 (Battle of Shakargarh / Jarpal)",
    year: 1971,
    posthumous: false,
    briefCitation: "Urged his men to hold Jarpal bridgehead across Basantar river despite heavy shrapnel wounds."
  },
  {
    number: 16,
    name: "Major Ramaswamy Parameswaran",
    rank: "Major",
    unit: "8 Mahar",
    conflict: "Operation Pawan (IPKF Sri Lanka)",
    year: 1987,
    posthumous: true,
    briefCitation: "Shot through the chest in ambush; snatched rifle from militant commander and directed men to victory."
  },
  {
    number: 17,
    name: "Naib Subedar Bana Singh",
    rank: "Naib Subedar",
    unit: "8 JAK LI",
    conflict: "Operation Meghdoot (Siachen Glacier)",
    year: 1987,
    posthumous: false,
    slug: "bana-singh",
    briefCitation: "Scaled 1,500-ft ice wall at 21,153 ft to capture Quaid Post, rechristened Bana Top."
  },
  {
    number: 18,
    name: "Captain Manoj Kumar Pandey",
    rank: "Captain",
    unit: "1/11 Gorkha Rifles",
    conflict: "Kargil War 1999 (Operation Vijay - Khalubar)",
    year: 1999,
    posthumous: true,
    briefCitation: "Cleared four enemy bunkers on Khalubar ridge in Batalik sector with kukri and grenades."
  },
  {
    number: 19,
    name: "Grenadier Yogendra Singh Yadav",
    rank: "Grenadier (later Subedar Major & Hon. Captain)",
    unit: "18 Grenadiers",
    conflict: "Kargil War 1999 (Tiger Hill)",
    year: 1999,
    posthumous: false,
    briefCitation: "Took 15 bullets climbing vertical cliff of Tiger Hill; neutralized bunker and survived."
  },
  {
    number: 20,
    name: "Rifleman Sanjay Kumar",
    rank: "Rifleman (later Subedar Major)",
    unit: "13 JAK RIF",
    conflict: "Kargil War 1999 (Area Flat Top, Point 4875)",
    year: 1999,
    posthumous: false,
    briefCitation: "Ran into enemy sangar, seized machine gun and killed three invaders in hand-to-hand combat."
  },
  {
    number: 21,
    name: "Captain Vikram Batra",
    rank: "Captain",
    unit: "13 JAK RIF",
    conflict: "Kargil War 1999 (Point 5140 & Point 4875)",
    year: 1999,
    posthumous: true,
    slug: "vikram-batra",
    briefCitation: "'Yeh Dil Maange More!' Captured Pt 5140 and Pt 4875 (Batra Top), sacrificing his life to save a fellow officer."
  }
];
