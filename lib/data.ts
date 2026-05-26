export type Category = 'yoga' | 'spa' | 'water' | 'skincare' | 'nanny' | 'consultation';

export interface Business {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  category: Category;
  categories: Category[];
  image: string;
  gallery: string[];
  rating: number;
  reviewCount: number;
  services: Service[];
  website?: string;
  ghlCalendarId: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  category: Category;
  image: string;
  popular?: boolean;
  businessSlug: string;
  businessName: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  image: string;
  images: string[];
  category: string;
  ingredients: string[];
  size: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  avatar: string;
  service: string;
}

export const businesses: Business[] = [
  {
    slug: 'wayfarer-yoga-tc',
    name: 'Wayfarer Yoga TC',
    tagline: 'Find Your Flow in Paradise',
    description: 'Premier yoga studio offering beach, studio, and in-villa classes for all levels.',
    longDescription:
      'Wayfarer Yoga TC brings transformative yoga experiences to the shores of Turks & Caicos. Whether you are a seasoned practitioner or stepping onto a mat for the first time, our experienced instructors guide you through sessions that blend ancient wisdom with the healing energy of our island surroundings. From sunrise beach yoga to therapeutic sessions, every class is designed to restore, energize, and inspire.',
    category: 'yoga',
    categories: ['yoga', 'consultation'],
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=800&q=80',
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
      'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=800&q=80',
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80',
    ],
    rating: 4.9,
    reviewCount: 127,
    website: 'https://www.wayfareryogatc.com',
    ghlCalendarId: 'WAYFARER_YOGA_CALENDAR_ID',
    services: [
      {
        id: 'wytc-beach-yoga',
        name: 'Sunrise Beach Yoga',
        description: 'Start your day with an energizing sunrise yoga session on the pristine Grace Bay Beach.',
        price: 65,
        duration: '75 min',
        category: 'yoga',
        image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
        popular: true,
        businessSlug: 'wayfarer-yoga-tc',
        businessName: 'Wayfarer Yoga TC',
      },
      {
        id: 'wytc-private-yoga',
        name: 'Private Yoga Session',
        description: 'One-on-one personalized yoga session tailored to your level and goals.',
        price: 150,
        duration: '60 min',
        category: 'yoga',
        image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=800&q=80',
        businessSlug: 'wayfarer-yoga-tc',
        businessName: 'Wayfarer Yoga TC',
      },
      {
        id: 'wytc-couples-yoga',
        name: 'Couples Yoga',
        description: 'Deepen your connection with a partner yoga experience in paradise.',
        price: 200,
        duration: '90 min',
        category: 'yoga',
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
        businessSlug: 'wayfarer-yoga-tc',
        businessName: 'Wayfarer Yoga TC',
      },
      {
        id: 'wytc-therapy',
        name: 'Yoga Therapy Session',
        description: 'Therapeutic yoga designed to address specific physical and mental health goals.',
        price: 180,
        duration: '75 min',
        category: 'consultation',
        image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80',
        businessSlug: 'wayfarer-yoga-tc',
        businessName: 'Wayfarer Yoga TC',
      },
    ],
  },
  {
    slug: 'yl-wellness-on-call',
    name: 'YL Wellness on Call',
    tagline: 'Luxury Wellness Delivered to Your Door',
    description: 'Premium on-call spa services — massage, facial, and wellness consultations come to you.',
    longDescription:
      'YL Wellness on Call redefines luxury by bringing five-star spa experiences directly to your villa, hotel, or yacht. Our team of certified therapists specializes in massage therapy, rejuvenating facials, body treatments, and holistic wellness consultations. We also carry an exclusive line of WestIndies Skincraft products — handcrafted Caribbean skincare made with natural island ingredients. Every treatment is a sensory journey designed to melt away the stresses of everyday life.',
    category: 'spa',
    categories: ['spa', 'skincare', 'consultation'],
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80',
      'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800&q=80',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
    ],
    rating: 5.0,
    reviewCount: 89,
    ghlCalendarId: 'YL_WELLNESS_CALENDAR_ID',
    services: [
      {
        id: 'yl-swedish-massage',
        name: 'Swedish Relaxation Massage',
        description: 'Classic full-body Swedish massage delivered to your villa or hotel room.',
        price: 175,
        duration: '60 min',
        category: 'spa',
        image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80',
        popular: true,
        businessSlug: 'yl-wellness-on-call',
        businessName: 'YL Wellness on Call',
      },
      {
        id: 'yl-deep-tissue',
        name: 'Deep Tissue Massage',
        description: 'Therapeutic deep tissue massage targeting chronic muscle tension and pain.',
        price: 200,
        duration: '90 min',
        category: 'spa',
        image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80',
        businessSlug: 'yl-wellness-on-call',
        businessName: 'YL Wellness on Call',
      },
      {
        id: 'yl-luxury-facial',
        name: 'Luxury Island Facial',
        description: 'Rejuvenating facial using WestIndies Skincraft products and Caribbean botanicals.',
        price: 165,
        duration: '75 min',
        category: 'spa',
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80',
        popular: true,
        businessSlug: 'yl-wellness-on-call',
        businessName: 'YL Wellness on Call',
      },
      {
        id: 'yl-wellness-consult',
        name: 'Holistic Wellness Consultation',
        description: 'Personalized wellness assessment and plan tailored to your health goals.',
        price: 125,
        duration: '60 min',
        category: 'consultation',
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
        businessSlug: 'yl-wellness-on-call',
        businessName: 'YL Wellness on Call',
      },
    ],
  },
  {
    slug: 'surfside-water-sports',
    name: 'Surfside',
    tagline: 'Ride the Turquoise Waters',
    description: 'Premium water sports experiences on the world-famous Grace Bay waters.',
    longDescription:
      'Surfside delivers unforgettable water sport adventures on the crystal-clear, turquoise waters of Turks & Caicos. Our certified instructors provide personalized lessons and guided experiences for all skill levels. Whether you dream of gliding across the ocean on a paddleboard, mastering swimming strokes, or exploring the reef by kayak, Surfside makes it accessible, safe, and absolutely exhilarating. Equipment is top-of-the-line and safety is always our priority.',
    category: 'water',
    categories: ['water'],
    image: 'https://images.unsplash.com/photo-1530870110042-98b2cb110834?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=800&q=80',
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
      'https://images.unsplash.com/photo-1594283082935-f5f25c06a15a?w=800&q=80',
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&q=80',
    ],
    rating: 4.8,
    reviewCount: 203,
    ghlCalendarId: 'SURFSIDE_CALENDAR_ID',
    services: [
      {
        id: 'surf-paddleboard',
        name: 'Stand-Up Paddle Boarding',
        description: 'Explore Grace Bay on a stand-up paddleboard with expert instruction included.',
        price: 85,
        duration: '90 min',
        category: 'water',
        image: 'https://images.unsplash.com/photo-1530870110042-98b2cb110834?w=800&q=80',
        popular: true,
        businessSlug: 'surfside-water-sports',
        businessName: 'Surfside',
      },
      {
        id: 'surf-swim-lessons',
        name: 'Private Swimming Lessons',
        description: 'Learn to swim or improve your technique with certified swimming instructors.',
        price: 100,
        duration: '60 min',
        category: 'water',
        image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&q=80',
        businessSlug: 'surfside-water-sports',
        businessName: 'Surfside',
      },
      {
        id: 'surf-kayak',
        name: 'Kayak Tour',
        description: 'Guided kayak tour through mangroves and along the pristine TCI coastline.',
        price: 75,
        duration: '2 hours',
        category: 'water',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
        popular: true,
        businessSlug: 'surfside-water-sports',
        businessName: 'Surfside',
      },
      {
        id: 'surf-snorkel',
        name: 'Snorkeling Adventure',
        description: 'Discover vibrant coral reefs and tropical marine life on a guided snorkel tour.',
        price: 95,
        duration: '2 hours',
        category: 'water',
        image: 'https://images.unsplash.com/photo-1594283082935-f5f25c06a15a?w=800&q=80',
        businessSlug: 'surfside-water-sports',
        businessName: 'Surfside',
      },
    ],
  },
];

export const products: Product[] = [
  {
    id: 'wi-coconut-butter',
    name: 'Caribbean Coconut Body Butter',
    description: 'Rich, velvety body butter infused with virgin coconut oil and island botanicals.',
    longDescription:
      'Our signature Caribbean Coconut Body Butter is a luxurious blend of cold-pressed virgin coconut oil, shea butter, and hand-selected island botanicals. Deeply moisturizing and fast-absorbing, it leaves skin silky smooth and delicately scented with tropical notes of coconut and vanilla. Handcrafted in small batches for maximum freshness and potency.',
    price: 48,
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80',
    ],
    category: 'Body',
    ingredients: ['Virgin Coconut Oil', 'Shea Butter', 'Cocoa Butter', 'Sweet Almond Oil', 'Vanilla Extract'],
    size: '8 oz',
    badge: 'Best Seller',
  },
  {
    id: 'wi-sea-salt-scrub',
    name: 'Grace Bay Sea Salt Scrub',
    description: 'Exfoliating sea salt scrub made with minerals from our pristine Grace Bay waters.',
    longDescription:
      'Inspired by the mineral-rich waters of Grace Bay, this luxurious sea salt scrub exfoliates, detoxifies, and deeply nourishes. Each jar is crafted with coarse Atlantic sea salt, nourishing oils, and a proprietary blend of Caribbean herbs and botanicals that leave skin glowing and refreshed.',
    price: 42,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80',
    ],
    category: 'Body',
    ingredients: ['Atlantic Sea Salt', 'Coconut Oil', 'Jojoba Oil', 'Caribbean Herbs', 'Vitamin E'],
    size: '10 oz',
    badge: 'New',
  },
  {
    id: 'wi-island-glow-serum',
    name: 'Island Glow Vitamin C Serum',
    description: 'Brightening vitamin C serum with Caribbean sea kelp and tropical fruit extracts.',
    longDescription:
      'Our Island Glow serum harnesses the brightening power of stabilized vitamin C combined with sea kelp harvested from Caribbean waters and potent tropical fruit extracts. This lightweight, fast-penetrating serum visibly reduces dark spots, evens skin tone, and delivers a luminous, glass-skin glow.',
    price: 68,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80',
    ],
    category: 'Face',
    ingredients: ['Vitamin C (15%)', 'Sea Kelp Extract', 'Papaya Enzyme', 'Hyaluronic Acid', 'Aloe Vera'],
    size: '1 oz',
    badge: 'Premium',
  },
  {
    id: 'wi-reef-sunscreen',
    name: 'Reef-Safe Mineral Sunscreen SPF 50',
    description: 'Reef-safe, mineral-based SPF 50 sunscreen that protects you and our ocean.',
    longDescription:
      'Formulated specifically for tropical environments, our Reef-Safe Mineral Sunscreen provides broad-spectrum SPF 50 protection using zinc oxide and titanium dioxide — never harmful chemical filters. Lightweight, water-resistant, and enriched with coconut and aloe, it glides on invisibly and keeps your skin protected and nourished all day.',
    price: 36,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80',
    ],
    category: 'Sun Care',
    ingredients: ['Zinc Oxide 20%', 'Titanium Dioxide 5%', 'Coconut Oil', 'Aloe Vera', 'Green Tea Extract'],
    size: '3.5 oz',
  },
  {
    id: 'wi-hibiscus-toner',
    name: 'Hibiscus & Rose Water Toner',
    description: 'Balancing facial toner with Caribbean hibiscus and pure rose water.',
    longDescription:
      'Distilled from fresh Caribbean hibiscus blossoms and pure Bulgarian rose water, this hydrating toner instantly refreshes, tones, and preps skin for optimal absorption of serums and moisturizers. Alcohol-free and suitable for all skin types, it soothes redness and delivers a burst of botanical hydration.',
    price: 32,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80',
    ],
    category: 'Face',
    ingredients: ['Hibiscus Water', 'Rose Water', 'Aloe Vera Juice', 'Witch Hazel', 'Glycerin'],
    size: '4 oz',
  },
  {
    id: 'wi-gift-set',
    name: 'Island Wellness Gift Set',
    description: 'The perfect island wellness gift — four bestselling WestIndies Skincraft products beautifully packaged.',
    longDescription:
      'Give the gift of island luxury with our curated Island Wellness Gift Set. Each set includes our best-selling Caribbean Coconut Body Butter, Grace Bay Sea Salt Scrub, Hibiscus Toner, and a travel-size Island Glow Serum — all beautifully packaged in a handwoven basket with tissue and a personalized note card.',
    price: 145,
    image: 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=800&q=80',
    ],
    category: 'Gift Sets',
    ingredients: ['Caribbean Coconut Body Butter', 'Sea Salt Scrub', 'Hibiscus Toner', 'Island Glow Serum (travel)'],
    size: 'Varied',
    badge: 'Gift Idea',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah M.',
    location: 'New York, USA',
    rating: 5,
    text: 'The sunrise beach yoga with Wayfarer Yoga TC was the most magical experience of our entire vacation. The instructor was incredible and Grace Bay at dawn is absolutely breathtaking. Booking through Island Wellness was so easy!',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&q=80',
    service: 'Sunrise Beach Yoga',
  },
  {
    id: 't2',
    name: 'James & Elena R.',
    location: 'London, UK',
    rating: 5,
    text: 'YL Wellness on Call came directly to our villa for couples massages. Honestly, it was better than any five-star spa we have been to. The WestIndies Skincraft products they used smelled divine — we bought three to take home.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
    service: 'In-Villa Couples Massage',
  },
  {
    id: 't3',
    name: 'Marcus T.',
    location: 'Toronto, Canada',
    rating: 5,
    text: 'Surfside Water Sports gave me the best paddleboarding lesson — I had never done it before and within 20 minutes I was gliding confidently. The guides were professional, fun, and the waters are just unreal.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80',
    service: 'Stand-Up Paddle Boarding',
  },
  {
    id: 't4',
    name: 'Isabelle C.',
    location: 'Paris, France',
    rating: 5,
    text: "Island Wellness TCI made our honeymoon truly unforgettable. We booked yoga, spa treatments, and water sports all in one place. The service was seamless and every provider was exceptional. We can't wait to return.",
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
    service: 'Multiple Services',
  },
  {
    id: 't5',
    name: 'David K.',
    location: 'Miami, USA',
    rating: 5,
    text: 'The luxury facial from YL Wellness was worth every penny. My skin has never looked better and the at-home ritual products they recommended have become my daily essentials. Absolutely world-class.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
    service: 'Luxury Island Facial',
  },
];

export const serviceCategories = [
  {
    id: 'yoga',
    label: 'Yoga & Fitness',
    icon: '🧘',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80',
    description: 'Beach, studio & in-villa yoga',
  },
  {
    id: 'spa',
    label: 'Spa & Massage',
    icon: '💆',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
    description: 'Luxury massage & facial therapy',
  },
  {
    id: 'water',
    label: 'Water Sports',
    icon: '🏄',
    image: 'https://images.unsplash.com/photo-1530870110042-98b2cb110834?w=600&q=80',
    description: 'Paddle board, kayak & swim lessons',
  },
  {
    id: 'skincare',
    label: 'Skincare',
    icon: '✨',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
    description: 'Handcrafted Caribbean skincare',
  },
  {
    id: 'nanny',
    label: 'Nanny & Childcare',
    icon: '👶',
    image: 'https://images.unsplash.com/photo-1587750687194-4f7e1b48e356?w=600&q=80',
    description: 'Professional childcare services',
  },
  {
    id: 'consultation',
    label: 'Wellness Consultation',
    icon: '🌿',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80',
    description: 'Holistic health & wellness guidance',
  },
];

export function getAllServices(): Service[] {
  return businesses.flatMap((b) => b.services);
}

export function getBusinessBySlug(slug: string): Business | undefined {
  return businesses.find((b) => b.slug === slug);
}

export function getServicesByCategory(category: Category): Service[] {
  return getAllServices().filter((s) => s.category === category);
}
