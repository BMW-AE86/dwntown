import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type LangCode = 'FR' | 'EN';

type Dict = Record<string, string>;

type Dictionaries = Record<LangCode, Dict>;

const dictionaries: Dictionaries = {
  FR: {
    'nav.rooms': 'Chambres',
    'nav.about': 'À propos',
    'nav.hotel': 'Hôtel',
    'nav.services': 'Services',
    'nav.reserve': 'Réserver',
    'brand.name': 'Downtown Hotel El Eulma',

    'section.overview': 'APERÇU',
    'section.gallery': 'GALERIE',
    'section.services': 'SERVICES',
    'section.rooms': 'CHAMBRES ET SUITES',
    'section.roomsShort': 'CHAMBRES',
    'section.contact': 'CONTACT',

    'hero.tagline': "L'Art du Luxe Discret au Cœur d'El Eulma",
    'hero.title': 'Réservez Votre Séjour',
    'hero.checkin': 'Arrivée',
    'hero.checkout': 'Sortie',
    'hero.guests': 'Clients',
    'hero.cta': 'Réservez maintenant',

    'gallery.cta': 'Voir toute la galerie',
    'gallery.filter.all': 'Toutes les images',
    'gallery.filter.rooms': 'Chambres',
    'gallery.filter.exterior': 'Extérieur',
    'gallery.filter.parking': 'Parking',
    'gallery.filter.reception': 'Réception',
    'gallery.filter.interior': 'Intérieur',
    'gallery.emptyAll': 'Aucune image disponible pour le moment.',
    'gallery.emptyFor': 'Aucune image disponible pour la catégorie',
    'gallery.desc': 'Découvrez nos espaces élégants et nos chambres luxueuses à travers notre galerie photo.',
    'contact.cta': 'Contactez-nous maintenant',
    'contact.desc': 'Contactez-nous pour toute question ou pour effectuer une réservation.',
    'overview.p1': "Bienvenue dans une adresse confidentielle où chaque instant se vit avec élégance. Un écrin de raffinement contemporain, pensé pour les voyageurs à la recherche d'excellence, de confort et de sérénité.",
    'overview.p2': "Nos chambres élégamment aménagées et nos services de qualité supérieure garantissent un séjour mémorable pour tous nos clients, qu'ils voyagent pour affaires ou pour le plaisir.",
    'advantages.overlay': 'Pour un séjour inoubliable',
    'advantages.bottom': 'Chaque service a été conçu pour enrichir votre séjour et le rendre parfaitement fluide.',
    'advantages.why': 'POURQUOI CHOISIR DOWNTOWN HOTEL',
    'advantages.title': "Tout l'essentiel pour un séjour douillet et confortable",
    'advantages.b1': 'Chambres élégantes, confort haut de gamme',
    'advantages.b2': 'Petit-déjeuner buffet varié et raffiné',
    'advantages.b3': 'Parking sécurisé et surveillé 24h/24',
    'advantages.b4': "Wifi haut débit gratuit partout dans l'hôtel",
    'advantages.b5': 'Réception disponible à tout moment, avec une attention sur-mesure',
    'rooms.desc': 'Découvrez nos différents types de chambres, chacune conçue pour votre confort et satisfaction.',
    'rooms.filters.people': 'Personnes',
    'rooms.errorInvalidDates': "La date d'arrivée doit être avant la date de sortie.",
    'rooms.viewDetails': 'Voir les détails',
    'rooms.deluxeDesc': 'Pensée pour les couples en quête d’intimité et de raffinement, la Chambre Double Deluxe séduit par son design élégant et son atmosphère apaisante. Son grand lit King Size garantit des nuits reposantes, tandis que le balcon privé offre un espace privilégié pour savourer un moment à deux.',
    'rooms.filters.adults': 'Adultes',
    'rooms.filters.children': 'Enfants',
    'amenity.acHeat': 'Climatisation & chauffage',
    'amenity.wifi': 'Wi‑Fi gratuit',
    'amenity.desk': 'Bureau',
    'amenity.oneBigBed': '1 grand lit',
    'amenity.twoBeds': 'Deux lits',
    'amenity.for2': 'Pour 2 personnes',
    'amenity.for3': 'Pour 3 personnes',
    'amenity.for5': 'Pour 5 personnes',
    'amenity.comfyBed': 'Lit confortable',
    'amenity.kingBed': 'Lit King Size',
    'rooms.extra.standard': 'Parfaite pour les voyageurs en déplacement, la Chambre Standard allie simplicité élégante et praticité. Son atmosphère chaleureuse offre un cadre apaisant après une journée bien remplie, que ce soit pour le travail ou la découverte d’El Eulma.',
    'rooms.extra.triple': 'Spacieuse et conviviale, la Chambre Triple est pensée pour offrir à chacun confort et intimité. Ses trois lits simples permettent d’accueillir familles, amis ou collègues dans les meilleures conditions. Avec son espace de rangement optimisé et ses équipements modernes (Wi‑Fi gratuit, ...',
    'rooms.extra.twin': 'Idéale pour les amis, collègues ou voyageurs souhaitant partager la même chambre tout en gardant leur indépendance, la Chambre Twin combine fonctionnalité et élégance. Les deux lits simples garantissent un sommeil confortable et reposant, tandis que la salle de bain moderne avec douche...',
    'rooms.extra.family': 'Idéale pour les séjours en groupe ou en famille, la Chambre Familiale allie confort et praticité dans un espace généreux. Dotée d’un lit King Size et de trois lits simples, elle permet à chacun de profiter d’un sommeil reposant, tout en partageant des moments conviviaux dans une atmosphère ...',
    'about.silentLuxury': 'Le Luxe Qui Se Vit en Silence',
    'about.p1': 'Niché au cœur vibrant d’El Eulma, DownTown Hotel incarne une vision du luxe moderne : sobre, élégant, parfaitement maîtrisé.',
    'about.p2': 'Chaque séjour est une expérience où le design rencontre la chaleur humaine, où chaque attention est discrète mais essentielle.',
    'about.promiseTitle': 'Notre promesse : un séjour inoubliable, une élégance qui vous accompagne',
    'about.promiseBody': 'Chez DownTown Hotel, chaque détail compte. Notre équipe dévouée incarne l’esprit du lieu : discrétion, hospitalité et excellence.',
    'about.roomsPitch': 'Le Confort Réinventé, Le Design Redéfini, avec notre 21 chambres.',
    'rooms.ctaAll': 'Voir toutes les chambres',
    'services.title': 'Bien Plus qu’un Séjour, Une Expérience Signée DownTown',
    'services.intro': 'Chaque service a été conçu pour enrichir votre séjour et le rendre parfaitement fluide.',
    'services.laundry': 'Service Blanchisserie',
    'services.smokingTerrace': 'Terrasse & Espace Fumeur',
    'services.wifi': 'Wifi Haut Débit',
    'services.receptionTitle': 'Réception 24h/24',
    'services.receptionDesc': 'accueil et assistance à toute heure.',
    'services.breakfastTitle': 'Petit-déjeuner Buffet',
    'services.breakfastDesc': 'une sélection exquise pour éveiller vos papilles dès le matin.',
    'services.parkingTitle': 'Parking Sécurisé & Surveillé 24h/24',
    'services.parkingDesc': 'laissez votre véhicule en toute sérénité.',
    'contact.admin': 'Contact administratif',
    'contact.booking': 'Contact pour réservations',
  },
  EN: {
    'nav.rooms': 'Rooms',
    'nav.about': 'About',
    'nav.hotel': 'Hotel',
    'nav.services': 'Services',
    'nav.reserve': 'Book',
    'brand.name': 'Downtown Hotel El Eulma',

    'section.overview': 'OVERVIEW',
    'section.gallery': 'GALLERY',
    'section.services': 'SERVICES',
    'section.rooms': 'ROOMS & SUITES',
    'section.roomsShort': 'ROOMS',
    'section.contact': 'CONTACT',

    'hero.tagline': 'The Art of Discreet Luxury in the Heart of El Eulma',
    'hero.title': 'Book Your Stay',
    'hero.checkin': 'Check-in',
    'hero.checkout': 'Check-out',
    'hero.guests': 'Guests',
    'hero.cta': 'Book now',

    'gallery.cta': 'View full gallery',
    'gallery.filter.all': 'All images',
    'gallery.filter.rooms': 'Rooms',
    'gallery.filter.exterior': 'Exterior',
    'gallery.filter.parking': 'Parking',
    'gallery.filter.reception': 'Reception',
    'gallery.filter.interior': 'Interior',
    'gallery.emptyAll': 'No images available at the moment.',
    'gallery.emptyFor': 'No images available for category',
    'gallery.desc': 'Discover our elegant spaces and luxurious rooms through our photo gallery.',
    'contact.cta': 'Contact us now',
    'contact.desc': 'Contact us for any questions or to make a reservation.',
    'overview.p1': 'Welcome to a discreet address where every moment is lived with elegance. A refined contemporary haven designed for travelers seeking excellence, comfort and serenity.',
    'overview.p2': 'Our elegantly appointed rooms and high-quality services ensure a memorable stay for all our guests, whether traveling for business or leisure.',
    'advantages.overlay': 'For an unforgettable stay',
    'advantages.bottom': 'Every service is designed to enhance your stay and make it perfectly seamless.',
    'advantages.why': 'WHY CHOOSE DOWNTOWN HOTEL',
    'advantages.title': 'Everything essential for a cozy and comfortable stay',
    'advantages.b1': 'Elegant rooms, premium comfort',
    'advantages.b2': 'Varied and refined breakfast buffet',
    'advantages.b3': 'Secure parking monitored 24/7',
    'advantages.b4': 'High-speed Wi‑Fi throughout the hotel',
    'advantages.b5': 'Reception available at all times with personalized attention',
    'rooms.desc': 'Explore our different room types, each designed for your comfort and satisfaction.',
    'rooms.filters.people': 'People',
    'rooms.errorInvalidDates': 'Check-in date must be before check-out date.',
    'rooms.viewDetails': 'View details',
    'rooms.deluxeDesc': 'Designed for couples seeking intimacy and refinement, the Double Deluxe Room charms with its elegant design and soothing ambiance. Its king-size bed ensures restful nights, while the private balcony offers a special space to enjoy a moment together.',
    'rooms.filters.adults': 'Adults',
    'rooms.filters.children': 'Children',
    'amenity.acHeat': 'Air conditioning & heating',
    'amenity.wifi': 'Free Wi‑Fi',
    'amenity.desk': 'Desk',
    'amenity.oneBigBed': '1 large bed',
    'amenity.twoBeds': 'Two beds',
    'amenity.for2': 'For 2 people',
    'amenity.for3': 'For 3 people',
    'amenity.for5': 'For 5 people',
    'amenity.comfyBed': 'Comfortable bed',
    'amenity.kingBed': 'King Size bed',
    'rooms.extra.standard': 'Perfect for travelers on the go, the Standard Room combines elegant simplicity with practicality. Its warm atmosphere offers a soothing setting after a busy day, whether for work or exploring El Eulma.',
    'rooms.extra.triple': 'Spacious and friendly, the Triple Room is designed to offer everyone comfort and privacy. Its three single beds are ideal for families, friends or colleagues. With optimized storage and modern amenities (free Wi‑Fi, etc.), everyone enjoys a pleasant stay.',
    'rooms.extra.twin': 'Ideal for friends, colleagues or travelers wishing to share the same room while keeping independence, the Twin Room combines functionality and elegance. The two single beds ensure a comfortable sleep, while the modern bathroom with shower provides convenience.',
    'rooms.extra.family': 'Ideal for group or family stays, the Family Room combines comfort and practicality in a generous space. With a King Size bed and three single beds, everyone can rest well while enjoying warm, shared moments.',
    'about.silentLuxury': 'Luxury Lived in Silence',
    'about.p1': 'Nestled in the vibrant heart of El Eulma, DownTown Hotel embodies a vision of modern luxury: understated, elegant, perfectly crafted.',
    'about.p2': 'Each stay is an experience where design meets human warmth, where every attention is discreet yet essential.',
    'about.promiseTitle': 'Our promise: an unforgettable stay, with elegance by your side',
    'about.promiseBody': 'At DownTown Hotel, every detail matters. Our dedicated team embodies the spirit of the place: discretion, hospitality, and excellence.',
    'about.roomsPitch': 'Comfort reinvented. Design redefined. With our 21 rooms.',
    'rooms.ctaAll': 'View all rooms',
    'services.title': 'More than a stay, an experience by DownTown',
    'services.intro': 'Each service has been designed to enrich your stay and make it perfectly seamless.',
    'services.laundry': 'Laundry Service',
    'services.smokingTerrace': 'Terrace & Smoking Area',
    'services.wifi': 'High-Speed Wi‑Fi',
    'services.receptionTitle': '24/7 Reception',
    'services.receptionDesc': 'Welcome and assistance at any time.',
    'services.breakfastTitle': 'Breakfast Buffet',
    'services.breakfastDesc': 'An exquisite selection to start your morning.',
    'services.parkingTitle': 'Secure Parking Monitored 24/7',
    'services.parkingDesc': 'Leave your vehicle with complete peace of mind.',
    'contact.admin': 'Administrative contact',
    'contact.booking': 'Reservations contact',
  },
};

interface I18nContextValue {
  lang: LangCode;
  setLang: (l: LangCode) => void;
  t: (key: string, fallback?: string) => string;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LangCode>(() => {
    const saved = (typeof window !== 'undefined' ? localStorage.getItem('lang') : null) as LangCode | null;
    return saved === 'EN' ? 'EN' : 'FR';
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('lang', lang);
      document.documentElement.lang = lang.toLowerCase();
    }
  }, [lang]);

  const setLang = (l: LangCode) => setLangState(l);

  const t = useMemo(() => {
    const dict = dictionaries[lang] || {};
    return (key: string, fallback?: string) => dict[key] ?? fallback ?? key;
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
};
