import { Banner, Course, UserStats } from "./types";

export const APP_NAME = "Phone Lee";

export const BANNERS: Banner[] = [
  {
    id: '1',
    title: 'Arjuna Batch 2025',
    subtitle: 'Complete Class 11th JEE/NEET Prep',
    cta: 'Explore Now',
    color: 'bg-gradient-to-r from-primary-600 to-primary-800'
  },
  {
    id: '2',
    title: 'Lakshya Fastrack',
    subtitle: 'Crash Course for Class 12th Boards',
    cta: 'Join Today',
    color: 'bg-gradient-to-r from-blue-600 to-indigo-800'
  },
  {
    id: '3',
    title: 'Yakeen Dropper',
    subtitle: 'Restart your NEET Journey',
    cta: 'Enroll',
    color: 'bg-gradient-to-r from-emerald-600 to-teal-800'
  }
];

export const COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Physics Mastery - Mechanics',
    subject: 'Physics',
    teacher: 'Alakh Sir Fan Club',
    rating: 4.9,
    price: 999,
    originalPrice: 2999,
    image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?q=80&w=800&auto=format&fit=crop',
    tags: ['Class 11', 'JEE']
  },
  {
    id: 'c2',
    title: 'Organic Chemistry Zero to Hero',
    subject: 'Chemistry',
    teacher: 'Pankaj Sir',
    rating: 4.8,
    price: 1499,
    originalPrice: 3499,
    image: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?q=80&w=800&auto=format&fit=crop',
    tags: ['Class 12', 'NEET']
  },
  {
    id: 'c3',
    title: 'Calculus Advanced',
    subject: 'Mathematics',
    teacher: 'Sachin Sir',
    rating: 4.7,
    price: 1299,
    originalPrice: 2499,
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=800&auto=format&fit=crop',
    tags: ['JEE Advanced']
  },
  {
    id: 'c4',
    title: 'Botany for NEET 2025',
    subject: 'Biology',
    teacher: 'Tarun Sir',
    rating: 4.9,
    price: 899,
    originalPrice: 1999,
    image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?q=80&w=800&auto=format&fit=crop',
    tags: ['NEET', 'Dropper']
  },
  {
    id: 'c5',
    title: 'JEE Ultimate Crash Course',
    subject: 'Physics',
    teacher: 'Rajwant Sir',
    rating: 4.8,
    price: 1999,
    originalPrice: 4999,
    image: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=800&auto=format&fit=crop',
    tags: ['JEE Mains', 'Fastrack']
  },
  {
    id: 'c6',
    title: 'Physical Chemistry Legends',
    subject: 'Chemistry',
    teacher: 'Sarvesh Sir',
    rating: 4.7,
    price: 1199,
    originalPrice: 2499,
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop',
    tags: ['NEET', 'JEE']
  },
  {
    id: 'c7',
    title: 'Inorganic Chemistry Pro',
    subject: 'Chemistry',
    teacher: 'Mohit Sir',
    rating: 4.5,
    price: 999,
    originalPrice: 1999,
    image: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?q=80&w=800&auto=format&fit=crop',
    tags: ['Class 11', 'Basics']
  },
  {
    id: 'c8',
    title: 'Algebra Masterclass',
    subject: 'Mathematics',
    teacher: 'Ashish Sir',
    rating: 4.6,
    price: 1299,
    originalPrice: 2999,
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=800&auto=format&fit=crop',
    tags: ['JEE', 'Class 11']
  },
  {
    id: 'c9',
    title: 'Coordinate Geometry',
    subject: 'Mathematics',
    teacher: 'MSM Sir',
    rating: 4.8,
    price: 1099,
    originalPrice: 2199,
    image: 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?q=80&w=800&auto=format&fit=crop',
    tags: ['JEE Advanced', 'Graphics']
  },
  {
    id: 'c10',
    title: 'Vector & 3D Geometry',
    subject: 'Mathematics',
    teacher: 'Siddharth Sir',
    rating: 4.7,
    price: 899,
    originalPrice: 1599,
    image: 'https://images.unsplash.com/photo-1614741118868-b420a2169135?q=80&w=800&auto=format&fit=crop',
    tags: ['Class 12', 'Boards']
  },
  {
    id: 'c11',
    title: 'Electrostatics & Magnetism',
    subject: 'Physics',
    teacher: 'Satish Sir',
    rating: 4.9,
    price: 1399,
    originalPrice: 2799,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    tags: ['Class 12', 'Electromagnetism']
  },
  {
    id: 'c12',
    title: 'Optics & Waves',
    subject: 'Physics',
    teacher: 'Tanuj Sir',
    rating: 4.6,
    price: 1199,
    originalPrice: 2399,
    image: 'https://images.unsplash.com/photo-1518152006812-edab29bca9b9?q=80&w=800&auto=format&fit=crop',
    tags: ['Physics', 'Light']
  },
  {
    id: 'c13',
    title: 'Modern Physics Booster',
    subject: 'Physics',
    teacher: 'Aditya Sir',
    rating: 4.8,
    price: 999,
    originalPrice: 1999,
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=800&auto=format&fit=crop',
    tags: ['High Scoring', 'JEE']
  },
  {
    id: 'c14',
    title: 'Zoology for NEET',
    subject: 'Biology',
    teacher: 'Samapti Ma\'am',
    rating: 4.9,
    price: 1499,
    originalPrice: 2999,
    image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=800&auto=format&fit=crop',
    tags: ['NEET', 'Medical']
  },
  {
    id: 'c15',
    title: 'Genetics & Evolution',
    subject: 'Biology',
    teacher: 'Vipin Sir',
    rating: 4.7,
    price: 1099,
    originalPrice: 2199,
    image: 'https://images.unsplash.com/photo-1530210124550-912dc1381cb8?q=80&w=800&auto=format&fit=crop',
    tags: ['DNA', 'Class 12']
  },
  {
    id: 'c16',
    title: 'Class 10 Foundation Science',
    subject: 'Biology',
    teacher: 'Rakshak Sir',
    rating: 4.8,
    price: 2999,
    originalPrice: 5999,
    image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=800&auto=format&fit=crop',
    tags: ['Class 10', 'Foundation']
  },
  {
    id: 'c17',
    title: 'Class 10 Foundation Math',
    subject: 'Mathematics',
    teacher: 'Ritwik Sir',
    rating: 4.7,
    price: 2999,
    originalPrice: 5999,
    image: 'https://images.unsplash.com/photo-1635241161466-541f065683ba?q=80&w=800&auto=format&fit=crop',
    tags: ['NTSE', 'Olympiad']
  },
  {
    id: 'c18',
    title: 'English Core Class 12',
    subject: 'General',
    teacher: 'Shipra Ma\'am',
    rating: 4.5,
    price: 499,
    originalPrice: 999,
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=800&auto=format&fit=crop',
    tags: ['Boards', 'Literature']
  },
  {
    id: 'c19',
    title: 'Computer Science (Python)',
    subject: 'General',
    teacher: 'Love Babbar',
    rating: 4.6,
    price: 699,
    originalPrice: 1399,
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=800&auto=format&fit=crop',
    tags: ['Coding', 'CS']
  },
  {
    id: 'c20',
    title: 'Mental Ability & Logic',
    subject: 'General',
    teacher: 'Asim Sir',
    rating: 4.7,
    price: 599,
    originalPrice: 1199,
    image: 'https://images.unsplash.com/photo-1617575521317-d2974f3b93d4?q=80&w=800&auto=format&fit=crop',
    tags: ['Aptitude', 'Reasoning']
  },
  {
    id: 'c21',
    title: 'Vidyapeeth Star Batch',
    subject: 'General',
    teacher: 'All Stars',
    rating: 4.9,
    price: 15000,
    originalPrice: 25000,
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b955?q=80&w=800&auto=format&fit=crop',
    tags: ['Offline', 'Premium']
  },
  {
    id: 'c22',
    title: 'Yakeen 2.0 Dropper',
    subject: 'Biology',
    teacher: 'Team Yakeen',
    rating: 4.8,
    price: 3999,
    originalPrice: 5999,
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=800&auto=format&fit=crop',
    tags: ['NEET', 'Dropper']
  },
  {
    id: 'c23',
    title: 'Prayas JEE Dropper',
    subject: 'Mathematics',
    teacher: 'Team Prayas',
    rating: 4.8,
    price: 4200,
    originalPrice: 6500,
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=800&auto=format&fit=crop',
    tags: ['JEE', 'Dropper']
  },
  {
    id: 'c24',
    title: 'Udaan Class 10th',
    subject: 'General',
    teacher: 'Udaan Team',
    rating: 4.9,
    price: 1599,
    originalPrice: 2999,
    image: 'https://images.unsplash.com/photo-1427504746074-944735d6e19b?q=80&w=800&auto=format&fit=crop',
    tags: ['Class 10', 'Board']
  }
];

export const USER_STATS: UserStats = {
  hoursStudied: 124,
  testsTaken: 15,
  doubtsAsked: 42,
  streak: 7
};