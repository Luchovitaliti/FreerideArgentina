export interface Athlete {
  id: number;
  name: string;
  nationality: string;
  flag: string;
  category: "Men's Ski" | "Women's Ski" | "Men's Snowboard" | "Women's Snowboard" | "Junior";
  points: number;
  rank: number;
  hometown: string;
  bio: string;
  achievements: string[];
  image: string;
}

export interface Event {
  id: number;
  name: string;
  location: string;
  province: string;
  date: string;
  endDate: string;
  category: string;
  difficulty: "Pro" | "Challenger" | "Qualifier" | "Junior";
  status: "upcoming" | "past" | "live";
  description: string;
  elevation: string;
  vertical: string;
  image: string;
  resortLogo?: string;
}

export interface Sponsor {
  id: number;
  name: string;
  tier: "Title" | "Gold" | "Silver" | "Partner";
  website: string;
  logo: string;
  description?: string;
}

export interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  readTime: string;
}

export const athletes: Athlete[] = [
  {
    id: 1,
    name: "Agos Vietti",
    nationality: "Argentina",
    flag: "🇦🇷",
    category: "Women's Ski",
    points: 3200,
    rank: 1,
    hometown: "Argentina",
    bio: "Fruto de su buen desempeño en el campeonato sudamericano logró clasificar al Freeride World Tour 2026 donde quedó 5ta en la general y primera en la competencia realizada en Val Thorens.",
    achievements: ["1ra en Val Thorens FWT 2026", "5ta General FWT 2026", "1ra Argentina en FWT"],
    image: "/athletes/agos-vietti.jpg",
  },
  {
    id: 2,
    name: "Dante Ginaca",
    nationality: "Argentina",
    flag: "🇦🇷",
    category: "Men's Ski",
    points: 2980,
    rank: 1,
    hometown: "Argentina",
    bio: "5to en los Challengers 2025 quedando a solo una posición de clasificar al Freeride World Tour. Logró clasificar al FIS Freeride World Championships 2026 donde obtuvo un histórico 7mo puesto.",
    achievements: ["7mo FIS Freeride Worlds 2026", "5to FWT Challengers 2025", "Clasificado FWT"],
    image: "/athletes/dante-ginaca.jpg",
  },
  {
    id: 3,
    name: "Tomi Castelli",
    nationality: "Argentina",
    flag: "🇦🇷",
    category: "Men's Ski",
    points: 2750,
    rank: 2,
    hometown: "Argentina",
    bio: "4to en una competencia Challengers 2025 y clasificado al FIS Freeride World Championships 2026. Una de las grandes promesas del freeride argentino en el circuito internacional.",
    achievements: ["Clasificado FIS Worlds 2026", "4to FWT Challengers 2025", "Top Rider FRA 2025"],
    image: "/athletes/tomi-castelli.jpg",
  },
];

export const events: Event[] = [
  {
    id: 1,
    name: "Laderas Perito Moreno Open",
    location: "Laderas, Cerro Perito Moreno",
    province: "Santa Cruz",
    date: "2026-07-30",
    endDate: "2026-08-03",
    category: "Adulto 2★ · Junior 2★",
    difficulty: "Challenger",
    status: "upcoming",
    description: "Apertura de temporada en las legendarias laderas del Cerro Perito Moreno. Terreno alpino de alta montaña en la Patagonia austral con condiciones de nieve seca excepcionales.",
    elevation: "2350m",
    vertical: "700m",
    image: "/events/perito-moreno.jpg",
    resortLogo: "/ski-resorts/Laderas.svg",
  },
  {
    id: 2,
    name: "Cerro Bayo Open",
    location: "Cerro Bayo",
    province: "Neuquén",
    date: "2026-08-05",
    endDate: "2026-08-13",
    category: "Adulto 3★ · Junior 2★",
    difficulty: "Pro",
    status: "upcoming",
    description: "Segunda parada del circuito en Villa La Angostura. Adultos compiten del 5 al 9 de agosto (3★), la categoría Junior del 9 al 13 (2★). Terreno variado sobre el lago Nahuel Huapi.",
    elevation: "1782m",
    vertical: "500m",
    image: "/events/bayo.jpg",
    resortLogo: "/ski-resorts/Cerro Bayo.svg",
  },
  {
    id: 3,
    name: "Las Leñas FSA Open",
    location: "Las Leñas",
    province: "Mendoza",
    date: "2026-08-27",
    endDate: "2026-09-04",
    category: "Adulto 3★FSA · Junior 2★FSA",
    difficulty: "Pro",
    status: "upcoming",
    description: "La parada estelar del circuito en la meca del polvo argentino. Válido como clasificatorio FSA (3★). Junior del 27/8 al 1/9 · Adultos del 30/8 al 4/9. Altitud máxima del circuito.",
    elevation: "3430m",
    vertical: "950m",
    image: "/events/lasleñas.jpg",
    resortLogo: "/ski-resorts/Las LEñas.svg",
  },
  {
    id: 4,
    name: "Cerro Martial – Fin del Mundo",
    location: "Cerro Martial",
    province: "Tierra del Fuego",
    date: "2026-09-10",
    endDate: "2026-09-14",
    category: "Adulto 2★ · Junior 2★",
    difficulty: "Challenger",
    status: "upcoming",
    description: "Gran final de temporada en el Parque del Fin del Mundo, Ushuaia. La competencia más austral del planeta, con el Canal Beagle de fondo. Una experiencia única en el mundo.",
    elevation: "1050m",
    vertical: "420m",
    image: "/events/cerro-martial.jpg",
    resortLogo: "/ski-resorts/Cerro martial.svg",
  },
];

export const sponsors: Sponsor[] = [
  // Title Sponsors
  {
    id: 1,
    name: "Patagonia",
    tier: "Title",
    website: "https://patagonia.com",
    logo: "/sponsors/patagonia.svg",
    description: "Proveedor oficial de ropa técnica",
  },
  // Gold Sponsors
  {
    id: 2,
    name: "Red Bull",
    tier: "Gold",
    website: "https://redbull.com",
    logo: "/sponsors/redbull.svg",
    description: "Energy partner oficial",
  },
  {
    id: 3,
    name: "Völkl",
    tier: "Gold",
    website: "https://volkl.com",
    logo: "/sponsors/volkl.svg",
    description: "Proveedor oficial de esquís",
  },
  // Silver Sponsors
  {
    id: 4,
    name: "Salomon",
    tier: "Silver",
    website: "https://salomon.com",
    logo: "/sponsors/salomon.svg",
  },
  {
    id: 5,
    name: "Osprey",
    tier: "Silver",
    website: "https://osprey.com",
    logo: "/sponsors/osprey.svg",
  },
  {
    id: 6,
    name: "GoPro",
    tier: "Silver",
    website: "https://gopro.com",
    logo: "/sponsors/gopro.svg",
  },
  // Partners
  {
    id: 7,
    name: "Catedral Alta Patagonia",
    tier: "Partner",
    website: "https://catedralaltapatagonia.com",
    logo: "/sponsors/catedral.svg",
  },
  {
    id: 8,
    name: "Las Leñas",
    tier: "Partner",
    website: "https://laslenas.com",
    logo: "/sponsors/laslenas.svg",
  },
  {
    id: 9,
    name: "Secretaría de Turismo",
    tier: "Partner",
    website: "https://turismo.gob.ar",
    logo: "/sponsors/turismo.svg",
  },
  {
    id: 10,
    name: "Burton",
    tier: "Partner",
    website: "https://burton.com",
    logo: "/sponsors/burton.svg",
  },
];

export const newsItems: NewsItem[] = [
  {
    id: 1,
    title: "Matías Fernández confirma defensa de título en Catedral 2026",
    excerpt: "El campeón reinante ya se encuentra en período de preparación específica para la temporada que promete ser histórica.",
    category: "Atletas",
    date: "2026-06-01",
    image: "/news/news1.jpg",
    readTime: "3 min",
  },
  {
    id: 2,
    title: "Record de inscripciones para la temporada 2026",
    excerpt: "Más de 450 riders de 18 países se han pre-inscripto para la temporada 2026, marcando un récord histórico para Freeride Argentina.",
    category: "Noticias",
    date: "2026-05-28",
    image: "/news/news2.jpg",
    readTime: "2 min",
  },
  {
    id: 3,
    title: "Las Leñas anuncia mejoras para la temporada de competencias",
    excerpt: "El icónico centro de ski mendocino presentó un plan de inversión de 2 millones de dólares para mejorar la infraestructura competitiva.",
    category: "Venues",
    date: "2026-05-20",
    image: "/news/news3.jpg",
    readTime: "4 min",
  },
];

export const rankingsData = {
  menSki: [
    { rank: 1, name: "Matías Fernández", nationality: "🇦🇷", points: 2840, events: 5 },
    { rank: 2, name: "Carlos Vega", nationality: "🇨🇱", points: 2620, events: 5 },
    { rank: 3, name: "Pablo Herrera", nationality: "🇦🇷", points: 2480, events: 4 },
    { rank: 4, name: "Rodrigo Castillo", nationality: "🇨🇱", points: 2310, events: 5 },
    { rank: 5, name: "Marco Villalobos", nationality: "🇨🇱", points: 2190, events: 4 },
    { rank: 6, name: "Ignacio Pereira", nationality: "🇧🇷", points: 2050, events: 5 },
    { rank: 7, name: "Sebastián Mora", nationality: "🇦🇷", points: 1890, events: 3 },
    { rank: 8, name: "Felipe Donoso", nationality: "🇨🇱", points: 1720, events: 4 },
  ],
  womenSki: [
    { rank: 1, name: "Valentina Ruiz", nationality: "🇦🇷", points: 2650, events: 5 },
    { rank: 2, name: "Isabella Santos", nationality: "🇧🇷", points: 2420, events: 4 },
    { rank: 3, name: "Camila Torres", nationality: "🇺🇾", points: 2100, events: 5 },
    { rank: 4, name: "Fernanda López", nationality: "🇦🇷", points: 1980, events: 4 },
    { rank: 5, name: "Sofía Riquelme", nationality: "🇨🇱", points: 1850, events: 3 },
    { rank: 6, name: "Mariana Costa", nationality: "🇧🇷", points: 1720, events: 5 },
  ],
  menSnow: [
    { rank: 1, name: "Javier Molina", nationality: "🇦🇷", points: 2780, events: 5 },
    { rank: 2, name: "Diego Sánchez", nationality: "🇨🇱", points: 2520, events: 5 },
    { rank: 3, name: "Tomás Bravo", nationality: "🇦🇷", points: 2350, events: 4 },
    { rank: 4, name: "Nicolás Vargas", nationality: "🇨🇱", points: 2180, events: 5 },
    { rank: 5, name: "Emilio Reyes", nationality: "🇲🇽", points: 2020, events: 4 },
  ],
  womenSnow: [
    { rank: 1, name: "Ana González", nationality: "🇦🇷", points: 2380, events: 5 },
    { rank: 2, name: "Laura Méndez", nationality: "🇦🇷", points: 2210, events: 4 },
    { rank: 3, name: "Pilar Arroyo", nationality: "🇨🇱", points: 2050, events: 5 },
    { rank: 4, name: "Rocío Fuentes", nationality: "🇲🇽", points: 1890, events: 4 },
  ],
};
