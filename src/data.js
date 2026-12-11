// -----------------------------------------------------------------------------
// Dorahs Salon & Spa — central content configuration
//
// The photographs in /public/images were supplied for this site and are used
// as salon imagery. Their provenance should be confirmed with the owner before
// launch (see IMAGE_SOURCES.md). Individual results vary; no image is presented
// as a guaranteed outcome.
// -----------------------------------------------------------------------------

import styleImage from './assets/style.jpg';
import dispImage from './assets/disp.jpg';
import exeImage from './assets/exe.jpg';
import hero2Image from './assets/hero 2.jpg';
import mwongezoImage from './assets/mwongezo.jpg';
import crolledImage from './assets/crolled.jpg';
import sImage from './assets/s.jpg';
import pic2Image from './assets/pic 2.jpg';
import pic3Image from './assets/pic3.jpg';
import pic4Image from './assets/pic4.jpg';

export const BUSINESS = {
  name: 'Dorahs Salon & Spa',
  shortName: 'Dorahs',
  tagline: 'Where Beauty Meets Artists.',
  altTagline: 'Your Beauty. Your Style. Your Confidence.',
  category: 'Hair, beauty, nail studio and spa',
  phone: '+254742664750',
  phoneDisplay: '+254 742 664750',
  whatsapp: '254742664750',
  locationLine: 'Shoppers Paradise, 4th Floor, Kenyatta Avenue, Nakuru, Kenya',
  address: {
    building: 'Shoppers Paradise, 4th Floor',
    street: 'Kenyatta Avenue',
    city: 'Nakuru',
    country: 'Kenya',
  },
  // No GPS pin confirmed yet — a Maps *search* link for the verified address.
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Dorahs Salon & Spa, Shoppers Paradise, Kenyatta Avenue, Nakuru, Kenya'),
};

export const SOCIALS = [
  { name: 'YouTube', url: 'https://www.youtube.com/shorts/9KTimsFQvRE' },
  { name: 'Instagram', url: 'https://www.instagram.com/dorahsalon_nakuru/?hl=en' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@dorahairclinicnakuru' },
  { name: 'Facebook', url: 'https://www.facebook.com/dorryn0742664750/' },
];

export const HERO_IMAGE = '/images/braids.jpg';
export const HERO_IMAGE_ALT = 'Braided hairstyle styled in the salon';
export const HERO_IMAGES = [pic2Image, pic3Image, pic4Image];
export const HERO_SLIDE_INTERVAL = 5000;

// Provisional directory-reported hours. Confirm with the owner before launch.
export const HOURS = [
  { day: 'Monday', hours: '8:00 AM – 8:30 PM' },
  { day: 'Tuesday', hours: '8:00 AM – 8:00 PM' },
  { day: 'Wednesday', hours: '8:00 AM – 8:00 PM' },
  { day: 'Thursday', hours: '8:00 AM – 9:30 PM' },
  { day: 'Friday', hours: '8:00 AM – 8:00 PM' },
  { day: 'Saturday', hours: '8:30 AM – 9:00 PM' },
  { day: 'Sunday', hours: 'Closed' },
];
export const HOURS_NOTE = 'Provisional directory-reported hours — please confirm with the salon before visiting.';

// Public Google rating. Set `verified: true` only after checking the live
// Google Business Profile listing for Dorahs Salon & Spa.
export const GOOGLE_RATING = { score: 4.6, count: 34, verified: false };

// Customer review excerpts supplied by the salon and surfaced publicly.
// Each is shown verbatim with an attribution note. No aggregate star rating
// is claimed here.
export const REVIEWS_NOTE = 'Publicly surfaced customer review excerpt';

export const REVIEWS = [
  {
    category: 'Hair styling',
    items: [
      { name: 'Wanjiru', quote: 'Every hair style inspo in my phone has become a reality.', rating: 5 },
      { name: 'Njeri', quote: 'She does her art exactly as you wish.', rating: 5 },
    ],
  },
  {
    category: 'Customer service',
    items: [
      { name: 'Achieng', quote: 'The service at this salon is exceptional. The staff are courteous, skilled, and attentive.', rating: 5 },
      { name: 'Wambui', quote: 'From the moment I walked in I was well taken care that it felt like home.', rating: 5 },
    ],
  },
  {
    category: 'Braiding experience',
    items: [
      { name: 'Chebet', quote: 'I got my boho braids done in just 1 hr.', rating: 5 },
      { name: 'Zawadi', quote: 'They outdid my expectations.', rating: 5 },
    ],
  },
  {
    category: 'Customer loyalty',
    items: [
      { name: 'Nyambura', quote: 'My only hairdresser in Nakuru.', rating: 5 },
      { name: 'Atieno', quote: "My search for a good salon ended when I landed at Dorah's Salon & Spa.", rating: 5 },
    ],
  },
];

export const FEATURED_REVIEWS = [
  { name: 'Wanjiru', category: 'Hair styling', quote: 'Every hair style inspo in my phone has become a reality.', rating: 5 },
  { name: 'Achieng', category: 'Customer service', quote: 'The service at this salon is exceptional. The staff are courteous, skilled, and attentive.', rating: 5 },
  { name: 'Atieno', category: 'Customer loyalty', quote: "My search for a good salon ended when I landed at Dorah's Salon & Spa.", rating: 5 },
];

export const PRICING_NOTE = 'Contact us for pricing.';

// Provisional service catalogue (research-based suggestions, not a confirmed
// official menu). Each group carries one distinct photograph.
export const SERVICES = [
  {
    category: 'Hair Styling & Braiding',
    intro: 'Styling and protective options for natural hair, from everyday looks to braided updos.',
    image: '/images/dorahs-boho-braids.jpg',
    imageAlt: 'Braided hairstyle styled in the salon',
    items: [
      { name: 'Hair Styling', description: 'Professional styling for your hair, shaped around the look you have in mind.' },
      { name: 'Professional Braiding', description: 'Braided styles worked through with you before the appointment begins.' },
      { name: 'Boho Braids', description: 'Soft, full braided looks with a relaxed finish.' },
      { name: 'Protective Hairstyles', description: 'Styles designed to help look after your natural hair between treatments.' },
      { name: 'Custom Hairstyles', description: 'Talk through a custom style and the salon will guide the best option.' },
    ],
  },
  {
    category: 'Nail Art & Care',
    intro: 'Manicures and nail artistry for a clean, considered finish.',
    image: '/images/dorahs-nail-art.jpg',
    imageAlt: 'Decorative nail art design',
    items: [
      { name: 'Manicure', description: 'A professional manicure to leave nails looking neat and cared for.' },
      { name: 'Nail Art', description: 'Decorative nail artistry, from subtle detailing to statement designs.' },
      { name: 'French Tips', description: 'A classic French-tip finish, refined to your preferred shape.' },
      { name: 'Decorative Nail Designs', description: 'Custom decorative designs discussed with you before your appointment.' },
      { name: 'Nail Polish & Styling', description: 'Polishing and styling to complete your manicure.' },
    ],
  },
  {
    category: 'Beauty & Glam',
    intro: 'Makeup for everyday occasions, events and photoshoots.',
    image: '/images/dorahs-makeup.jpg',
    imageAlt: 'Professional makeup application',
    items: [
      { name: 'Makeup', description: 'Makeup application tailored to your features and the occasion.' },
      { name: 'Soft Glam', description: 'A polished, wearable glam look for a gentle finish.' },
      { name: 'Event & Photoshoot Makeup', description: 'Makeup for events and photoshoots, planned around your brief.' },
    ],
  },
  {
    category: 'Spa & Personal Care',
    intro: 'Relaxing personal-care appointments by request.',
    image: '/images/dorahs-spa-treatments.jpg',
    imageAlt: 'Relaxing spa treatment',
    items: [
      { name: 'Facials', description: 'Facial treatments to help you unwind and refresh your skin.' },
      { name: 'Beauty Treatments', description: 'Ask the salon about the beauty treatments currently available.' },
      { name: 'Massage & Spa Services', description: 'Relaxing spa appointments by request — confirm details with the salon.' },
      { name: 'Waxing', description: 'Waxing appointments available by request. Confirm the treatment area when enquiring.' },
    ],
  },
];

export const GALLERY_CATEGORIES = ['All', 'Hair & Braiding', 'Nail Art', 'Makeup', 'Spa', 'Salon'];

export const GALLERY = [
  {
    src: '/images/dorahs-hero.jpg',
    alt: 'Braided hairstyle styled with a neat finish',
    title: 'Braided styling',
    categories: ['Hair & Braiding'],
  },
  {
    src: '/images/dorahs-boho-braids.jpg',
    alt: 'Long boho braids styled with a soft finish',
    title: 'Boho braids',
    categories: ['Hair & Braiding'],
  },
  {
    src: '/images/dorahs-hair-care.jpg',
    alt: 'Healthy, freshly cared-for hair',
    title: 'Healthy hair care',
    categories: ['Hair & Braiding'],
  },
  {
    src: '/images/dorahs-french-tips.jpg',
    alt: 'Classic French-tip manicure',
    title: 'French tips',
    categories: ['Nail Art'],
  },
  {
    src: '/images/dorahs-manicure.jpg',
    alt: 'Neat, professionally finished manicure',
    title: 'Classic manicure',
    categories: ['Nail Art'],
  },
  {
    src: '/images/dorahs-nail-art.jpg',
    alt: 'Decorative nail art design',
    title: 'Nail artistry',
    categories: ['Nail Art'],
  },
  {
    src: '/images/dorahs-makeup.jpg',
    alt: 'Full glam makeup look',
    title: 'Full glam makeup',
    categories: ['Makeup'],
  },
  {
    src: '/images/dorahs-soft-glam.jpg',
    alt: 'Soft-glam makeup finish',
    title: 'Soft glam',
    categories: ['Makeup'],
  },
  {
    src: '/images/dorahs-facials.jpg',
    alt: 'Relaxing facial treatment',
    title: 'Facial treatments',
    categories: ['Spa'],
  },
  {
    src: '/images/dorahs-spa-treatments.jpg',
    alt: 'Calming spa treatment',
    title: 'Spa treatments',
    categories: ['Spa'],
  },
  {
    src: '/images/dorahs-waxing.jpg',
    alt: 'Professional waxing treatment',
    title: 'Waxing',
    categories: ['Spa'],
  },
  {
    src: '/images/dorahs-curl-perm.jpg',
    alt: 'Curl perm hairstyle',
    title: 'Curl perm',
    categories: ['Hair & Braiding'],
  },
  {
    src: '/images/dorahs-salon-work.jpg',
    alt: 'Beauty work at Dorahs Salon & Spa',
    title: 'Salon work',
    categories: ['Salon'],
  },
  {
    src: '/images/dorahs-paradise.jpg',
    alt: 'Dorahs Salon & Spa at Shoppers Paradise, Nakuru',
    title: 'Shoppers Paradise',
    categories: ['Salon'],
  },
  {
    src: '/images/dorahs-reception.jpg',
    alt: 'Reception at Dorahs Salon & Spa',
    title: 'Reception',
    categories: ['Salon'],
  },
  {
    src: styleImage,
    alt: 'Salon hairstyle inspiration',
    title: 'Signature style',
    categories: ['Hair & Braiding'],
  },
  {
    src: crolledImage,
    alt: 'Curl-styled hair finish',
    title: 'Curl styling',
    categories: ['Hair & Braiding'],
  },
  {
    src: mwongezoImage,
    alt: 'Styled hair finish at Dorahs Salon & Spa',
    title: 'Styled finish',
    categories: ['Hair & Braiding'],
  },
  {
    src: hero2Image,
    alt: 'Salon beauty inspiration',
    title: 'Salon inspiration',
    categories: ['Salon'],
  },
  {
    src: dispImage,
    alt: 'Salon display at Dorahs Salon & Spa',
    title: 'Salon display',
    categories: ['Salon'],
  },
  {
    src: exeImage,
    alt: 'Salon moment at Dorahs Salon & Spa',
    title: 'Salon moment',
    categories: ['Salon'],
  },
  {
    src: sImage,
    alt: 'Salon style at Dorahs Salon & Spa',
    title: 'Salon style',
    categories: ['Salon'],
  },
];

export const WHY_CHOOSE = [
  { title: 'Personalised beauty services', body: 'Every appointment starts with a conversation about what you want.' },
  { title: 'Professional styling', body: 'Hair, nails and beauty treatments delivered with care and attention.' },
  { title: 'Attention to detail', body: 'Considered finishes, from braided styles to nail artistry.' },
  { title: 'Convenient Nakuru location', body: 'Find the salon at Shoppers Paradise on Kenyatta Avenue, Nakuru.' },
  { title: 'Easy appointment enquiries', body: 'Request a spot in a few taps through a simple WhatsApp message.' },
];

export const PAGE_META = {
  '/': {
    title: 'Dorahs Salon & Spa | Hair, Nails & Beauty Salon in Nakuru',
    description:
      'Dorahs Salon & Spa in Nakuru offers professional hairstyling and braiding, nail art, makeup and spa treatments. Visit us at Shoppers Paradise, Kenyatta Avenue.',
  },
  '/about': {
    title: 'About | Dorahs Salon & Spa, Nakuru',
    description:
      'Learn about the welcoming, professional approach to hair, nails and beauty at Dorahs Salon & Spa in Nakuru, Kenya.',
  },
  '/services': {
    title: 'Services | Hair, Nails, Makeup & Spa in Nakuru',
    description:
      'Explore hairstyling and braiding, nail art and manicures, makeup and beauty treatments at Dorahs Salon & Spa in Nakuru. Contact us for pricing.',
  },
  '/gallery': {
    title: 'Gallery | Hair, Nails & Beauty Inspiration | Dorahs Salon & Spa',
    description:
      'Browse hair, nail and beauty inspiration from Dorahs Salon & Spa in Nakuru. Contact us to book your appointment.',
  },
  '/reviews': {
    title: 'Reviews | Dorahs Salon & Spa, Nakuru',
    description:
      'Read about the customer-focused experience at Dorahs Salon & Spa in Nakuru. We only publish genuine, approved customer feedback.',
  },
  '/contact': {
    title: 'Contact & Book | Dorahs Salon & Spa, Nakuru',
    description:
      'Request an appointment with Dorahs Salon & Spa in Nakuru through WhatsApp. Find us at Shoppers Paradise, 4th Floor, Kenyatta Avenue. Call +254 742 664750.',
  },
};

export const APPOINTMENT_MESSAGE =
  'Hello Dorahs Salon & Spa! I would like to enquire about booking an appointment. Please share your available slots and service prices.';
export const GENERAL_MESSAGE =
  'Hello Dorahs Salon & Spa! I would like to know more about your services.';

export function whatsappUrl(message) {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}
