import type {
  NavItem,
  StatItem,
  WhyItem,
  GalleryImage,
  Review,
  ContactItem,
  FaqItem,
  ChatConfig,
  ServiceCategory,
  DaySchedule,
  MenuCategory,
  ImageMap,
  HeroContent,
} from './types';
import { t } from './get-ui-text';

// Switch to true when local /images/*.webp files are ready
export const USE_LOCAL_IMAGES = false;

// ---------------------------------------------------------------------------
// HERO
// ---------------------------------------------------------------------------
export const HERO: HeroContent = {
  title: 'Müller Werkstatt Berlin',
  subtitle: 'Professionelle Kfz-Werkstatt in Berlin-Mitte. Reparatur aller Fahrzeugmarken, TÜV-Vorbereitung, Ölwechsel und Inspektion. Schnell, zuverlässig, faire Preise. Kostenloser Kostenvoranschlag.',
  layout: 'full',
};

// ---------------------------------------------------------------------------
// IMAGES
// ---------------------------------------------------------------------------
export const IMAGES: ImageMap = {
  hero: '/images/hero.webp',
  about: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=800&q=80',
  gallery: [
    '/images/gallery-1.webp',
    '/images/gallery-2.webp',
    '/images/gallery-3.webp',
    '/images/gallery-4.webp',
    '/images/gallery-5.webp',
    '/images/gallery-6.webp',
  ],
  logo: '/images/logo.webp',
};

// ---------------------------------------------------------------------------
// NAVIGATION
// ---------------------------------------------------------------------------
export const NAV_ITEMS: NavItem[] = [
  { label: t().nav.home,     href: '#hero'     },
  { label: t().nav.services, href: '#services' },
  { label: t().nav.reviews,  href: '#reviews'  },
  { label: t().nav.contact,  href: '#contact'  },
];

// ---------------------------------------------------------------------------
// STATS
// ---------------------------------------------------------------------------
export const STATS: StatItem[] = [];

// ---------------------------------------------------------------------------
// WHY US
// ---------------------------------------------------------------------------
export const WHY_ITEMS: WhyItem[] = [
  { id: '1', icon: '⭐', title: t().whyUs.q1Title, description: t().whyUs.q1Desc },
  { id: '2', icon: '⚡', title: t().whyUs.q2Title, description: t().whyUs.q2Desc },
  { id: '3', icon: '💰', title: t().whyUs.q3Title, description: t().whyUs.q3Desc },
  { id: '4', icon: '🛡️', title: t().whyUs.q4Title, description: t().whyUs.q4Desc },
];

// ---------------------------------------------------------------------------
// SERVICE CATEGORIES (templateType: 'services')
// ---------------------------------------------------------------------------
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: '1',
    name: 'Wartung & Inspektion',
    items: [
      {
        id: '1-1',
        name: 'Ölwechsel',
        description: 'Motorölwechsel inkl. Ölfilter und Sichtprüfung – für alle Fahrzeugmarken.',
        price: 'ab 59 €',
        icon: '🛢️',
      },
      {
        id: '1-2',
        name: 'Inspektion',
        description: 'Große oder kleine Inspektion nach Herstellervorgaben inkl. Prüfprotokoll.',
        price: 'ab 89 €',
        icon: '🔧',
      },
      {
        id: '1-3',
        name: 'TÜV-Vorbereitung',
        description: 'Vollständige Fahrzeugprüfung zur Vorbereitung auf die Hauptuntersuchung (TÜV/HU).',
        price: 'ab 49 €',
        icon: '✅',
      },
    ],
  },
  {
    id: '2',
    name: 'Reparatur & Diagnose',
    items: [
      {
        id: '2-1',
        name: 'Fahrzeugdiagnose',
        description: 'Elektronische Fehlerauslesung und Diagnose aller Fahrzeugsysteme mit modernster Technik.',
        price: 'ab 39 €',
        icon: '💻',
      },
      {
        id: '2-2',
        name: 'Bremsenwechsel',
        description: 'Wechsel von Bremsbelägen und Bremsscheiben an Vorder- und/oder Hinterachse.',
        price: 'ab 79 €',
        icon: '🔴',
      },
      {
        id: '2-3',
        name: 'Motor- & Getriebereparatur',
        description: 'Professionelle Instandsetzung von Motor- und Getriebeschäden aller Fahrzeugtypen.',
        price: 'auf Anfrage',
        icon: '⚙️',
      },
    ],
  },
  {
    id: '3',
    name: 'Reifen & Räder',
    items: [
      {
        id: '3-1',
        name: 'Reifenwechsel',
        description: 'Saison- oder Kompletträderwechsel inkl. Einlagerung auf Wunsch.',
        price: 'ab 49 €',
        icon: '🔄',
      },
      {
        id: '3-2',
        name: 'Reifenreparatur',
        description: 'Pannenhilfe und fachgerechte Reparatur von Reifenschäden.',
        price: 'ab 25 €',
        icon: '🔩',
      },
      {
        id: '3-3',
        name: 'Auswuchten & Spureinstellung',
        description: 'Präzises Auswuchten und Achsvermessung für sicheres und gleichmäßiges Fahrverhalten.',
        price: 'ab 35 €',
        icon: '⚖️',
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// SCHEDULE (templateType: 'schedule')
// ---------------------------------------------------------------------------
export const SCHEDULE: DaySchedule[] = [];

// ---------------------------------------------------------------------------
// MENU CATEGORIES (templateType: 'menu')
// ---------------------------------------------------------------------------
export const MENU_CATEGORIES: MenuCategory[] = [];

// ---------------------------------------------------------------------------
// REVIEWS
// ---------------------------------------------------------------------------
export const REVIEWS: Review[] = [];

// ---------------------------------------------------------------------------
// CONTACT
// ---------------------------------------------------------------------------
export const CONTACT_ITEMS: ContactItem[] = [
  { icon: '📍', title: t().contact.address, lines: ['Hauptstraße 42, 10115 Berlin'] },
  { icon: '📞', title: t().contact.phone,   lines: ['+49 30 123 456 78'] },
  { icon: '✉️', title: t().contact.email,   lines: ['info@mueller-werkstatt.de'] },
  { icon: '🕐', title: t().contact.hours,   lines: ['Mo–Fr: 09:00 – 18:00 Uhr', 'Sa–So: geschlossen'] },
];

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: '1',
    question: 'Welche Fahrzeugmarken reparieren Sie?',
    answer: 'Wir reparieren und warten alle gängigen Fahrzeugmarken – egal ob VW, BMW, Mercedes, Opel, Ford, Toyota oder andere. Unsere Werkstatt ist auf alle Fabrikate spezialisiert.',
  },
  {
    id: '2',
    question: 'Ist ein Kostenvoranschlag kostenlos?',
    answer: 'Ja, bei uns erhalten Sie immer einen kostenlosen und unverbindlichen Kostenvoranschlag, bevor wir mit der Reparatur beginnen. Transparenz und Fairness sind uns wichtig.',
  },
  {
    id: '3',
    question: 'Wie lange dauert eine Inspektion oder ein Ölwechsel?',
    answer: 'Ein einfacher Ölwechsel dauert in der Regel 30–60 Minuten. Eine vollständige Inspektion kann je nach Fahrzeug und Umfang zwischen 1 und 3 Stunden in Anspruch nehmen.',
  },
  {
    id: '4',
    question: 'Kann ich mein Fahrzeug direkt zur TÜV-Hauptuntersuchung bringen?',
    answer: 'Wir bereiten Ihr Fahrzeug gründlich auf die Hauptuntersuchung vor. Nach unserer TÜV-Vorbereitung fahren Sie sicher und gut gerüstet zur HU. Eine direkte Abnahme in unserer Werkstatt ist derzeit nicht möglich.',
  },
  {
    id: '5',
    question: 'Muss ich einen Termin vereinbaren oder kann ich auch ohne Termin vorbeikommen?',
    answer: 'Wir empfehlen, einen Termin vorab zu vereinbaren, damit wir uns genügend Zeit für Ihr Fahrzeug nehmen können. In dringenden Fällen versuchen wir jedoch, auch kurzfristig zu helfen.',
  },
];

// ---------------------------------------------------------------------------
// CHAT CONFIG
// ---------------------------------------------------------------------------
export const CHAT_CONFIG: ChatConfig = {
  greeting: 'Willkommen bei Müller Werkstatt Berlin! Wie können wir Ihnen heute helfen?',
  quickReplies: [
    {
      id: '1',
      label: 'Termin vereinbaren',
      response: 'Gerne! Sie können uns telefonisch unter +49 30 123 456 78 erreichen oder eine E-Mail an info@mueller-werkstatt.de schreiben, um einen Termin zu vereinbaren. Wir sind Mo–Fr von 09:00 bis 18:00 Uhr für Sie da.',
    },
    {
      id: '2',
      label: 'Preise & Leistungen',
      response: 'Wir bieten Wartung, Inspektionen, Reparaturen, TÜV-Vorbereitung und Reifenservice zu fairen Preisen an. Einen kostenlosen Kostenvoranschlag erhalten Sie auf Anfrage – einfach anrufen oder vorbeikommen!',
    },
    {
      id: '3',
      label: 'Öffnungszeiten',
      response: 'Unsere Werkstatt ist Montag bis Freitag von 09:00 bis 18:00 Uhr geöffnet. Am Wochenende sind wir leider geschlossen. Wir freuen uns auf Ihren Besuch!',
    },
    {
      id: '4',
      label: 'Standort & Anfahrt',
      response: 'Sie finden uns in der Hauptstraße 42, 10115 Berlin (Berlin-Mitte). Gute Erreichbarkeit mit öffentlichen Verkehrsmitteln und Parkmöglichkeiten in der Nähe.',
    },
  ],
  fallbackResponse: 'Vielen Dank für Ihre Nachricht! Für eine persönliche Beratung rufen Sie uns gerne unter +49 30 123 456 78 an oder schreiben Sie uns an info@mueller-werkstatt.de.',
};

// ---------------------------------------------------------------------------
// IMPRINT
// ---------------------------------------------------------------------------
export const IMPRINT = {
  ownerFullName:      'Klaus Müller',
  companyLegalForm:   'Einzelunternehmer',
  vatId:              'DE123456789',
  registrationNumber: '',
  impressumEmail:     'impressum@mueller-werkstatt.de',
  address:            'Hauptstraße 42, 10115 Berlin',
  phone:              '+49 30 123 456 78',
  businessName:       'Müller Werkstatt Berlin',
} as const;