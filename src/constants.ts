import { Service, Project, Testimonial, FAQ, BlogPost, Career } from "./types";

export const SERVICES: Service[] = [
  {
    id: "1",
    title: "Website Development",
    description: "Custom, responsive, and high-performance websites tailored to your business needs.",
    icon: "Globe",
  },
  {
    id: "2",
    title: "Software Solutions",
    description: "Scalable enterprise software solutions to streamline your business operations.",
    icon: "Code",
  },
  {
    id: "3",
    title: "AI Services",
    description: "Cutting-edge AI and Machine Learning solutions to drive innovation and efficiency.",
    icon: "Cpu",
  },
  {
    id: "4",
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications for iOS and Android.",
    icon: "Smartphone",
  },
  {
    id: "5",
    title: "Cloud Computing",
    description: "Secure and scalable cloud infrastructure and migration services.",
    icon: "Cloud",
  },
  {
    id: "6",
    title: "Digital Marketing",
    description: "Strategic digital marketing to boost your online presence and reach.",
    icon: "TrendingUp",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "A full-featured online store with secure payments.",
    category: "Web Development",
    image: "https://picsum.photos/seed/ecommerce/800/600",
  },
  {
    id: "2",
    title: "AI Chatbot",
    description: "Intelligent customer support automation.",
    category: "AI Services",
    image: "https://picsum.photos/seed/chatbot/800/600",
  },
  {
    id: "3",
    title: "Health Tracker App",
    description: "Mobile app for monitoring fitness and health.",
    category: "Mobile App",
    image: "https://picsum.photos/seed/health/800/600",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "John Doe",
    role: "CEO",
    company: "TechCorp",
    content: "Shripaad Solutions delivered an exceptional website that exceeded our expectations.",
    avatar: "https://picsum.photos/seed/john/100/100",
  },
  {
    id: "2",
    name: "Jane Smith",
    role: "Marketing Director",
    company: "Innovate Inc",
    content: "Their AI solutions have significantly improved our customer engagement.",
    avatar: "https://picsum.photos/seed/jane/100/100",
  },
];

export const FAQS: FAQ[] = [
  {
    id: "1",
    question: "What services do you offer?",
    answer: "We offer website development, software solutions, AI services, mobile app development, and more.",
  },
  {
    id: "2",
    question: "How can I get a quote?",
    answer: "You can click on the 'Get Quote' button in the navbar or contact us through our contact page.",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "The Future of AI in Business",
    excerpt: "How AI is transforming the way we do business in 2026.",
    content: "Full content here...",
    author: "Admin",
    date: "March 20, 2026",
    image: "https://picsum.photos/seed/ai-future/800/600",
  },
];

export const CAREERS: Career[] = [
  {
    id: "1",
    title: "Frontend Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description: "We are looking for a talented React developer...",
  },
];
