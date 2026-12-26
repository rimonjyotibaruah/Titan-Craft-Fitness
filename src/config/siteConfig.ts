/**
 * Central Gym Configuration for Titan Craft Fitness.
 *
 * OWNER SETUP GUIDE:
 * 1. Replace `whatsappNumber` with your active 12-digit Indian WhatsApp number (91 + 10 digits, no '+').
 * 2. Replace `googleMapsUrl` with your verified Google Maps share link for Charaideo.
 * 3. Replace any path in `images` with your own Pixabay/Pexels or local photography URLs if desired.
 * 4. Set `googleAppsScriptWebhookUrl` to your deployed Google Apps Script Web App URL for Google Sheets sync.
 * 5. Change `adminPasscode` before launching publicly (keep real auth server-side in production).
 */

export const SITE_CONFIG = {
  brandName: 'Titan Craft Fitness',
  locationShort: 'Charaideo, Assam',
  addressLine: 'Main Road, Sonari, Charaideo, Assam 785690',
  timings: 'Monday – Saturday: 5:30 AM – 10:00 PM',
  closedDay: 'Closed on Sundays',

  // TODO: Replace with Titan Craft Fitness's actual WhatsApp number (country code 91 + 10 digits)
  whatsappNumber: '919876543210',

  // TODO: Replace with actual phone display string
  displayPhone: '+91 98765 43210',

  // TODO: Replace with your actual Google Maps embed / share URL for Charaideo, Assam
  googleMapsUrl: 'https://maps.google.com/?q=Sonari,Charaideo,Assam,India',

  // TODO: Paste your deployed Google Apps Script Web App URL here to enable live Google Sheets syncing
  googleAppsScriptWebhookUrl: '',

  // Demo passcode for the client-side Admin Dashboard view (/admin)
  adminPasscode: 'titancraft2026',

  // Local high-contrast brand logo provided by the gym owner
  logoUrl: '/assets/aistudio/Gemini_Generated_Image_0a986a651160aa05_3576fe4f.png',

  // STRICTLY 6 high-resolution editorial gym photos.
  // TODO: Swap these local paths with verified Pixabay / Pexels URLs whenever updating photography.
  images: {
    hero: {
      src: '/src/assets/images/gym_hero_interior_1798291880248.jpg',
      alt: 'Wide modern interior of Titan Craft Fitness with power racks, dumbbells, and natural daylight',
    },
    weights: {
      src: '/src/assets/images/gym_weight_training_1798291881736.jpg',
      alt: 'Athlete setting up a barbell deadlift inside the free weight training zone',
    },
    cardio: {
      src: '/src/assets/images/gym_cardio_zone_1798291882011.jpg',
      alt: 'Open cardio and functional training zone with treadmills, rower, kettlebells, and turf lane',
    },
    coaching: {
      src: '/src/assets/images/gym_personal_training_1798291881399.jpg',
      alt: 'Personal trainer guiding a gym member through dumbbell shoulder press form',
    },
    community: {
      src: '/src/assets/images/gym_community_athlete_1798291883829.jpg',
      alt: 'Focused local athlete chalking hands before lifting a heavy cast iron kettlebell',
    },
    amenities: {
      src: '/src/assets/images/gym_amenities_locker_1798291881036.jpg',
      alt: 'Clean minimalist changing room bench with neatly folded towels and water bottle',
    },
  },
} as const;

export interface MembershipPlan {
  id: string;
  name: string;
  durationLabel: string;
  priceInr: number;
  monthlyEquivalentInr: number;
  admissionFeeNote?: string;
  savingsText?: string;
  badge?: string;
  description: string;
  features: string[];
  recommended?: boolean;
}

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly Plan',
    durationLabel: '1 Month',
    priceInr: 1500,
    monthlyEquivalentInr: 1500,
    admissionFeeNote: '+ ₹1,000 one-time admission fee for new members',
    description: 'Flexible month-to-month access with no long-term lock-in.',
    features: [
      'Full floor access (weights & cardio)',
      'Morning or evening slot flexibility',
      'Changing room, toilets & RO water',
      'Two-wheeler & car parking included',
    ],
  },
  {
    id: '3-month',
    name: '3-Month Plan',
    durationLabel: '3 Months',
    priceInr: 4000,
    monthlyEquivalentInr: 1333,
    savingsText: 'Save ₹500 vs monthly',
    badge: 'Popular Starter',
    description: 'Our most-picked starter bundle for building consistent training habits.',
    features: [
      'Everything in Monthly Plan',
      'Initial fitness & form orientation',
      'Structured 12-week beginner routine',
      'Priority slot support via WhatsApp',
    ],
  },
  {
    id: '6-month',
    name: '6-Month Plan',
    durationLabel: '6 Months',
    priceInr: 6500,
    monthlyEquivalentInr: 1083,
    savingsText: 'Save ₹2,500 vs monthly',
    badge: 'Best Value',
    recommended: true,
    description: 'Ideal for committed members focused on measurable strength and fat loss.',
    features: [
      'Everything in 3-Month Plan',
      'Quarterly body & strength check-ins',
      'Workout progression adjustments',
      'All amenities & parking included',
    ],
  },
  {
    id: '12-month',
    name: '12-Month Plan',
    durationLabel: '12 Months',
    priceInr: 9500,
    monthlyEquivalentInr: 792,
    savingsText: 'Save ₹8,500 vs monthly',
    badge: 'Maximum Savings',
    description: 'Lowest effective monthly rate at ₹792/month for year-round discipline.',
    features: [
      'Everything in 6-Month Plan',
      'Full-year locked membership rate',
      'Freeze option for travel/medical breaks',
      'Complimentary 1-on-1 form review sessions',
    ],
  },
];

export interface AmenityItem {
  id: string;
  label: string;
  detail: string;
}

export const CORE_AMENITIES: AmenityItem[] = [
  {
    id: 'changing-room',
    label: 'Changing Room',
    detail: 'Private, well-ventilated space before and after workouts.',
  },
  {
    id: 'clean-toilets',
    label: 'Clean Toilets',
    detail: 'Cleaned daily with running water and proper sanitation.',
  },
  {
    id: 'parking',
    label: 'Two-Wheeler & Car Parking',
    detail: 'Dedicated off-road parking right outside the entrance.',
  },
  {
    id: 'ro-water',
    label: 'RO Drinking Water',
    detail: 'Chilled and room-temperature purified refill station.',
  },
];

export interface ReviewItem {
  id: string;
  name: string;
  area: string;
  memberSince: string;
  rating: number;
  plan: string;
  quote: string;
}

export const MEMBER_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Pranjal Gogoi',
    area: 'Sonari, Charaideo',
    memberSince: '8 months',
    rating: 5,
    plan: '12-Month Plan',
    quote:
      'Finally a gym in Charaideo where the plates are racked properly, toilets stay genuinely clean, and there is no loud chaos. I train at 6 AM sharp and parking my bike is never a hassle.',
  },
  {
    id: 'rev-2',
    name: 'Ananya Boruah',
    area: 'Bhojo Road, Charaideo',
    memberSince: '5 months',
    rating: 5,
    plan: '6-Month Plan',
    quote:
      'I joined after the 7-day free trial because the coaches actually corrected my deadlift and squat posture instead of rushing me into heavy weights. The morning atmosphere feels very respectful.',
  },
  {
    id: 'rev-3',
    name: 'Bishal Phukan',
    area: 'Sapekhati, Charaideo',
    memberSince: '11 months',
    rating: 5,
    plan: '12-Month Plan',
    quote:
      'The 6-month and yearly fees are completely transparent with zero surprise charges. Having purified RO water and a neat changing room makes it easy to head straight to office after training.',
  },
  {
    id: 'rev-4',
    name: 'Kasturi Hazarika',
    area: 'Towkak, Charaideo',
    memberSince: '4 months',
    rating: 5,
    plan: '3-Month Plan',
    quote:
      'Well-lit cardio floor and sturdy treadmills. I started in the evening slot with zero gym experience and dropped 6 kg steadily over four months following the beginner plan here.',
  },
  {
    id: 'rev-5',
    name: 'Dipankar Chetia',
    area: 'Moranhat Highway, Charaideo',
    memberSince: '7 months',
    rating: 5,
    plan: '6-Month Plan',
    quote:
      'Dedicated car parking outside saved me a lot of evening frustration. Heavy dumbbells go up comfortably, racks are solid, and the equipment gets wiped down regularly.',
  },
  {
    id: 'rev-6',
    name: 'Monmi Saikia',
    area: 'Sonari Town, Charaideo',
    memberSince: '3 months',
    rating: 4,
    plan: '3-Month Plan',
    quote:
      'Consistent timing from 5:30 AM to 10 PM Monday to Saturday works well with my college schedule. Cleanest changing space around Charaideo and very approachable trainers.',
  },
];
