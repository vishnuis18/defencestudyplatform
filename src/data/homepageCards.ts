export interface HomepageSectionCard {
  id: string;
  title: string;
  hindiTitle: string;
  shortDescription: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
  tag: string;
  accent: "amber" | "orange" | "cyan" | "emerald" | "purple";
  gridClasses: string;
  minHeightClass: string;
}

export const HOMEPAGE_VISUAL_CARDS: HomepageSectionCard[] = [
  {
    id: "heroes",
    title: "Heroes",
    hindiTitle: "परमवीर एवं अमर बलिदानी",
    shortDescription: "Stories of courage and supreme sacrifice",
    href: "/heroes",
    imageUrl: "/images/heroes-cover.jpg",
    imageAlt: "War Heroes of India - Historical portraits of decorated Indian military heroes",
    tag: "Stories of Supreme Sacrifice",
    accent: "amber",
    gridClasses: "col-span-1 md:col-span-2 lg:col-span-7",
    minHeightClass: "min-h-[340px] sm:min-h-[380px] lg:min-h-[420px]"
  },
  {
    id: "armed-forces",
    title: "Armed Forces",
    hindiTitle: "भारतीय सशस्त्र सेनाएं",
    shortDescription: "Guardians of India's land, skies, and seas",
    href: "/armed-forces",
    imageUrl: "/images/armed-forces-cover.jpg",
    imageAlt: "Indian Armed Forces - Tri-Services representation with Army, Navy, Air Force, warship, aircraft and the National Tricolour",
    tag: "Army • Navy • Air Force • Coast Guard",
    accent: "orange",
    gridClasses: "col-span-1 md:col-span-1 lg:col-span-5",
    minHeightClass: "min-h-[320px] sm:min-h-[360px] lg:min-h-[420px]"
  },
  {
    id: "tech-missiles",
    title: "Tech & Missiles",
    hindiTitle: "सामरिक तकनीक एवं प्रक्षेपास्त्र",
    shortDescription: "Indigenous firepower, aerospace, and strategic systems",
    href: "/technology",
    imageUrl: "https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Strategic missile launch ascending into evening sky with powerful thrust plume",
    tag: "BrahMos • Agni • Tejas • Vikrant",
    accent: "cyan",
    gridClasses: "col-span-1 md:col-span-1 lg:col-span-5",
    minHeightClass: "min-h-[320px] sm:min-h-[360px] lg:min-h-[400px]"
  },
  {
    id: "wars-operations",
    title: "Wars & Operations",
    hindiTitle: "ऐतिहासिक युद्ध एवं सैन्य अभियान",
    shortDescription: "Historic battlefields, decisive victories, and tactical campaigns",
    href: "/history-operations",
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Towering mountain ridges reminiscent of the Kargil and Himalayan battlegrounds",
    tag: "1947 • 1962 • 1965 • 1971 • 1999 Kargil",
    accent: "amber",
    gridClasses: "col-span-1 md:col-span-2 lg:col-span-7",
    minHeightClass: "min-h-[340px] sm:min-h-[380px] lg:min-h-[400px]"
  },
  {
    id: "medal-explorer",
    title: "Medal Explorer",
    hindiTitle: "वीरता पदक एवं अलंकरण",
    shortDescription: "Param Vir Chakra and badges of ultimate valor",
    href: "/gallantry-awards",
    imageUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Medals and ceremonial honours displayed with dignity on dark velvet",
    tag: "PVC • MVC • VrC • Ashok Chakra",
    accent: "amber",
    gridClasses: "col-span-1 md:col-span-1 lg:col-span-4",
    minHeightClass: "min-h-[300px] sm:min-h-[340px] lg:min-h-[360px]"
  },
  {
    id: "strategic-map",
    title: "Strategic Map",
    hindiTitle: "रणनीतिक मानचित्र एवं सीमाएं",
    shortDescription: "Tactical frontiers, command headquarters, and operational borders",
    href: "/strategic-map",
    imageUrl: "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Illuminated cartographic radar map displaying tactical geography and strategic frontiers",
    tag: "Line of Control • LAC • Coastal Radar",
    accent: "cyan",
    gridClasses: "col-span-1 md:col-span-1 lg:col-span-4",
    minHeightClass: "min-h-[300px] sm:min-h-[340px] lg:min-h-[360px]"
  },
  {
    id: "institutions",
    title: "Defence Institutions",
    hindiTitle: "सैन्य प्रशिक्षण एवं अनुसंधान संस्थान",
    shortDescription: "Cradles of military leadership and strategic research",
    href: "/institutions",
    imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Majestic historic military academy quadrangle representing NDA and IMA",
    tag: "NDA • IMA • INA • AFA • DRDO",
    accent: "emerald",
    gridClasses: "col-span-1 md:col-span-2 lg:col-span-4",
    minHeightClass: "min-h-[300px] sm:min-h-[340px] lg:min-h-[360px]"
  },
  {
    id: "exam-mode",
    title: "Defence Exam Mode",
    hindiTitle: "रक्षा परीक्षा अभ्यास मंच",
    shortDescription: "Comprehensive practice simulator for NDA, CDS & AFCAT",
    href: "/exam-mode",
    imageUrl: "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Tactical notes, military history manuals and preparation materials",
    tag: "Timed Quizzes • SSB Interview GK • MCQs",
    accent: "emerald",
    gridClasses: "col-span-1 md:col-span-1 lg:col-span-6",
    minHeightClass: "min-h-[320px] sm:min-h-[360px] lg:min-h-[380px]"
  },
  {
    id: "ai-tutor",
    title: "Ask Defence AI",
    hindiTitle: "वीर एआई - रक्षा ज्ञान गुरु",
    shortDescription: "Intelligent mentor for military doctrine, history, and exams",
    href: "/ai-tutor",
    imageUrl: "https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Futuristic tactical digital intelligence network and AI interface",
    tag: "Doctrinal Analysis • Weapon Comparison",
    accent: "cyan",
    gridClasses: "col-span-1 md:col-span-1 lg:col-span-6",
    minHeightClass: "min-h-[320px] sm:min-h-[360px] lg:min-h-[380px]"
  }
];
