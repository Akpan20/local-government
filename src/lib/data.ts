
import type { LucideIcon } from 'lucide-react';
import { Briefcase, CheckCircle, ClipboardList, Eye, FileText, Users, Zap, Lightbulb, ShieldCheck, Leaf, Hammer, Handshake, GraduationCap, Camera as CameraIcon, ScrollText, MapPin, Building2, AlertOctagon } from 'lucide-react';
import type { User as PrismaUser, Role as PrismaRole, PollOption as PrismaPollOption, ReportType as PrismaReportType, ReportStatus as PrismaReportStatus } from '@prisma/client';


// LGA Information
export const lgaInfo = {
  name: "Ibiono Ibom LGA",
  chairmanName: "Rt. Hon. Asuakak Umoh",
  contactEmail: "contact@ibionoibom.akwaibom.gov.ng", // Example email
  contactPhone: "(234) 800-000-0000", // Example phone
  overview: "Welcome to the official website of Ibiono Ibom Local Government Area. We are dedicated to serving our community with transparency, efficiency, and a commitment to progress. Explore our services, stay updated with announcements, and learn about our achievements under the leadership of our Chairman.",
  address: "Local Government Secretariat, Oko Ita, Ibiono Ibom, Akwa Ibom State, Nigeria",
  officeHours: "Monday - Friday, 8:00 AM - 4:00 PM",
  socialMedia: {
    twitter: "https://x.com/ibionoibomlga_example",
    facebook: "https://facebook.com/ibionoibomlga_example",
    instagram: "https://instagram.com/ibionoibomlga_example",
    linkedin: "https://linkedin.com/company/ibionoibomlga_example",
  },
  coordinates: {
    lat: 5.1810, // Approximate coordinates for Ibiono Ibom
    lng: 7.8803, // Approximate coordinates for Ibiono Ibom
  },
  lgaHistoryTitle: "A Brief History of Ibiono Ibom LGA",
  lgaHistory: [
    "Ibiono Ibom is a prominent Local Government Area in Akwa Ibom State, Nigeria, created on December 5th, 1996, by the then Head of State, General Sani Abacha. It was carved out of the Itu Local Government Area.",
    "The people of Ibiono Ibom are predominantly of the Ibibio ethnic group, known for their rich cultural heritage, vibrant traditions, and significant contributions to the socio-economic landscape of Akwa Ibom State. The LGA is comprised of 11 Wards and numerous villages, each with distinct customs but united by a common ancestry and language.",
    "Historically, Ibiono Ibom has been a center for agriculture, with fertile lands yielding crops like palm produce, cassava, yam, and vegetables. It is also recognized for its highly educated populace, contributing significantly to the human capital of the state and nation.",
    "The administrative headquarters of Ibiono Ibom LGA is located at Oko Ita. Since its inception, the LGA has been steered by various chairmen and administrators who have worked towards fostering development in critical sectors such as education, healthcare, infrastructure, and economic empowerment. Notable landmarks include [Mention specific landmarks or historical sites if known, otherwise, this can be generic or removed, e.g., various community markets and educational institutions].",
    "Ibiono Ibom is bordered by Itu, Ikono, Ini, Uyo, and Ikot Ekpene Local Government Areas, as well as Cross River State. This strategic location has facilitated trade and cultural exchange throughout its history. The LGA continues to evolve, balancing its rich traditions with modern development aspirations, aiming to improve the quality of life for all its residents."
  ]
};

// Services
export interface Service {
  id: string;
  name: string;
  description: string;
  link?: string;
  contact?: string;
  icon: LucideIcon;
  category: string;
}
export const services: Service[] = [
  { id: "1", name: "Waste Management", description: "Regular waste collection and recycling programs.", link: "/services/waste-management", icon: Zap, category: "Utilities" },
  { id: "2", name: "Community Health Clinic", description: "Affordable healthcare services for residents.", contact: `health@${lgaInfo.contactEmail.split('@')[1]}`, icon: CheckCircle, category: "Health" },
  { id: "3", name: "Business Permits", description: "Apply for or renew business permits and licenses.", link: "/services/business-permits", icon: Briefcase, category: "Business" },
  { id: "4", name: "Public Library", description: "Access to books, digital resources, and community programs.", link: "/services/library", icon: ClipboardList, category: "Education" },
  { id: "5", name: "Road Maintenance", description: "Reporting potholes and road repair requests.", contact: `roads@${lgaInfo.contactEmail.split('@')[1]}`, icon: Eye, category: "Infrastructure" },
  { id: "6", name: "Parks and Recreation", description: "Information on local parks, sports facilities, and recreational programs.", link: "/services/parks", icon: Leaf, category: "Recreation" },
  { id: "7", name: "Security Services", description: "Local law enforcement and community policing initiatives.", contact: `security@${lgaInfo.contactEmail.split('@')[1]}`, icon: ShieldCheck, category: "Safety" },
  { id: "8", name: "Urban Planning", description: "Zoning regulations and development applications.", link: "/services/planning", icon: Hammer, category: "Development" },
];

// Announcements
export interface Announcement {
  id: string;
  title: string;
  date: string;
  content: string;
  category: "General" | "Event" | "Notice" | "Urgent";
}
export const announcements: Announcement[] = [
  { id: "1", title: "Annual Town Hall Meeting", date: "2024-08-15", content: "Join us for the annual town hall meeting to discuss community development and upcoming projects in Ibiono Ibom.", category: "Event" },
  { id: "2", title: "Road Closure Notification: Oko Ita Main Road", date: "2024-07-30", content: "Oko Ita Main Road will be closed for repairs from August 5th to August 7th between 9 AM and 5 PM.", category: "Notice" },
  { id: "3", title: "New Recycling Program Launch in Ibiono Ibom", date: "2024-07-20", content: "Our new enhanced recycling program starts next month. Learn more about the changes.", category: "General" },
  { id: "4", title: "Heat Advisory Issued for Akwa Ibom", date: "2024-07-28", content: "A heat advisory is in effect. Please stay hydrated and check on vulnerable neighbors. Cooling centers are open at designated locations in Ibiono Ibom.", category: "Urgent" },
];

// Officials
export interface Official {
  id: string;
  name: string;
  title: string;
  imageUrl: string;
  bio?: string;
  dataAiHint?: string;
}
export const officials: Official[] = [
  { id: "1", name: "Rt. Hon. Asuakak Umoh", title: "Chairman", imageUrl: "https://picsum.photos/seed/chairman-umo/400/400", bio: "Rt. Hon. Umoh serves as the Chairman of Ibiono Ibom LGA, focusing on sustainable development, youth empowerment, and community engagement." , dataAiHint: "professional man african" },
  { id: "2", name: "Mr. David Lee", title: "Vice Chairman", imageUrl: "https://picsum.photos/seed/deputy/400/400", bio: "Mr. Lee supports the Chairman and oversees infrastructure projects and public works.", dataAiHint: "professional man" },
  { id: "3", name: "Ms. Aisha Khan", title: "Council Secretary", imageUrl: "https://picsum.photos/seed/secretary/400/400", bio: "Ms. Khan manages administrative affairs and council records for Ibiono Ibom LGA.", dataAiHint: "professional woman portrait" },
  { id: "4", name: "Mr. Robert Chen", title: "Treasurer", imageUrl: "https://picsum.photos/seed/treasurer/400/400", bio: "Mr. Chen is responsible for Ibiono Ibom LGA's financial planning and management.", dataAiHint: "professional man suit" },
];

// Achievements
export interface Achievement {
  id: string;
  title: string;
  date: string;
  description: string;
  imageUrl?: string;
  icon?: LucideIcon;
  dataAiHint?: string;
}
export const achievements: Achievement[] = [
  { id: "1", title: "Best LGA in Rural Development Award 2023", date: "2023-11-01", description: "Ibiono Ibom LGA recognized for outstanding efforts in rural infrastructure and agricultural development.", icon: Leaf, imageUrl: "https://picsum.photos/seed/ruralaward/600/400", dataAiHint: "community award" },
  { id: "2", title: "Launch of Digital Skills Acquisition Program", date: "2024-03-15", description: "Successfully launched a free digital skills program for youths in Ibiono Ibom, empowering over 500 participants.", icon: GraduationCap, imageUrl: "https://picsum.photos/seed/digiskills/600/400", dataAiHint: "students computer lab" },
  { id: "3", title: "Infrastructure Upgrade: New Market Complex", date: "2024-06-01", description: "Completed the construction of the new Central Market Complex in Oko Ita, boosting local commerce.", icon: Hammer, imageUrl: "https://picsum.photos/seed/marketcomplex/600/400", dataAiHint: "modern market" },
  { id: "4", title: "Community Health Outreach Success", date: "2023-09-20", description: "Conducted a successful LGA-wide health outreach program, providing free medical check-ups and treatments to over 2000 residents.", icon: Handshake, imageUrl: "https://picsum.photos/seed/healthoutreach/600/400", dataAiHint: "medical team community" },
];

// Polls
// Exporting PrismaPollOption type to align with backend if needed directly,
// but generally frontend PollOption might be slightly different (e.g. no pollId if nested)
export type { PrismaPollOption }; 
export interface PollOption extends Omit<PrismaPollOption, 'pollId' | 'id' > { // Frontend might not need id/pollId if options are part of Poll object
  id?: string; // Keep id optional as it might be useful
  votes: number; // votes are essential for display
}


export interface Poll {
  id: string;
  question: string;
  options: PollOption[]; // Use the frontend-specific PollOption or a version of PrismaPollOption
  createdAt: string; // ISO Date string
  endsAt: string; // ISO Date string
  authorId: string;
  author?: Pick<PrismaUser, 'id' | 'name' | 'email'>; // Author details
  isActive?: boolean; // Dynamically determined
  totalVotes?: number;
  userVotedOption?: string | null; // Option.value for which the user voted
}


// Initial data for polls, to be used by prisma/seed.ts
// Note: authorId will need to be set to a valid seeded user ID.
// endsAt will be calculated (e.g., 7 days from createdAt).
// Adjusted to better match the structure expected by Prisma seed for options (label, value)
export const initialPollsData: Omit<Poll, 'isActive' | 'author' | 'userVotedOption' | 'totalVotes' | 'createdAt' | 'endsAt' | 'authorId' | 'options'> & { options: { label: string, value: string, votes: number }[], endsInDays?: number, authorEmail?: string }[] = [
  {
    id: "poll_1_ibiono_abc",
    question: "What is the most important issue for Ibiono Ibom LGA to focus on in the next year?",
    options: [
      { label: "Roads & Infrastructure", value: "infrastructure_roads", votes: 78 },
      { label: "Security Improvement", value: "security_improvement", votes: 52 },
      { label: "Job Creation for Youths", value: "job_creation_youths", votes: 95 },
      { label: "Primary Healthcare Access", value: "healthcare_access", votes: 41 },
    ],
    endsInDays: 7, // For seeding logic
    authorEmail: "admin@lga.com" // For seeding logic to find author
  },
  {
    id: "poll_2_ibiono_def",
    question: "How satisfied are you with the current primary education system in Ibiono Ibom?",
    options: [
      { label: "Very Satisfied", value: "very_satisfied_edu", votes: 153 },
      { label: "Satisfied", value: "satisfied_edu", votes: 110 },
      { label: "Neutral", value: "neutral_edu", votes: 35 },
      { label: "Dissatisfied", value: "dissatisfied_edu", votes: 15 },
      { label: "Very Dissatisfied", value: "very_dissatisfied_edu", votes: 7 },
    ],
    endsInDays: 0, // For seeding an already ended poll
    authorEmail: "admin@lga.com"
  },
];


// Community Leaders
export interface ParamountRuler {
  id: string;
  name: string;
  title: string;
  imageUrl: string;
  bio?: string;
  dataAiHint?: string;
}

export interface VillageHead {
  id: string;
  name: string;
  title: string;
  villageName: string;
  imageUrl: string;
  bio?: string;
  dataAiHint?: string;
}

export const paramountRuler: ParamountRuler = {
  id: "pruler_ibiono_1",
  name: "His Royal Majesty, Edidem (Dr.) Ime Udo Usoro", // Placeholder, replace with actual name
  title: `The Paramount Ruler of Ibiono Ibom`,
  imageUrl: "https://picsum.photos/seed/ibiono-paramount/400/400",
  bio: "A highly respected traditional leader, custodian of culture and traditions in Ibiono Ibom. Known for his wisdom, commitment to peace, and fostering community development within the LGA.",
  dataAiHint: "royal traditional attire nigeria"
};

export const villageHeads: VillageHead[] = [
  {
    id: "vh_ib_1",
    name: "Eteidung Okon Akpan", // Placeholder
    title: "Village Head",
    villageName: "Ikot Ambang", // Example village in Ibiono Ibom
    imageUrl: "https://picsum.photos/seed/ibiono-vh-1/300/300",
    bio: "Leads Ikot Ambang with a focus on community mobilization and agricultural development. Championed several local initiatives.",
    dataAiHint: "elderly man african traditional"
  },
  {
    id: "vh_ib_2",
    name: "Obongawan Grace Etim", // Placeholder
    title: "Village Head",
    villageName: "Use Ndon", // Example village in Ibiono Ibom
    imageUrl: "https://picsum.photos/seed/ibiono-vh-2/300/300",
    bio: "Dedicated to improving local market facilities and women empowerment in Use Ndon. Known for her strong community advocacy.",
    dataAiHint: "woman leader african traditional"
  },
  {
    id: "vh_ib_3",
    name: "Chief Effiong Bassey", // Placeholder
    title: "Village Head",
    villageName: "Ikot Ekeya", // Example village in Ibiono Ibom
    imageUrl: "https://picsum.photos/seed/ibiono-vh-3/300/300",
    bio: "A strong advocate for education and youth development in Ikot Ekeya. He has facilitated scholarships for many students.",
    dataAiHint: "man traditional attire nigeria"
  },
  {
    id: "vh_ib_4",
    name: "Eteidung Uduak James", // Placeholder
    title: "Village Head",
    villageName: "Oko Ata", // Example village in Ibiono Ibom
    imageUrl: "https://picsum.photos/seed/ibiono-vh-4/300/300",
    bio: "Promotes peace, security, and inter-community projects in Oko Ata. A patron of local arts and culture.",
    dataAiHint: "community leader nigeria portrait"
  }
];

// Tourist Attractions
export interface TouristAttraction {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  location: string;
  dataAiHint?: string;
  icon?: LucideIcon;
}

export const touristAttractions: TouristAttraction[] = [
  {
    id: "ta_ib_1",
    name: "Ibom Tropicana Entertainment Centre (Proximity)",
    description: "While not in Ibiono Ibom, its proximity offers access to a modern leisure and business resort with a cinema, shopping mall, hotel, and theme park.",
    imageUrl: "https://picsum.photos/seed/tropicana-akwaibom/600/400",
    location: "Uyo (near Ibiono Ibom)",
    dataAiHint: "modern resort building",
    icon: CameraIcon
  },
  {
    id: "ta_ib_2",
    name: "Traditional Weaving Centers",
    description: "Discover local artisans at work creating intricate traditional Akwa Ibom fabrics and crafts. A great place to buy authentic souvenirs.",
    imageUrl: "https://picsum.photos/seed/ibiono-weaving/600/400",
    location: "Various villages, Ibiono Ibom",
    dataAiHint: "traditional weaving craft",
    icon: Users
  },
  {
    id: "ta_ib_3",
    name: "Ibiono Ibom Cultural Festival (Seasonal)",
    description: "Experience the vibrant culture of Ibiono Ibom during its annual festivals, featuring traditional dances, masquerades, and local cuisine.",
    imageUrl: "https://picsum.photos/seed/ibiono-festival/600/400",
    location: "Oko Ita & various locations",
    dataAiHint: "cultural festival dance",
    icon: CameraIcon
  },
  {
    id: "ta_ib_4",
    name: "Rolling Hills and Scenic Farmlands",
    description: "Enjoy the serene countryside views, with picturesque rolling hills and expansive farmlands typical of the region.",
    imageUrl: "https://picsum.photos/seed/ibiono-farmland/600/400",
    location: "Throughout Ibiono Ibom",
    dataAiHint: "green hills farmland",
    icon: Leaf
  },
];

// Wards and Villages
export interface Village {
  id: string;
  name: string;
}

export interface Ward {
  id: string;
  name: string;
  councillorName?: string; // Optional
  villages: Village[];
}

export const wards: Ward[] = [
  {
    id: "ward_1",
    name: "IBIONO CENTRAL I",
    villages: [
      { id: "v1_1", name: "Ikot Adafun" },
      { id: "v1_2", name: "Ikot Akpa Edet" },
      { id: "v1_3", name: "Ikot Akpan Abasi" },
      { id: "v1_4", name: "Ikot Amba" },
      { id: "v1_5", name: "Ikot Ekpene" },
      { id: "v1_6", name: "Ntan Obu" },
      { id: "v1_7", name: "Oko Ita" },
    ],
  },
  {
    id: "ward_2",
    name: "IBIONO CENTRAL II",
    villages: [
      { id: "v2_1", name: "Ikot Inyang" },
      { id: "v2_2", name: "Ikot Obong" },
      { id: "v2_3", name: "Ikot Okure" },
      { id: "v2_4", name: "Mbiafun" },
      { id: "v2_5", name: "Nung Ukim" },
    ],
  },
  {
    id: "ward_3",
    name: "IBIONO EASTERN I",
    villages: [
      { id: "v3_1", name: "Afaha Obio Enen" },
      { id: "v3_2", name: "Ikot Ekop" },
      { id: "v3_3", name: "Ikot Esop" },
      { id: "v3_4", name: "Ikot Obong Otoro" },
      { id: "v3_5", name: "Obio Ibiono" },
    ],
  },
  {
    id: "ward_4",
    name: "IBIONO EASTERN II",
    villages: [
      { id: "v4_1", name: "Ididep" },
      { id: "v4_2", name: "Idoro" },
      { id: "v4_3", name: "Ikot Uneke" },
      { id: "v4_4", "name": "Nkana" },
    ],
  },
  {
    id: "ward_5",
    name: "IBIONO NORTHERN I",
    villages: [
      { id: "v5_1", name: "Ikot Esu" },
      { id: "v5_2", name: "Ikot Eyo" },
      { id: "v5_3", name: "Ikot Oto" },
      { id: "v5_4", name: "Ntan Ekere" },
      { id: "v5_5", name: "Use Ndon" },
    ],
  },
  {
    id: "ward_6",
    name: "IBIONO NORTHERN II",
    villages: [
      { id: "v6_1", name: "Ikot Edim" },
      { id: "v6_2", name: "Ikot Inyang Otu" },
      { id: "v6_3", name: "Ikot Oku" },
      { id: "v6_4", name: "Ikot Udoe" },
      { id: "v6_5", name: "Mbiabong" },
    ],
  },
  {
    id: "ward_7",
    name: "IBIONO SOUTHERN I",
    villages: [
      { id: "v7_1", name: "Afaha Nsai" },
      { id: "v7_2", name: "Ikot Ambang" },
      { id: "v7_3", name: "Ikot Eba" },
      { id: "v7_4", name: "Ikot Ekeya" },
      { id: "v7_5", name: "Ikot Essien" },
    ],
  },
  {
    id: "ward_8",
    name: "IBIONO SOUTHERN II",
    villages: [
      { id: "v8_1", name: "Ikot Akpan Nya" },
      { id: "v8_2", name: "Ikot Ambit" },
      { id: "v8_3", name: "Ikot Antia" },
      { id: "v8_4", name: "Ikot Esedo" },
      { id: "v8_5", name: "Ikot Obio Asan" },
    ],
  },
  {
    id: "ward_9",
    name: "IBIONO WESTERN I",
    villages: [
      { id: "v9_1", name: "Ikot Abasi" },
      { id: "v9_2", name: "Ikot Ada Utor" },
      { id: "v9_3", name: "Ikot Akpabio" },
      { id: "v9_4", name: "Ikot Iko" },
      { id: "v9_5", name: "Mbak Ekpe" },
    ],
  },
  {
    id: "ward_10",
    name: "IBIONO WESTERN II",
    villages: [
      { id: "v10_1", name: "Ikot Andem" },
      { id: "v10_2", name: "Ikot Edet" },
      { id: "v10_3", name: "Ikot Ekpuk" },
      { id: "v10_4", name: "Ikot Enwene" },
      { id: "v10_5", name: "Ikot Otu" },
    ],
  },
  {
    id: "ward_11",
    name: "IKPANYA",
    villages: [
      { id: "v11_1", name: "Afaha Ikpanya" },
      { id: "v11_2", name: "Ikot Akpa Ndua" },
      { id: "v11_3", name: "Ikot Ekpenyong" },
      { id: "v11_4", name: "Ikot Essien Ikpanya" },
      { id: "v11_5", name: "Nung Okubo" },
    ],
  },
];

// Citizen Report (for reference, data is dynamic, not static)
export interface CitizenReport {
  id: string;
  reportType: PrismaReportType;
  description: string;
  locationText?: string;
  latitude?: number;
  longitude?: number;
  // imageUrl?: string;
  status: PrismaReportStatus;
  userId?: string; // Optional ObjectId string
  user?: Pick<PrismaUser, 'id' | 'name' | 'email'>; // Optional user details
  createdAt: string; // ISO Date string
  updatedAt: string; // ISO Date string
}
