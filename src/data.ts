import { EventItem, Milestone, FaqItem, StatsData } from './types';

export const ORG_DETAILS = {
  name: 'Youth Balaghat',
  founder: 'Harsh Daharwal',
  logo: '/src/assets/images/youth_balaghat_logo_1783160793855.jpg',
  founderImage: '/src/assets/images/youth_balaghat_logo_1783160793855.jpg', // or custom placeholder
  founderQuote: 'Youth is not just an age group; it is the driving force of positive change. By uniting our energy and intent, we can build a stronger, more supportive, and progressive Balaghat for everyone.',
  founderInstagram: 'https://www.instagram.com/harsh__daharwal2006',
  officialInstagram: 'https://www.instagram.com/the_youth_balaghat',
  whatsappGroup: 'https://chat.whatsapp.com/Ki7B5zXTqxSIajj7a9goIz',
  helpline: '+91 8815598552',
  email: 'youthbalaghat@gmail.com',
  address: 'Balaghat District, Madhya Pradesh, India',
  regions: [
    'Balaghat',
    'Lalbarra',
    'Waraseoni',
    'Katangi',
    'Lanji',
    'Baihar',
    'Paraswada',
    'Kirnapur'
  ]
};

export const MISSION_VISION = {
  mission: 'To unite, inspire, and empower the youth of Balaghat and nearby regions to build strong community bonds and selflessly serve society. We aim to nurture future leaders through volunteerism, national celebrations, blood donation networks, environmental action, and educational support.',
  vision: 'To establish Youth Balaghat as India’s leading youth-driven grassroots movement, creating an active volunteer network in every village of Balaghat district to solve local challenges and foster national unity.',
  values: [
    {
      title: 'Sewa (Selfless Service)',
      description: 'Responding immediately to medical emergencies, social needs, and environmental challenges without expecting anything in return.',
      icon: 'HeartHandshake'
    },
    {
      title: 'Ekta (Community Unity)',
      description: 'Bridging gaps across different communities, towns, and villages to build lasting brotherhood and shared responsibility.',
      icon: 'Users'
    },
    {
      title: 'Netritva (Youth Leadership)',
      description: 'Providing young citizens with platforms, responsibilities, and mentorship to unlock their potential as active community leaders.',
      icon: 'Award'
    },
    {
      title: 'Desh Prem (National Pride)',
      description: 'Celebrating national festivals and events with grand enthusiasm to instill patriotism and civic duty in the younger generation.',
      icon: 'Flag'
    }
  ]
};

export const STATS: StatsData = {
  volunteers: 1500,
  eventsCompleted: 45,
  bloodUnitsDonated: 650,
  villagesImpacted: 60
};

export const TIMELINE: Milestone[] = [
  {
    id: 'm1',
    year: '26 January',
    title: 'Republic Day Bike Rally',
    description: 'Organized a patriotic bike rally on 26 January (Republic Day) to encourage patriotism and unity among the youth, bringing together young people from Balaghat and nearby areas.',
    icon: 'Flag'
  },
  {
    id: 'm2',
    year: '23 March',
    title: 'Bhagat Singh Tribute',
    description: 'Paid tribute to Shaheed Bhagat Singh on his remembrance day, honoring his sacrifice and inspiring young people with his ideals while spreading awareness about his contribution.',
    icon: 'Sparkles'
  },
  {
    id: 'm3',
    year: 'Ram Navami',
    title: 'Ram Navami Seva',
    description: 'Served chilled drinking water and fresh juice to devotees during Ram Navami celebrations, helping participants in the procession and promoting the spirit of selfless service.',
    icon: 'Heart'
  },
  {
    id: 'm4',
    year: 'Ongoing',
    title: 'Food Distribution Drive',
    description: 'Distributed food to people in need, helping poor and underprivileged families in Balaghat without expecting anything in return.',
    icon: 'ShieldAlert'
  },
  {
    id: 'm5',
    year: 'Continuous',
    title: 'Youth Unity Initiative',
    description: 'Connected youth from different communities, promoting brotherhood, unity, and mutual respect, and encouraging young people to work together for Balaghat\'s development.',
    icon: 'Users'
  },
  {
    id: 'm6',
    year: 'Continuous',
    title: 'Community Social Work',
    description: 'Organized volunteer-based social service activities for the betterment of society, encouraging active youth participation in community development.',
    icon: 'PhoneCall'
  }
];

export const EVENTS: EventItem[] = [
  {
    id: 'e1',
    title: 'Republic Day Bike Rally',
    date: 'January 26',
    location: 'Balaghat and nearby areas',
    image: '/src/assets/images/youth_balaghat_hero_bg_1783160807150.jpg',
    description: 'Organized a patriotic bike rally on 26 January (Republic Day). Encouraged patriotism and unity among the youth, bringing together young people from Balaghat and nearby areas.',
    status: 'completed',
    volunteersCount: 150,
    category: 'national'
  },
  {
    id: 'e2',
    title: 'Bhagat Singh Tribute',
    date: 'March 23',
    location: 'Shaheed Smarak, Balaghat',
    image: '/src/assets/images/youth_balaghat_hero_bg_1783160807150.jpg',
    description: 'Paid tribute to Shaheed Bhagat Singh on his remembrance day. Honored his sacrifice, inspired young people with his ideals, and organized activities to spread awareness about his contribution to India.',
    status: 'completed',
    volunteersCount: 95,
    category: 'national'
  },
  {
    id: 'e3',
    title: 'Ram Navami Seva',
    date: 'Ram Navami',
    location: 'Procession Routes, Balaghat',
    image: '/src/assets/images/youth_balaghat_hero_bg_1783160807150.jpg',
    description: 'Served drinking water and distributed juice to devotees during Ram Navami celebrations. Helped people participating in the procession and promoted the spirit of selfless service (Seva).',
    status: 'completed',
    volunteersCount: 160,
    category: 'social'
  },
  {
    id: 'e4',
    title: 'Food Distribution Drive',
    date: 'Ongoing',
    location: 'Underprivileged locations, Balaghat',
    image: '/src/assets/images/youth_balaghat_hero_bg_1783160807150.jpg',
    description: 'Distributed food to people in need. Helped poor and underprivileged families, conducting social service activities without expecting anything in return.',
    status: 'completed',
    volunteersCount: 85,
    category: 'social'
  },
  {
    id: 'e5',
    title: 'Youth Unity Initiative',
    date: 'Continuous',
    location: 'Balaghat District',
    image: '/src/assets/images/youth_balaghat_hero_bg_1783160807150.jpg',
    description: 'Connected youth from different communities. Promoted brotherhood, unity, and mutual respect, encouraging young people to work together for the development of Balaghat.',
    status: 'completed',
    volunteersCount: 220,
    category: 'social'
  },
  {
    id: 'e6',
    title: 'Community Social Work',
    date: 'Continuous',
    location: 'Public locations, Balaghat',
    image: '/src/assets/images/youth_balaghat_hero_bg_1783160807150.jpg',
    description: 'Organized volunteer-based social service activities. Worked for the betterment of society, encouraging youth participation in community development.',
    status: 'completed',
    volunteersCount: 140,
    category: 'social'
  }
];

export const GALLERY_IMAGES = [
  {
    id: 'g1',
    title: 'Republic Day Bike Rally',
    description: 'Organized a patriotic bike rally on 26 January (Republic Day) to encourage youth unity.',
    category: 'National Events',
    image: '/src/assets/images/youth_balaghat_hero_bg_1783160807150.jpg'
  },
  {
    id: 'g2',
    title: 'Bhagat Singh Tribute',
    description: 'Honoring Shaheed Bhagat Singh on his remembrance day to inspire young minds.',
    category: 'National Events',
    image: '/src/assets/images/youth_balaghat_hero_bg_1783160807150.jpg'
  },
  {
    id: 'g3',
    title: 'Ram Navami Seva',
    description: 'Volunteers distributing cool water and refreshments to devotees in the procession.',
    category: 'Social Service',
    image: '/src/assets/images/youth_balaghat_hero_bg_1783160807150.jpg'
  },
  {
    id: 'g4',
    title: 'Food Distribution Drive',
    description: 'Serving hot, nutritious meals to poor and underprivileged families in need.',
    category: 'Social Service',
    image: '/src/assets/images/youth_balaghat_hero_bg_1783160807150.jpg'
  },
  {
    id: 'g5',
    title: 'Youth Unity Initiative',
    description: 'Connecting young minds from different communities to build strong brotherhood.',
    category: 'Youth Unity',
    image: '/src/assets/images/youth_balaghat_hero_bg_1783160807150.jpg'
  },
  {
    id: 'g6',
    title: 'Community Social Work',
    description: 'Cleaning local public spaces and conducting neighborhood service campaigns.',
    category: 'Social Service',
    image: '/src/assets/images/youth_balaghat_hero_bg_1783160807150.jpg'
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq1',
    question: 'What is the primary objective of Youth Balaghat?',
    answer: 'Youth Balaghat is a youth-led social organization founded by Harsh Daharwal. Our goal is to bring together young minds from across Balaghat and surrounding regions (such as Lalbarra, Waraseoni, Katangi, Baihar, etc.) to perform social service, host national celebrations, support medical needs like blood donation, and nurture civic leadership.',
    category: 'General'
  },
  {
    id: 'faq2',
    question: 'Who can join Youth Balaghat, and is there an age restriction?',
    answer: 'Any enthusiastic individual who has a passion for volunteering and community service can join! While we focus primarily on empowering youth and students, our doors are open to everyone who wishes to contribute positively to Balaghat’s development.',
    category: 'Membership'
  },
  {
    id: 'faq3',
    question: 'Are there any hidden membership fees or charges to join?',
    answer: 'Absolutely not! Youth Balaghat is a completely independent, non-profit volunteer movement. We do not charge any registration fees, membership fees, or subscription charges. Our work runs purely on the dedication of our volunteers and community support.',
    category: 'Membership'
  },
  {
    id: 'faq4',
    question: 'How does the emergency blood helpline work?',
    answer: 'If there is an emergency blood requirement anywhere in Balaghat district, you can dial our 24/7 Helpline (+91 8815598552) or submit a request on our website. We coordinate with our pre-registered standby volunteer donor pool to immediately match and arrange blood donors at the hospital.',
    category: 'Services'
  },
  {
    id: 'faq5',
    question: 'Can I volunteer from a village or a different town inside Balaghat District?',
    answer: 'Yes! We actively encourage youth from Lalbarra, Waraseoni, Katangi, Lanji, Baihar, Paraswada, and nearby villages to form local sub-chapters of Youth Balaghat. You can lead or organize volunteer activities right in your own community with our team support.',
    category: 'Locations'
  },
  {
    id: 'faq6',
    question: 'How can I submit my feedback or request collaborations?',
    answer: 'You can use the Feedback & Registration Form at the bottom of our homepage, send us an email at youthbalaghat@gmail.com, or direct message our official Instagram handle. We respond to all queries and collaboration requests within 24 hours.',
    category: 'General'
  }
];
