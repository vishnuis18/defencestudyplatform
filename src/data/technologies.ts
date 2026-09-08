export interface DefenceTechnologyItem {
  id: string;
  name: string;
  category: "Missiles" | "Aircraft" | "Warships & Submarines" | "Ground Weapons & Armour" | "Air Defence & Radars";
  subCategory: string;
  role: string;
  origin: string;
  developerOrManufacturer: string;
  serviceBranches: ("Army" | "Navy" | "Air Force" | "Coast Guard")[];
  status: "In Service" | "Under Induction" | "Under Trials" | "Strategic Deterrent";
  inductionYear?: string;
  keySpecifications: {
    label: string;
    value: string;
  }[];
  overview: string;
  combatHistoryOrMilestone: string;
  examHighlights: string[];
  imageBgGradient: string;
}

export const DEFENCE_TECHNOLOGY_DATA: DefenceTechnologyItem[] = [
  // --- MISSILES ---
  {
    id: "brahmos",
    name: "BrahMos Supersonic Cruise Missile",
    category: "Missiles",
    subCategory: "Supersonic Cruise Missile",
    role: "Precision anti-ship and land-attack cruise missile",
    origin: "India & Russia (Joint Venture: BrahMos Aerospace)",
    developerOrManufacturer: "DRDO (India) & NPOM (Russia) / BrahMos Aerospace",
    serviceBranches: ["Army", "Navy", "Air Force"],
    status: "In Service",
    inductionYear: "2005 (Navy), 2007 (Army), 2020 (Air Force Su-30MKI)",
    keySpecifications: [
      { label: "Speed", value: "Mach 2.8 to Mach 3.0 (World's fastest supersonic cruise missile)" },
      { label: "Operational Range", value: "290 km (original MTCR limit); extended to 450 – 800+ km" },
      { label: "Flight Altitude", value: "Up to 15 km in cruise; sea-skimming as low as 3-4 meters" },
      { label: "Warhead", value: "200 to 300 kg conventional semi-armor piercing / HE" },
      { label: "Guidance System", value: "Inertial Navigation System (INS) + Active Radar Homing terminal seeker" },
      { label: "Launch Platforms", value: "Warships (VLS), Mobile Autonomous Launchers, Su-30MKI fighter, Submarines" }
    ],
    overview: "BrahMos is named after two sacred rivers: the Brahmaputra of India and the Moskva of Russia. Operating on a 'fire-and-forget' principle with steep dive capability, it can strike high-value targets protected by enemy air defense with pinpoint accuracy.",
    combatHistoryOrMilestone: "Successfully test-fired from Sukhoi Su-30MKI against maritime and land targets. In 2022, the Philippines became the first foreign export customer for the shore-based anti-ship BrahMos missile system.",
    examHighlights: [
      "BrahMos is the fastest operational supersonic cruise missile in the world (Mach 3).",
      "Named after the Brahmaputra (India) and Moskva (Russia) rivers.",
      "Operated by all three services (Army, Navy, Air Force) forming a universal precision-strike spearhead.",
      "First export contract signed with the Philippines for $375 million."
    ],
    imageBgGradient: "from-rose-950 via-slate-900 to-amber-950"
  },
  {
    id: "agni-5",
    name: "Agni-V Intercontinental Ballistic Missile (ICBM)",
    category: "Missiles",
    subCategory: "Intercontinental Ballistic Missile (ICBM)",
    role: "Strategic nuclear deterrence with MIRV capability",
    origin: "India (Indigenously Developed)",
    developerOrManufacturer: "Defence Research and Development Organisation (DRDO)",
    serviceBranches: ["Army"],
    status: "Strategic Deterrent",
    inductionYear: "Strategic Forces Command (SFC)",
    keySpecifications: [
      { label: "Operational Range", value: "5,000 to 8,000+ km (Can reach anywhere in Asia and parts of Europe)" },
      { label: "Speed", value: "Mach 24 (approx 29,400 km/h) at terminal phase" },
      { label: "Propulsion", value: "Three-stage solid fuel rocket motor with composite motor casing" },
      { label: "Warhead Capability", value: "1,500 kg nuclear payload or Multiple Independently Targetable Re-entry Vehicles (MIRV)" },
      { label: "Launch System", value: "Hermetically sealed canister mounted on Tatra road-mobile launcher" },
      { label: "Guidance", value: "Ring Laser Gyro-based INS + NavIC satellite guidance terminal fix" }
    ],
    overview: "Agni-V is India's prime strategic land-based deterrent. In March 2024, under 'Mission Divyastra', India successfully tested Agni-V equipped with Multiple Independently Targetable Re-entry Vehicles (MIRV) technology, placing India in an elite club of nations (US, Russia, China, UK, France) with MIRV capability.",
    combatHistoryOrMilestone: "11 March 2024 marked the maiden flight test of Mission Divyastra with indigenous avionics and high-accuracy sensor packages, splitting single launches into multiple nuclear warhead trajectories.",
    examHighlights: [
      "Mission Divyastra (March 2024) tested Agni-V with MIRV (Multiple Independently Targetable Re-entry Vehicles) technology.",
      "Range exceeds 5,000 km, classifying it as an Intercontinental Ballistic Missile (ICBM).",
      "Uses road-mobile canister launch, providing high mobility and fast reaction launch time.",
      "Operated under the command of the Strategic Forces Command (SFC) reporting to the Nuclear Command Authority headed by the Prime Minister."
    ],
    imageBgGradient: "from-amber-900 via-stone-900 to-red-950"
  },
  {
    id: "astra-bvraam",
    name: "Astra Beyond-Visual-Range Air-to-Air Missile (BVRAAM)",
    category: "Missiles",
    subCategory: "Air-to-Air Missile",
    role: "All-weather beyond-visual-range air combat interception",
    origin: "India",
    developerOrManufacturer: "DRDO (DRDL Hyderabad) & Bharat Dynamics Limited (BDL)",
    serviceBranches: ["Air Force", "Navy"],
    status: "In Service",
    inductionYear: "2019 (Astra Mk-1)",
    keySpecifications: [
      { label: "Range (Mk-1)", value: "110 km; Mk-2: 160 km; Mk-3: 300+ km (SFDR ramjet)" },
      { label: "Max Speed", value: "Mach 4.5+" },
      { label: "Seeker", value: "Indigenous Ku-band Active Radar Seeker" },
      { label: "Warhead", value: "15 kg high explosive pre-fragmented with laser proximity fuze" },
      { label: "Integration", value: "Sukhoi Su-30MKI, HAL Tejas, MiG-29K, and Rafale (planned)" }
    ],
    overview: "Astra is India's first indigenously designed beyond-visual-range air-to-air missile. It eliminates dependence on foreign BVR missiles such as the Russian R-77 and French MICA, offering electronic counter-countermeasure (ECCM) resilience in high-threat electronic warfare environments.",
    combatHistoryOrMilestone: "Astra Mk-1 cleared for serial production with massive orders placed with BDL. Astra Mk-2 tests demonstrated smokeless propulsion with dual-pulse solid motors.",
    examHighlights: [
      "Astra is India's premier indigenous Beyond Visual Range Air-to-Air Missile (BVRAAM).",
      "Astra Mk-3 utilizes Solid Fuel Ducted Ramjet (SFDR) technology developed jointly with DRDO.",
      "Manufactured by Bharat Dynamics Limited (BDL), Hyderabad."
    ],
    imageBgGradient: "from-sky-950 via-slate-900 to-indigo-950"
  },
  {
    id: "akash-ng",
    name: "Akash-NG (New Generation Surface-to-Air Missile)",
    category: "Missiles",
    subCategory: "Surface-to-Air Missile (SAM)",
    role: "Air defence against agile supersonic fighters, cruise missiles, and UAVs",
    origin: "India",
    developerOrManufacturer: "DRDO (DRDL & RCI) & BEL / BDL",
    serviceBranches: ["Air Force", "Army"],
    status: "Under Induction",
    inductionYear: "2024",
    keySpecifications: [
      { label: "Range", value: "Up to 70 – 80 km" },
      { label: "Ceiling", value: "20 km altitude" },
      { label: "Speed", value: "Mach 2.5+" },
      { label: "Propulsion", value: "Dual-pulse solid rocket motor" },
      { label: "Seeker", value: "Active Radio Frequency (RF) Seeker" },
      { label: "System Radar", value: "Rajendra 3D / Active Electronically Scanned Array (AESA) Multi-Function Radar" }
    ],
    overview: "Akash-NG is an advanced redesign of the proven Akash SAM system. It features a canisterized launcher, reduced reaction time, a high-frequency active RF seeker, and lighter footprint for rapid deployment along high-altitude borders in Ladakh and the Northeast.",
    combatHistoryOrMilestone: "Multiple user trials conducted at ITR Chandipur in 2023-2024 successfully intercepted high-speed unmanned aerial targets at low and medium altitudes.",
    examHighlights: [
      "Akash was originally part of the Integrated Guided Missile Development Programme (IGMDP) started by Dr. A.P.J. Abdul Kalam in 1983.",
      "The five missiles under IGMDP: Prithvi, Agni, Trishul, Nag, and Akash (mnemonic: PATNA).",
      "Akash-NG uses a dual-pulse solid motor and active RF seeker."
    ],
    imageBgGradient: "from-emerald-950 via-slate-900 to-cyan-950"
  },

  // --- AIRCRAFT ---
  {
    id: "hal-tejas",
    name: "HAL Tejas Light Combat Aircraft (LCA)",
    category: "Aircraft",
    subCategory: "Multirole Light Fighter",
    role: "Air superiority, precision strike, and fleet interception",
    origin: "India",
    developerOrManufacturer: "Aeronautical Development Agency (ADA) & Hindustan Aeronautics Limited (HAL)",
    serviceBranches: ["Air Force"],
    status: "In Service",
    inductionYear: "2016 (No. 45 Sqn 'Flying Daggers'), Mk-1A inducted 2024",
    keySpecifications: [
      { label: "Crew", value: "1 (Single seat) / 2 (Trainer variant)" },
      { label: "Max Speed", value: "Mach 1.8 (2,205 km/h) at high altitude" },
      { label: "Service Ceiling", value: "50,000 feet (15,240 m)" },
      { label: "Combat Range", value: "500 km (Ferry range: 3,000 km with drop tanks)" },
      { label: "Radar", value: "EL/M-2052 AESA / Indigenous Uttam AESA Radar (Mk-1A)" },
      { label: "Powerplant", value: "General Electric F404-GE-IN20 afterburning turbofan" },
      { label: "Armament", value: "Astra BVR, Python-5, Derby, BrahMos-NG (future), GSh-23-2 twin-barrel cannon" }
    ],
    overview: "Tejas is the world's smallest and lightest contemporary supersonic 4.5-generation combat aircraft in its class. Featuring a compound tailless delta wing constructed from lightweight carbon-fiber composites and quadruplex digital fly-by-wire flight controls, Tejas represents India's aeronautical self-reliance.",
    combatHistoryOrMilestone: "First operated by No. 45 Squadron 'Flying Daggers' and No. 18 Squadron 'Flying Bullets' at Sulur Air Base. Deployed along the western and northern borders during high-alert standoff situations.",
    examHighlights: [
      "Named 'Tejas' (meaning Radiance in Sanskrit) by former Prime Minister Atal Bihari Vajpayee in 2003.",
      "First squadron of Tejas: No. 45 Squadron 'Flying Daggers' stationed at AFS Sulur, Coimbatore.",
      "Equipped with indigenous Uttam AESA Radar and fly-by-wire system developed by ADE.",
      "Naval Tejas prototype successfully landed and took off from INS Vikramaditya and INS Vikrant."
    ],
    imageBgGradient: "from-blue-950 via-slate-900 to-amber-950"
  },
  {
    id: "su-30-mki",
    name: "Sukhoi Su-30MKI 'Flanker-H'",
    category: "Aircraft",
    subCategory: "Twin-Engine Multirole Air Superiority Fighter",
    role: "Long-range air dominance, maritime strike, deep interdiction",
    origin: "Russia (Designed) / India (Manufactured under license by HAL Nashik)",
    developerOrManufacturer: "Sukhoi / Hindustan Aeronautics Limited (HAL)",
    serviceBranches: ["Air Force"],
    status: "In Service",
    inductionYear: "2002",
    keySpecifications: [
      { label: "Max Speed", value: "Mach 2.0 (2,120 km/h)" },
      { label: "Range", value: "3,000 km without refueling (8,000 km with air-to-air refueling)" },
      { label: "Service Ceiling", value: "56,800 feet (17,300 m)" },
      { label: "Radar", value: "N011M Bars Passive Electronically Scanned Array (PESA)" },
      { label: "Thrust Vectoring", value: "AL-31FP engines with 2D thrust-vectoring nozzles for supermaneuverability" },
      { label: "Heavy Armament", value: "Can carry 2.5-tonne air-launched BrahMos supersonic cruise missile on centerline" }
    ],
    overview: "The Su-30MKI constitutes the backbone of the Indian Air Force's fighter fleet, with over 260 aircraft in operational service. With canard foreplanes and thrust-vectoring nozzles, it can execute high angle-of-attack maneuvers like Pugachev's Cobra and the Kulbit.",
    combatHistoryOrMilestone: "Modified by HAL to carry air-launched BrahMos cruise missiles, enabling the IAF to strike maritime targets thousands of kilometers into the Indian Ocean. Currently undergoing the 'Super Sukhoi' modernization program with indigenous Virupaksha AESA radar.",
    examHighlights: [
      "Su-30MKI is the heaviest and most numerous fighter in the IAF fleet.",
      "Only fighter aircraft in the world modified to launch the 2.5-tonne supersonic BrahMos cruise missile.",
      "Equipped with thrust-vectoring engines allowing extreme post-stall supermaneuverability."
    ],
    imageBgGradient: "from-slate-950 via-indigo-950 to-neutral-900"
  },
  {
    id: "dassault-rafale",
    name: "Dassault Rafale",
    category: "Aircraft",
    subCategory: "Twin-Engine 4.5-Gen Omnirole Combat Fighter",
    role: "Omnirole air supremacy, nuclear deterrence, standoff deep strike",
    origin: "France",
    developerOrManufacturer: "Dassault Aviation",
    serviceBranches: ["Air Force", "Navy"],
    status: "In Service",
    inductionYear: "2020 (Golden Arrows Sqn at Ambala)",
    keySpecifications: [
      { label: "Max Speed", value: "Mach 1.8 (1,912 km/h)" },
      { label: "Combat Radius", value: "1,850 km" },
      { label: "Radar", value: "Thales RBE2 Active Electronically Scanned Array (AESA)" },
      { label: "Sensors", value: "SPECTRA Integrated Electronic Warfare System + Front Sector Optronics (FSO)" },
      { label: "Key Weapons", value: "Meteor BVR missile (150+ km no-escape zone), SCALP stealth cruise missile, HAMMER precision bomb" }
    ],
    overview: "Inducted under an inter-governmental agreement for 36 aircraft, the Rafale transformed the IAF's tactical deterrence with unmatched beyond-visual-range engagement capability provided by the ramjet-powered Meteor missile and SCALP deep-strike cruise missile.",
    combatHistoryOrMilestone: "Operationalized with No. 17 Squadron 'Golden Arrows' at Ambala Air Force Station and No. 101 Squadron 'Falcons of the Chamb and Akhnoor' at Hasimara Air Base guarding the strategic Chicken's Neck corridor (Siliguri).",
    examHighlights: [
      "First Rafale squadron: No. 17 Squadron 'Golden Arrows' at Ambala Air Force Station.",
      "Second Rafale squadron: No. 101 Squadron 'Falcons' at Hasimara, West Bengal.",
      "Armed with Meteor BVR missile (longest no-escape zone) and SCALP cruise missile.",
      "The Indian Navy has selected Rafale Marine (Rafale M) for operations off INS Vikrant."
    ],
    imageBgGradient: "from-sky-900 via-blue-950 to-stone-900"
  },
  {
    id: "lch-prachand",
    name: "HAL LCH Prachand (Light Combat Helicopter)",
    category: "Aircraft",
    subCategory: "Dedicated High-Altitude Attack Helicopter",
    role: "High-altitude anti-infantry, anti-tank, and bunker destruction",
    origin: "India",
    developerOrManufacturer: "Hindustan Aeronautics Limited (HAL)",
    serviceBranches: ["Air Force", "Army"],
    status: "In Service",
    inductionYear: "2022",
    keySpecifications: [
      { label: "Service Ceiling", value: "21,300 feet (6,500 m) — Highest in the world for an attack helicopter" },
      { label: "Max Speed", value: "268 km/h" },
      { label: "Engines", value: "Two HAL/Turbomeca Shakti-1H1 turboshaft engines" },
      { label: "Gun", value: "20mm M621 cannon mounted on THL-20 chin turret" },
      { label: "Missiles", value: "Helina / Dhruvastra anti-tank missiles, Mistral-2 air-to-air missiles, 70mm rockets" }
    ],
    overview: "Born out of the hard lessons of the 1999 Kargil War where existing attack helicopters could not operate effectively at high Himalayan altitudes, Prachand is the only combat helicopter on Earth capable of taking off and landing at 5,000 meters carrying weapon payloads.",
    combatHistoryOrMilestone: "Formally inducted into No. 143 Helicopter Unit at Jodhpur Air Base and Army Aviation Corps in Missamari, Assam.",
    examHighlights: [
      "Only attack helicopter in the world capable of landing and taking off at altitudes of 5,000 meters (16,400 ft).",
      "Powered by indigenous Shakti engines co-developed by HAL and Safran.",
      "Developed as a direct outcome of operational requirements identified during the 1999 Kargil conflict."
    ],
    imageBgGradient: "from-amber-950 via-stone-900 to-emerald-950"
  },

  // --- WARSHIPS & SUBMARINES ---
  {
    id: "ins-vikrant",
    name: "INS Vikrant (IAC-1)",
    category: "Warships & Submarines",
    subCategory: "Indigenous Aircraft Carrier",
    role: "Flagship carrier strike group power projection",
    origin: "India",
    developerOrManufacturer: "Warship Design Bureau (Indian Navy) & Cochin Shipyard Limited (CSL)",
    serviceBranches: ["Navy"],
    status: "In Service",
    inductionYear: "Commissioned 2 September 2022 by Prime Minister Narendra Modi",
    keySpecifications: [
      { label: "Displacement", value: "45,000 tonnes (fully loaded)" },
      { label: "Length & Beam", value: "262 meters long; 62 meters wide" },
      { label: "Speed", value: "28 knots (52 km/h) max; 18 knots cruise" },
      { label: "Range", value: "7,500 nautical miles (13,900 km)" },
      { label: "Aviation Facilities", value: "STOBAR (Short Take-Off But Arrested Recovery) with ski-jump ramp" },
      { label: "Air Wing Capacity", value: "Up to 30 aircraft: MiG-29K, Rafale Marine, MH-60R Seahawk, Kamov Ka-31, ALH Dhruv" },
      { label: "Propulsion", value: "Four General Electric LM2500 gas turbines generating 88 MW" },
      { label: "Defensive Armament", value: "32x Barak-8 / MRSAM surface-to-air missiles, 4x AK-630 CIWS guns" }
    ],
    overview: "INS Vikrant is India's first indigenously designed and built aircraft carrier. Spanning 18 floors of compartmentation with 76% indigenous content, its commissioning placed India in an elite club of just six nations capable of building aircraft carriers displacing over 40,000 tonnes.",
    combatHistoryOrMilestone: "Honors the legendary first INS Vikrant (R11) that blockaded East Pakistan during the 1971 war. Completed full night-landing trials with MiG-29K fighters and LCA Navy in 2023.",
    examHighlights: [
      "Built by Cochin Shipyard Limited (CSL) in Kochi, Kerala.",
      "Commissioned on 2 September 2022 at Kochi.",
      "Motto of INS Vikrant: 'Jayema Sam Yudhi Sprdhah' (I defeat those who fight against me — from the Rigveda).",
      "Features STOBAR (Short Take-Off But Arrested Recovery) configuration with ski-jump."
    ],
    imageBgGradient: "from-blue-950 via-slate-900 to-teal-950"
  },
  {
    id: "ins-arihant",
    name: "INS Arihant (SSBN-80)",
    category: "Warships & Submarines",
    subCategory: "Nuclear-Powered Ballistic Missile Submarine (SSBN)",
    role: "Second-strike strategic nuclear deterrence (Nuclear Triad)",
    origin: "India",
    developerOrManufacturer: "Advanced Technology Vessel (ATV) Project / Ship Building Centre, Visakhapatnam",
    serviceBranches: ["Navy"],
    status: "Strategic Deterrent",
    inductionYear: "Commissioned August 2016",
    keySpecifications: [
      { label: "Displacement", value: "6,000 tonnes submerged" },
      { label: "Reactor", value: "83 MW pressurized light-water reactor (PWR) enriched with 20% uranium" },
      { label: "Max Speed", value: "24 knots (44 km/h) submerged" },
      { label: "Endurance", value: "Unlimited by fuel; limited only by crew food supply and maintenance" },
      { label: "Missile Silos", value: "4 vertical launch tubes" },
      { label: "SLBM Armament", value: "12x K-15 Sagarika (750 km range) or 4x K-4 SLBM (3,500 km range)" }
    ],
    overview: "INS Arihant ('Slayer of Enemies') is the lead ship of India's Arihant-class nuclear ballistic missile submarines. By completing its first deterrence patrol in 2018, it completed India's survivable nuclear triad, ensuring retaliatory strike capability under India's 'No First Use' nuclear doctrine.",
    combatHistoryOrMilestone: "In November 2018, Prime Minister Narendra Modi officially announced that INS Arihant had completed its first operational deterrence patrol. Joined by second boat INS Arighaat in August 2024.",
    examHighlights: [
      "Completed India's nuclear triad (ability to fire nuclear weapons from land, air, and sea).",
      "First nuclear-powered submarine built by a country other than the five permanent UN Security Council members.",
      "Carries indigenous K-15 Sagarika and K-4 Submarine-Launched Ballistic Missiles (SLBMs)."
    ],
    imageBgGradient: "from-cyan-950 via-slate-900 to-indigo-950"
  },
  {
    id: "ins-visakhapatnam",
    name: "INS Visakhapatnam (D66) — Project 15B",
    category: "Warships & Submarines",
    subCategory: "Guided Missile Stealth Destroyer",
    role: "Fleet air defence, anti-surface warfare, command platform",
    origin: "India",
    developerOrManufacturer: "Warship Design Bureau & Mazagon Dock Shipbuilders Limited (MDL), Mumbai",
    serviceBranches: ["Navy"],
    status: "In Service",
    inductionYear: "Commissioned November 2021",
    keySpecifications: [
      { label: "Displacement", value: "7,400 tonnes" },
      { label: "Speed", value: "30+ knots (56 km/h)" },
      { label: "Indigenous Content", value: "75% indigenous content" },
      { label: "Missiles", value: "16x BrahMos supersonic cruise missiles + 32x Barak-8 MRSAMs" },
      { label: "Anti-Submarine", value: "Varunastra heavyweight torpedoes, RBU-6000 anti-submarine rocket launchers" },
      { label: "Sensors", value: "IAI EL/M-2248 MF-STAR multi-function radar + HUMSA-NG active sonar" }
    ],
    overview: "INS Visakhapatnam is the lead ship of the P15B class stealth guided-missile destroyers, one of the most potent surface combatants in Asia. Designed with radar cross-section (RCS) reducing contours and automated battle management systems.",
    combatHistoryOrMilestone: "Actively deployed in the Gulf of Aden and Arabian Sea in 2024 during counter-piracy and merchant ship rescue operations against Houthi drone strikes, safely extinguishing fires on targeted vessels.",
    examHighlights: [
      "Built by Mazagon Dock Shipbuilders Limited (MDL) in Mumbai under Project 15B.",
      "Sister ships: INS Mormugao (D67), INS Imphal (D68), INS Surat (D69).",
      "INS Imphal was the first Indian warship to be named after a city in Northeast India."
    ],
    imageBgGradient: "from-blue-900 via-stone-900 to-slate-900"
  },

  // --- GROUND WEAPONS & ARMOUR ---
  {
    id: "arjun-mbt",
    name: "Arjun Mk-1A Main Battle Tank",
    category: "Ground Weapons & Armour",
    subCategory: "Main Battle Tank (MBT)",
    role: "Heavy desert break-through armored spearhead",
    origin: "India",
    developerOrManufacturer: "Combat Vehicles Research and Development Establishment (CVRDE, DRDO) & Heavy Vehicles Factory (HVF) Avadi",
    serviceBranches: ["Army"],
    status: "In Service",
    inductionYear: "Mk-1: 2004; Mk-1A ordered 2021",
    keySpecifications: [
      { label: "Combat Weight", value: "68.5 tonnes (Mk-1A)" },
      { label: "Main Gun", value: "120mm rifled tank gun firing FSAPDS, HESH, and SAMHO anti-tank guided missiles" },
      { label: "Armor Protection", value: "Indigenous Kanchan composite modular armor with ERA panels" },
      { label: "Engine", value: "1,400 hp MTU diesel engine" },
      { label: "Fire Control System", value: "Computerized FCS with hunter-killer capability and day/night thermal panoramic sights" }
    ],
    overview: "Arjun is India's indigenous main battle tank, designed to outgun and out-armor adversary tanks in the desert battlefields of Rajasthan. The improved Mk-1A variant incorporates 71 upgrades including enhanced night-fighting sights, ammunition containerization, and automated target tracking.",
    combatHistoryOrMilestone: "Demonstrated superior target acquisition and cross-country mobility against foreign tanks in Thar desert comparative trials.",
    examHighlights: [
      "Manufactured at the Heavy Vehicles Factory (HVF) in Avadi, Chennai.",
      "Equipped with indigenous Kanchan composite armor developed by DMRL Hyderabad.",
      "Features a 120mm rifled gun capable of firing anti-tank guided missiles through the barrel."
    ],
    imageBgGradient: "from-amber-950 via-stone-900 to-yellow-950"
  },
  {
    id: "k9-vajra",
    name: "K9 Vajra-T 155mm/52-Cal Tracked Self-Propelled Howitzer",
    category: "Ground Weapons & Armour",
    subCategory: "Tracked Self-Propelled Artillery",
    role: "High-mobility armored artillery strike",
    origin: "South Korea (K9 Thunder design) / India (Manufactured by L&T Armoured Systems Complex, Hazira)",
    developerOrManufacturer: "Hanwha Aerospace & Larsen & Toubro (L&T)",
    serviceBranches: ["Army"],
    status: "In Service",
    inductionYear: "2018",
    keySpecifications: [
      { label: "Caliber", value: "155 mm, 52-caliber barrel" },
      { label: "Range", value: "38 to 50+ km (with rocket-assisted projectiles)" },
      { label: "Rate of Fire", value: "Burst: 3 rounds in 15 seconds; Sustained: 2 rounds/min for 60 min" },
      { label: "Mobility", value: "Tracked chassis, 1,000 hp engine, top road speed 67 km/h" },
      { label: "Winterization", value: "Equipped with winterization kits for sub-zero operations at 16,000 ft in Ladakh" }
    ],
    overview: "K9 Vajra-T is a tracked self-propelled howitzer customized by L&T for desert operations, subsequently adapted with specialized cold-weather kits and successfully deployed in high-altitude sectors along the Line of Actual Control in Eastern Ladakh.",
    combatHistoryOrMilestone: "Formed the cornerstone of the Indian Army's artillery modernization along the northern borders following the 2020 border standoff.",
    examHighlights: [
      "Manufactured in India at L&T's Armoured Systems Complex in Hazira, Gujarat.",
      "155mm / 52-caliber barrel gives it a range of up to 50 km.",
      "Can operate both in desert heat of 50°C and sub-zero Arctic conditions of -40°C in Ladakh."
    ],
    imageBgGradient: "from-stone-900 via-amber-950 to-neutral-900"
  },
  {
    id: "pinaka-mbrl",
    name: "Pinaka Multi-Barrel Rocket Launcher (MBRL)",
    category: "Ground Weapons & Armour",
    subCategory: "Multiple Launch Rocket System",
    role: "Area saturation bombardment and precision standoff strikes",
    origin: "India",
    developerOrManufacturer: "Armament Research and Development Establishment (ARDE, DRDO) & Solar Industries / Tata / L&T",
    serviceBranches: ["Army"],
    status: "In Service",
    inductionYear: "2000 (Operational in Kargil War)",
    keySpecifications: [
      { label: "Salvo Capacity", value: "12 rockets fired in 44 seconds from a twin 6-tube pod" },
      { label: "Range (Mk-1)", value: "37.5 km (Mk-1); 60 km (Enhanced); 75 – 90 km (Guided Pinaka)" },
      { label: "Warhead Types", value: "High-explosive pre-fragmented, anti-tank bomblets, runway denial munitions" },
      { label: "Guidance (Guided variant)", value: "NavIC / GPS satellite guidance with canard fins, CEP < 10 meters" }
    ],
    overview: "Named after the divine bow of Lord Shiva ('Pinaka'), this weapon was combat-proven in the 1999 Kargil War where it neutralized fortified Pakistani positions on mountain tops with rapid area saturation fire.",
    combatHistoryOrMilestone: "In 2022, Armenia signed an export agreement with India to acquire multiple Pinaka MBRL regiments, marking a landmark achievement for Indian defence exports.",
    examHighlights: [
      "Named after 'Pinaka', the divine bow of Lord Shiva.",
      "Extensively deployed in the 1999 Kargil War to saturate enemy gun positions.",
      "First major rocket artillery system exported by India (acquired by Armenia)."
    ],
    imageBgGradient: "from-orange-950 via-stone-900 to-red-950"
  }
];
