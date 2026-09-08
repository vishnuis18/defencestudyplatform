export interface WarOperationItem {
  id: string;
  name: string;
  codeName?: string;
  year: string;
  theatre: string;
  belligerents: string;
  background: string;
  strategicObjective: string;
  commandersAndLeaders: string[];
  timelineEvents: {
    date: string;
    event: string;
  }[];
  majorBattles: {
    name: string;
    location: string;
    significance: string;
  }[];
  keyHeroes: {
    name: string;
    award: string;
    action: string;
  }[];
  militaryOutcome: string;
  treatyOrSurrender?: string;
  examHighlights: string[];
}

export interface HistoryEra {
  era: string;
  period: string;
  theme: string;
  summary: string;
  doctrineAndWeapons: string[];
  keyFigures: string[];
  examTakeaways: string[];
}

export const MILITARY_HISTORY_TIMELINE: HistoryEra[] = [
  {
    era: "Ancient India: The Chaturanga Army & Chanakyan Statecraft",
    period: "320 BCE – 600 CE",
    theme: "Four-fold military composition and Arthashastra strategic doctrine",
    summary: "Ancient Indian military theory was systematized in Kautilya's Arthashastra under the Mauryan Empire. Warfare was classified into Dharma Yuddha (righteous combat) and Kuta Yuddha (clandestine warfare). The army was organized into the 'Chaturanga Bala'—Infantry (Padati), Cavalry (Ashva), War Elephants (Gaja), and Chariots (Ratha).",
    doctrineAndWeapons: [
      "Mandala Theory of interstate alliances (neighbour is natural adversary; neighbour's neighbour is natural ally).",
      "Extensive war elephant phalanxes capable of shattering enemy cavalry formations.",
      "The invention of the board game 'Chaturanga', the direct ancestor of modern chess.",
      "Chola Navy (under Rajendra Chola I) established naval supremacy across the Bay of Bengal, conquering the Srivijaya Empire in Indonesia and Malaysia."
    ],
    keyFigures: [
      "Chandragupta Maurya (Defeated Seleucus I Nicator)",
      "Chanakya / Kautilya (Author of Arthashastra)",
      "Samudragupta ('Napoleon of India', 4th Century CE)",
      "Rajendra Chola I (Naval expedition to Southeast Asia, 1025 CE)"
    ],
    examTakeaways: [
      "Kautilya's Arthashastra is the foundational text of Indian military intelligence and statecraft.",
      "The Chola Empire created the first true blue-water oceanic navy from the Indian subcontinent.",
      "Ancient Indian military units were organized in multiples of 3 (Patti -> Senamukha -> Gulma -> Gana -> Vahini -> Prtana -> Camu -> Anikini -> Akshauhini)."
    ]
  },
  {
    era: "Medieval & Maratha Warfare: Guerilla Tactics & Naval Bastions",
    period: "1650 – 1800 CE",
    theme: "Ganimi Kava (Guerilla warfare) and Indigenous maritime power",
    summary: "Chhatrapati Shivaji Maharaj revolutionized warfare on the subcontinent with 'Ganimi Kava'—lightning-fast mountain guerilla warfare utilizing hill forts of the Western Ghats (Sahyadris). He also raised the first modern indigenous navy with coastal forts like Sindhudurg and Vijaydurg.",
    doctrineAndWeapons: [
      "Speed, deception, and sudden night raids avoiding set-piece battles against massive Mughal armies.",
      "Naval warfare using light Gurabs and Gallivats that outmaneuvered clumsy European galleons in shallow coastal waters.",
      "Admiral Kanhoji Angre maintained undefeated supremacy over British, Dutch, and Portuguese fleets for over four decades."
    ],
    keyFigures: [
      "Chhatrapati Shivaji Maharaj (Father of the Indian Navy)",
      "Tanaji Malusare (Battle of Sinhagad, 1670)",
      "Admiral Kanhoji Angre (Sarkhel of the Maratha Navy)",
      "Peshwa Baji Rao I (Undefeated commander in 41 battles)"
    ],
    examTakeaways: [
      "Chhatrapati Shivaji Maharaj is revered as the Father of the Indian Navy; the new Indian Naval Ensign is directly derived from his royal rajmudra seal.",
      "Admiral Kanhoji Angre was never defeated at sea by European naval powers."
    ]
  },
  {
    era: "World Wars & The Indian National Army",
    period: "1914 – 1945",
    theme: "Global valor on five continents and Netaji's Azad Hind Fauj",
    summary: "Over 1.3 million Indian troops fought in World War I (Gallipoli, Flanders, Mesopotamia, Haifa) and over 2.5 million in World War II (Burma, El Alamein, Monte Cassino), winning numerous Victoria Crosses. Concurrently, Netaji Subhas Chandra Bose raised the Indian National Army (INA / Azad Hind Fauj) with the motto 'Ittehad, Itmad, Qurbani' to liberate the motherland.",
    doctrineAndWeapons: [
      "Jodhpur and Mysore Lancers executed the legendary cavalry charge at the Battle of Haifa (23 Sept 1918), liberating the city.",
      "Battle of Kohima and Imphal (1944) voted by Britain's National Army Museum as Britain's greatest battle, where Indian troops halted the Japanese advance.",
      "Netaji raised the Rani of Jhansi Regiment—one of the earliest all-female combat infantry units in modern military history."
    ],
    keyFigures: [
      "Netaji Subhas Chandra Bose (Supreme Commander, Azad Hind Fauj)",
      "Captain Lakshmi Sahgal (Commander, Rani of Jhansi Regiment)",
      "Major Somnath Sharma (Served in Burma before 1947)",
      "Field Marshal K.M. Cariappa & Field Marshal Sam Manekshaw (Commissioned during this era)"
    ],
    examTakeaways: [
      "Haifa Day is observed by the Indian Army on September 23 every year.",
      "Netaji coined the immortal national slogans: 'Jai Hind' and 'Delhi Chalo'."
    ]
  }
];

export const MAJOR_WARS_AND_OPERATIONS: WarOperationItem[] = [
  {
    id: "kargil-war-1999",
    name: "Kargil War (Operation Vijay)",
    codeName: "Operation Vijay (Army) & Operation Safed Sagar (Air Force)",
    year: "May – July 1999",
    theatre: "Kargil, Dras, Batalik, Mushkoh, Chorbat La (Jammu & Kashmir)",
    belligerents: "India vs Pakistan (Northern Light Infantry regulars & infiltrators)",
    background: "In the winter of 1998-99, Pakistan Army troops violated the Simla Agreement by surreptitiously crossing the Line of Control (LoC) to occupy unheld high-altitude winter-vacated Indian bunkers along a 160-km frontage. Their objective was to cut National Highway 1D (NH 1D), severing Ladakh from the Kashmir Valley and forcing a renegotiation of Kashmir.",
    strategicObjective: "Evict all entrenched enemy infiltrators, secure National Highway 1D, restore the sanctity of the Line of Control without crossing the international border.",
    commandersAndLeaders: [
      "General V.P. Malik (Chief of Army Staff)",
      "Air Chief Marshal A.Y. Tipnis (Chief of the Air Staff)",
      "Lt Gen H.M. Khanna (GOC-in-C Northern Command)",
      "Lt Gen Krishan Pal (GOC 15 Corps)"
    ],
    timelineEvents: [
      { date: "3 May 1999", event: "Local shepherd Tashi Namgyal spots armed intruders in the Batalik sector." },
      { date: "15 May 1999", event: "Capt Saurabh Kalia and 5 soldiers of 4 JAT captured during patrol at Bajrang Post." },
      { date: "26 May 1999", event: "Operation Safed Sagar launched by IAF using MiG-21, MiG-27, and Mirage 2000 fighters." },
      { date: "13 June 1999", event: "Conquest of Tololing by 2 Rajputana Rifles breaks the enemy's psychological hold." },
      { date: "20 June 1999", event: "Capt Vikram Batra and 13 JAK RIF capture Point 5140 ('Yeh Dil Maange More')." },
      { date: "4 July 1999", event: "Tiger Hill recaptured after a fierce vertical assault by 18 Grenadiers & 8 Sikh." },
      { date: "7 July 1999", event: "Capt Vikram Batra captures Point 4875 (Batra Top) and makes the supreme sacrifice." },
      { date: "26 July 1999", event: "Indian Army declares Operation Vijay a total success. All peaks liberated." }
    ],
    majorBattles: [
      {
        name: "Battle of Tololing",
        location: "Dras Sector",
        significance: "The first decisive turning point in the war; made highway NH 1D safe from direct visual artillery observation."
      },
      {
        name: "Battle of Tiger Hill (Point 5065)",
        location: "Dras Sector",
        significance: "Highest and most dominating peak in Dras; Grenadier Yogendra Singh Yadav won the PVC for scaling the vertical cliff."
      },
      {
        name: "Battle of Point 4875 (Batra Top)",
        location: "Mushkoh Valley",
        significance: "Cleared the last major artillery vantage point of Pakistan in the Mushkoh sector."
      }
    ],
    keyHeroes: [
      { name: "Captain Vikram Batra", award: "Param Vir Chakra (Posthumous)", action: "Conquered Point 5140 and Point 4875." },
      { name: "Captain Manoj Kumar Pandey", award: "Param Vir Chakra (Posthumous)", action: "Cleared 4 bunkers on Khalubar in Batalik." },
      { name: "Grenadier Yogendra Singh Yadav", award: "Param Vir Chakra", action: "Scaled vertical cliff of Tiger Hill with 15 bullet wounds." },
      { name: "Rifleman Sanjay Kumar", award: "Param Vir Chakra", action: "Neutralized enemy sangar on Area Flat Top." },
      { name: "Captain Anuj Nayyar", award: "Maha Vir Chakra (Posthumous)", action: "Cleared three bunkers on Pt 4875 before martyrdom." }
    ],
    militaryOutcome: "Decisive Indian victory. Complete restoration of the Line of Control. Kargil Review Committee established, leading to structural reforms in Indian national security including creation of the Chief of Defence Staff (CDS).",
    treatyOrSurrender: "Pakistan Prime Minister Nawaz Sharif signed the Washington Declaration with US President Bill Clinton on 4 July 1999, agreeing to unconditional withdrawal.",
    examHighlights: [
      "Kargil Vijay Diwas is celebrated nationwide on July 26 every year.",
      "The Indian Air Force's combat operation was named 'Operation Safed Sagar'.",
      "The Indian Navy launched 'Operation Talwar' in the north Arabian Sea to blockade Pakistani ports and cut oil supply lines.",
      "Four Param Vir Chakras were awarded: Capt Vikram Batra, Capt Manoj Kumar Pandey, Grenadier Yogendra Singh Yadav, and Rifleman Sanjay Kumar."
    ]
  },
  {
    id: "indo-pak-1971",
    name: "1971 Indo-Pak War & Bangladesh Liberation",
    codeName: "Liberation War / Operation Trident / Operation Cactus Lily",
    year: "3 – 16 December 1971 (13 Days)",
    theatre: "Eastern Front (East Pakistan / Bangladesh) & Western Front (Punjab, Rajasthan, J&K, Arabian Sea)",
    belligerents: "India & Mukti Bahini vs Pakistan",
    background: "Following the brutal genocide ('Operation Searchlight') unleashed by the Pakistan Army against Bengali citizens in East Pakistan in March 1971, over 10 million refugees fled into India. On 3 December 1971, the Pakistan Air Force launched preemptive airstrikes on 11 Indian airbases on the western border, initiating full-scale war.",
    strategicObjective: "Liberate East Pakistan to establish the sovereign nation of Bangladesh, while defending Indian territory and destroying Pakistani strike corps on the Western front.",
    commandersAndLeaders: [
      "General (later Field Marshal) Sam Manekshaw (COAS)",
      "Admiral S.M. Nanda (CNS)",
      "Air Chief Marshal P.C. Lal (CAS)",
      "Lt Gen J.S. Aurora (GOC-in-C Eastern Command)",
      "Maj Gen J.F.R. Jacob (Chief of Staff, Eastern Command)"
    ],
    timelineEvents: [
      { date: "3 December 1971", event: "PAF airstrikes on Agra, Ambala, Pathankot, Srinagar; India formally enters the war." },
      { date: "4-5 December 1971", event: "Indian Navy executes Operation Trident: missile boats sink PNS Khaibar, PNS Muhafiz, and destroy Karachi oil storage." },
      { date: "4-7 December 1971", event: "Battle of Longewala: Maj Kuldip Singh Chandpuri (23 Punjab) with 120 men and Hunter aircraft decimate 40+ Pakistani tanks." },
      { date: "8-9 December 1971", event: "Operation Python: Second naval missile attack sets Karachi port ablaze." },
      { date: "11 December 1971", event: "Tangail Airdrop: 2 Para battalion dropped behind enemy lines, cutting off Dhaka." },
      { date: "16 December 1971", event: "Lt Gen A.A.K. Niazi signs the Instrument of Surrender in Dhaka before Lt Gen J.S. Aurora. 93,000 Pakistani soldiers surrender." }
    ],
    majorBattles: [
      {
        name: "Battle of Longewala",
        location: "Thar Desert, Rajasthan",
        significance: "Defensive masterpiece where 120 Indian jawans and IAF Hawker Hunters routed an entire Pakistani armoured brigade."
      },
      {
        name: "Battle of Basantar",
        location: "Shakargarh Bulge",
        significance: "Massive tank clash where 2/Lt Arun Khetarpal won the PVC in tank 'Famagusta'."
      },
      {
        name: "Operation Trident",
        location: "Karachi Harbour, Arabian Sea",
        significance: "First operational use of anti-ship cruise missiles in the region by Vidyut-class missile boats (INS Nipat, Nirghat, Veer)."
      }
    ],
    keyHeroes: [
      { name: "Second Lieutenant Arun Khetarpal", award: "Param Vir Chakra (Posthumous)", action: "Destroyed enemy Patton tanks at Basantar." },
      { name: "Major Hoshiar Singh", award: "Param Vir Chakra", action: "Held Jarpal bridgehead under massive artillery bombardment." },
      { name: "Lance Naik Albert Ekka", award: "Param Vir Chakra (Posthumous)", action: "Silenced machine gun nests at Gangasagar." },
      { name: "Flying Officer Nirmal Jit Singh Sekhon", award: "Param Vir Chakra (Posthumous)", action: "Lone IAF PVC recipient; defended Srinagar airfield against 6 Sabres." },
      { name: "Major Kuldip Singh Chandpuri", award: "Maha Vir Chakra", action: "Defended Longewala post against armored assault." }
    ],
    militaryOutcome: "Creation of the independent, sovereign nation of Bangladesh. Surrender of 93,000 Pakistani personnel—the largest surrender of military forces since World War II. Complete strategic realignment of South Asia.",
    treatyOrSurrender: "Instrument of Surrender signed at Ramna Race Course, Dhaka on 16 December 1971. Followed by the Simla Agreement signed on 2 July 1972 by Indira Gandhi and Zulfikar Ali Bhutto.",
    examHighlights: [
      "Vijay Diwas is celebrated every year on December 16 to commemorate the 1971 victory.",
      "Navy Day (December 4) commemorates the launch of Operation Trident on Karachi port.",
      "The 1971 war lasted only 13 days, making it one of the shortest and most decisive wars in modern military history.",
      "Over 93,000 Pakistani prisoners of war (POWs) were taken by Indian forces."
    ]
  },
  {
    id: "operation-meghdoot-1984",
    name: "Operation Meghdoot (1984)",
    codeName: "Operation Meghdoot",
    year: "13 April 1984 – Ongoing",
    theatre: "Siachen Glacier, Saltoro Ridge (Ladakh / Karakoram)",
    belligerents: "India vs Pakistan",
    background: "Following 'oropolitics' where foreign mountaineering expeditions were granted permits by Pakistan to explore peaks in the undefined area beyond map coordinate NJ9842, India learned that Pakistan had placed orders in London for high-altitude cold-weather gear to seize the Saltoro Ridge. India launched a preemptive airborne assault.",
    strategicObjective: "Secure the Saltoro Ridge and all major passes (Sia La, Bilafond La, Gyong La) to permanently deny Pakistan access to the Nubra Valley and prevent collusion between Pakistan and China across the Shaksgam Valley.",
    commandersAndLeaders: [
      "Lt Gen M.L. Chibber (GOC-in-C Northern Command)",
      "Lt Gen P.N. Hoon (GOC 15 Corps)",
      "Brigadier (later Lt Gen) R.K. Nanavatty"
    ],
    timelineEvents: [
      { date: "13 April 1984", event: "Operation Meghdoot launched on Baisakhi day. IAF Mi-8, Chetak, and Cheetah helicopters air-drop Kumaon Regiment troops onto Sia La and Bilafond La passes." },
      { date: "May 1984", event: "Indian Army firmly entrenches across all dominating heights along the Saltoro Ridge." },
      { date: "June 1987", event: "Operation Rajiv: Naib Subedar Bana Singh scales 1,500-foot ice wall to capture Quaid Post at 21,153 ft." }
    ],
    majorBattles: [
      {
        name: "Capture of Sia La & Bilafond La (1984)",
        location: "Saltoro Ridge",
        significance: "Gave India absolute control over the high ground dominating all approaches into the Siachen Glacier."
      },
      {
        name: "Assault on Quaid Post / Bana Top (1987)",
        location: "Saltoro Ridge at 21,153 ft",
        significance: "Hand-to-hand combat at minus 50 degrees Celsius, eliminating Pakistani commandos from the highest tactical post."
      }
    ],
    keyHeroes: [
      { name: "Naib Subedar Bana Singh", award: "Param Vir Chakra", action: "Led 5-man assault to conquer Quaid Post at 21,153 feet." },
      { name: "2nd Lieutenant Rajiv Pande", award: "Maha Vir Chakra (Posthumous)", action: "Pioneered the treacherous ice-climbing route onto Quaid Post." }
    ],
    militaryOutcome: "India successfully gained and maintains operational control over the entire 76-kilometer-long Siachen Glacier and the dominating heights of the Saltoro Ridge.",
    examHighlights: [
      "Operation Meghdoot was launched on 13 April 1984 (Baisakhi day).",
      "Siachen is the highest and coldest battlefield in the world, with temperatures plummeting to -50°C.",
      "The 1949 Karachi Agreement and 1972 Simla Agreement demarcated the ceasefire line only up to point NJ9842, leaving the glacier undelineated.",
      "Capt Bana Singh won the PVC for capturing Quaid Post (Bana Top) at 21,153 ft."
    ]
  },
  {
    id: "indo-pak-1965",
    name: "1965 Indo-Pak War",
    codeName: "Operation Riddle / Operation Ablaze",
    year: "August – September 1965 (22 Days)",
    theatre: "Punjab (Lahore & Sialkot sectors), Kashmir (Haji Pir, Tithwal), Rajasthan",
    belligerents: "India vs Pakistan",
    background: "Following an exploratory skirmish in the Rann of Kutch in early 1965, Pakistan launched 'Operation Gibraltar'—infiltrating thousands of commandos into Jammu and Kashmir to foment a popular insurrection. When this failed, Pakistan launched 'Operation Grand Slam' with heavy armour in the Chamb-Jaurian sector to sever Kashmir from India.",
    strategicObjective: "Defend Kashmir by opening an offensive front across the international border toward Lahore and Sialkot, relieving pressure on Chamb and decimating Pakistan's 1st Armoured Division.",
    commandersAndLeaders: [
      "General J.N. Chaudhuri (COAS)",
      "Air Marshal Arjan Singh (CAS)",
      "Lt Gen Harbaksh Singh (GOC-in-C Western Command)",
      "Maj Gen Niranjan Prasad / Maj Gen Mohinder Singh"
    ],
    timelineEvents: [
      { date: "5 August 1965", event: "Operation Gibraltar discovered by local Kashmiri shepherds." },
      { date: "28 August 1965", event: "Major Ranjit Singh Dyal (1 Para) captures the impregnable Haji Pir Pass, plugging the infiltration route." },
      { date: "1 September 1965", event: "Pakistan launches Operation Grand Slam in Chamb sector." },
      { date: "6 September 1965", event: "Indian Army crosses the International Border in Punjab, advancing along the GT Road toward Lahore." },
      { date: "8-10 September 1965", event: "Battle of Asal Uttar: CQMH Abdul Hamid destroys 7 Patton tanks; Pakistani 1st Armoured Division crushed." },
      { date: "23 September 1965", event: "UN-mandated ceasefire takes effect." }
    ],
    majorBattles: [
      {
        name: "Battle of Asal Uttar (Patton Nagar)",
        location: "Khemkaran, Punjab",
        significance: "Indian forces flooded sugarcane fields, luring 100+ Pakistani Patton tanks into muddy kill zones. CQMH Abdul Hamid won the PVC."
      },
      {
        name: "Battle of Chawinda",
        location: "Sialkot Sector",
        significance: "Largest tank battle since the Battle of Kursk in World War II, involving over 400 tanks on both sides."
      },
      {
        name: "Capture of Haji Pir Pass",
        location: "Pir Panjal Range",
        significance: "Major strategic pass connecting Uri to Poonch, captured by 1 Para under Maj Ranjit Singh Dyal."
      }
    ],
    keyHeroes: [
      { name: "CQMH Abdul Hamid", award: "Param Vir Chakra (Posthumous)", action: "Destroyed 7 Pakistani Patton tanks with a recoilless gun at Asal Uttar." },
      { name: "Lt Col A.B. Tarapore", award: "Param Vir Chakra (Posthumous)", action: "Commanded Poona Horse tanks at Chawinda despite severe wounds." },
      { name: "Air Marshal Arjan Singh", award: "Padma Vibhushan (later Marshal of the IAF)", action: "Brilliant tactical leadership of the Indian Air Force." }
    ],
    militaryOutcome: "Strategic Indian victory. Neutralized Pakistan's qualitative armor advantage (American Patton tanks) and preserved the territorial integrity of Jammu & Kashmir.",
    treatyOrSurrender: "Tashkent Agreement signed on 10 January 1966 by Prime Minister Lal Bahadur Shastri and President Ayub Khan.",
    examHighlights: [
      "Prime Minister Lal Bahadur Shastri gave the famous national slogan: 'Jai Jawan, Jai Kisan' during this war.",
      "Asal Uttar became known as 'Patton Nagar' due to nearly 100 Pakistani Patton tanks being captured or destroyed.",
      "Tashkent Declaration was mediated by the Soviet Union in January 1966.",
      "Major Ranjit Singh Dyal (MVC) captured the vital Haji Pir Pass."
    ]
  },
  {
    id: "operation-cactus-1988",
    name: "Operation Cactus (1988 Maldives Airborne Intervention)",
    codeName: "Operation Cactus",
    year: "3 – 6 November 1988",
    theatre: "Male, Maldives & Indian Ocean",
    belligerents: "India vs PLOTE mercenaries (Sri Lankan Tamil militant coup plotters)",
    background: "On 3 November 1988, around 80 armed mercenaries of the People's Liberation Organisation of Tamil Eelam (PLOTE), hired by Maldivian businessman Abdullah Luthufi, infiltrated Male in speedboats. They seized key government buildings and attempted to assassinate President Maumoon Abdul Gayoom, who sent frantic SOS calls to India, the US, and Britain.",
    strategicObjective: "Launch an immediate long-range trans-oceanic airborne and naval rescue operation to restore the legitimate democratic government of Maldives, rescue President Gayoom, and capture all mercenaries.",
    commandersAndLeaders: [
      "Prime Minister Rajiv Gandhi",
      "Brigadier Farooq Bulsara (Commander, 50th Independent Parachute Brigade)",
      "Group Captain A.G. Bewoor (IAF transport fleet commander)"
    ],
    timelineEvents: [
      { date: "3 Nov 1988 (1800 hrs)", event: "IAF Il-76 'Gajraj' transport aircraft take off from Agra carrying 6 Para soldiers." },
      { date: "3 Nov 1988 (2148 hrs)", event: "Indian paratroopers touch down at Hulhule Island runway near Male, securing the airfield without lights." },
      { date: "4 Nov 1988 (0230 hrs)", event: "Paratroopers cross the lagoon in civilian ferries, secure President Gayoom, and eliminate mercenary street snipers." },
      { date: "6 Nov 1988", event: "Indian Navy frigate INS Godavari and INS Betwa intercept fleeing mercenary freighter MV Progress Light in deep waters." }
    ],
    majorBattles: [
      {
        name: "Assault on Male & Port Interception",
        location: "Male Capital Island",
        significance: "Rapid airborne intervention 2,000 km away executed within 9 hours of request, without a single civilian hostage casualty."
      }
    ],
    keyHeroes: [
      { name: "Brigadier Farooq Bulsara", award: "Yudh Seva Medal", action: "Led the parachute brigade during the airborne insertion into Hulhule." },
      { name: "Capt B.K. Subaiya", award: "Vir Chakra", action: "Led forward assault team clearing mercenary positions in Male." }
    ],
    militaryOutcome: "Complete success. President Gayoom's government restored within 24 hours. Solidified India's status as the net security provider in the Indian Ocean Region.",
    examHighlights: [
      "Operation Cactus is hailed internationally as a textbook model of rapid power projection.",
      "Carried out by the 50th Independent Parachute Brigade and IAF Ilyushin Il-76 transport planes.",
      "The Indian Navy frigates INS Godavari and INS Betwa intercepted the fleeing cargo ship MV Progress Light.",
      "Conducted without a single casualty to Indian assault troops."
    ]
  }
];
