export interface PartnerCompany {
  id: string;
  name: string;
  logo: string;
  shortDesc: string;
  longDesc: string;
  leadPerson: string;
  role: string;
  specialties: string[];
  projectsCount: number;
  featuredQuote: string;
  contactEmail: string;
  websiteUrl?: string;
  bgColorCss: string;
  textColorCss: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fullStory: string;
  category: "Software" | "VR & Arquitectura" | "Sustentabilidad" | "Social & Educativo";
  impactMetric: {
    value: string;
    label: string;
  };
  partnerId: string; // ID of the associated company
  technologies: string[];
  imageUrl: string;
  featured: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  companyName: string;
  bio: string;
  avatarSeed: string; // seed for robohash or UI representations
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  fullText: string;
  date: string;
  category: "Tecnología" | "Sustentabilidad" | "Ecosistema" | "Institucional" | string;
  imageUrl: string;
  readTime: string;
  tags?: string[];
  published?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Talleres" | "Prototipos" | "Sedes" | "Eventos";
  description: string;
  imageUrl: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  date: string;
}
