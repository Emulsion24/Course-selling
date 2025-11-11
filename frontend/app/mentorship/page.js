"use client";

// Note: Using <a> tags instead of <Link> to avoid potential build errors
// in this environment, as seen previously.
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Target,
  Rocket,
  Users,
  Award,
  BookOpen,
  CalendarCheck,
  Star,
  Search,
  MessageCircle,
} from 'lucide-react';

// --- Mock Data ---

const benefits = [
  {
    icon: Target,
    title: 'Personalized Guidance',
    description: 'Get 1-on-1 advice tailored to your specific career goals and challenges.',
  },
  {
    icon: Rocket,
    title: 'Accelerate Your Career',
    description: 'Learn from experts who have been where you want to go, faster.',
  },
  {
    icon: Users,
    title: 'Expand Your Network',
    description: 'Build a meaningful professional relationship with an industry leader.',
  },
  {
    icon: Award,
    title: 'Build Real Skills',
    description: 'Move beyond theory and learn practical, in-demand skills.',
  },
  {
    icon: BookOpen,
    title: 'Code & Project Reviews',
    description: 'Get expert feedback on your portfolio, resume, and code.',
  },
  {
    icon: CalendarCheck,
    title: 'Flexible Scheduling',
    description: 'Find and book mentors that work with your schedule.',
  },
];

const steps = [
  {
    icon: Search,
    title: '1. Find Your Mentor',
    description: 'Browse our directory of world-class experts in their field.',
  },
  {
    icon: CalendarCheck,
    title: '2. Book a Session',
    description: 'Select a time that works for you and confirm your session.',
  },
  {
    icon: MessageCircle,
    title: '3. Start Learning',
    description: 'Connect with your mentor and start growing your skills.',
  },
];

const mentors = [
  {
    id: 1,
    name: 'Sarah Chen',
    title: 'Sr. Software Engineer',
    company: 'Google',
    imageUrl: 'https://placehold.co/100x100/E2E8F0/475569?text=SC',
    rating: 4.9,
    expertise: ['React', 'Node.js', 'System Design'],
    href: '/mentors/sarah-chen',
  },
  {
    id: 2,
    name: 'Michael B.',
    title: 'Principal UX Designer',
    company: 'Microsoft',
    imageUrl: 'https://placehold.co/100x100/E2E8F0/475569?text=MB',
    rating: 4.8,
    expertise: ['Figma', 'User Research', 'Prototyping'],
    href: '/mentors/michael-b',
  },
  {
    id: 3,
    name: 'David Lee',
    title: 'Data Scientist',
    company: 'Netflix',
    imageUrl: 'https://placehold.co/100x100/E2E8F0/475569?text=DL',
    rating: 4.9,
    expertise: ['Python', 'ML', 'TensorFlow'],
    href: '/mentors/david-lee',
  },
  {
    id: 4,
    name: 'Emily Walters',
    title: 'Product Manager',
    company: 'Salesforce',
    imageUrl: 'https://placehold.co/100x100/E2E8F0/475569?text=EW',
    rating: 4.7,
    expertise: ['Roadmapping', 'Agile', 'Strategy'],
    href: '/mentors/emily-walters',
  },
  {
    id: 5,
    name: 'Chris Evans',
    title: 'DevOps Lead',
    company: 'Amazon AWS',
    imageUrl: 'https://placehold.co/100x100/E2E8F0/475569?text=CE',
    rating: 4.8,
    expertise: ['Kubernetes', 'CI/CD', 'Terraform'],
    href: '/mentors/chris-evans',
  },
  {
    id: 6,
    name: 'Jessica Kim',
    title: 'Marketing Director',
    company: 'Spotify',
    imageUrl: 'https://placehold.co/100x100/E2E8F0/475569?text=JK',
    rating: 4.9,
    expertise: ['SEO', 'Growth', 'Branding'],
    href: '/mentors/jessica-kim',
  },
];

// --- Animation Variants ---

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeInOut' } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

// --- Page Component ---

export default function MentorshipPage() {
  return (
    <div className="bg-white text-slate-900 overflow-hidden">
      
      {/* 1. Hero Section */}
      <motion.section
        className="bg-gradient-to-b from-white to-sky-50 py-24 sm:py-32"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-4">
            1-on-1 Mentorship
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Get personalized guidance from industry experts to accelerate
            your career and achieve your goals.
          </p>
          <a
            href="#meet-mentors"
            className="group inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-sky-500 to-cyan-500 text-white rounded-lg font-semibold text-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg"
          >
            View All Mentors
            <ArrowRight className="w-5 h-5 transition-transform duration-200 ease-in-out group-hover:translate-x-1" />
          </a>
        </div>
      </motion.section>

      {/* 2. Benefits Section ("Why Choose Us") */}
      <motion.section
        className="py-24 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            The Mentorship Advantage
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="text-left p-6 border border-gray-100 rounded-xl shadow-lg bg-white"
                variants={fadeIn}
              >
                <div className="flex items-center mb-4">
                  <div className="bg-sky-100 text-sky-600 p-3 rounded-lg">
                    <benefit.icon className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-slate-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 3. How It Works Section */}
      <motion.section
        className="py-24 bg-gray-50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-20">
            Start Learning in 3 Simple Steps
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 relative">
            
            {/* Dashed lines for connecting steps on desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-2/3"
            >
              <div className="relative w-full flex justify-between">
                <div className="w-1/2 border-t-2 border-dashed border-gray-300"></div>
                <div className="w-1/2 border-t-2 border-dashed border-gray-300"></div>
              </div>
            </div>

            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="relative text-center p-6 z-10"
                variants={fadeIn}
              >
                <div className="flex justify-center items-center mb-4">
                  <div className="bg-sky-100 text-sky-600 p-5 rounded-full ring-8 ring-gray-50 bg-white shadow-md">
                    <step.icon className="w-8 h-8" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-slate-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 4. Meet Your Mentors Section */}
      <motion.section
        id="meet-mentors"
        className="py-24 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Meet Your Mentors
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mentors.map((mentor) => (
              <motion.div
                key={mentor.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 group border border-gray-100"
                variants={fadeIn}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <img
                        className="w-16 h-16 rounded-full border-2 border-gray-200"
                        src={mentor.imageUrl}
                        alt={`${mentor.name} profile picture`}
                      />
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                          {mentor.name}
                        </h3>
                        <p className="text-sm text-slate-600">{`${mentor.title} @ ${mentor.company}`}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-yellow-500">
                      <Star className="w-4 h-4" fill="currentColor" />
                      <span className="font-bold text-slate-700">{mentor.rating}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 my-4">
                    {mentor.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-medium bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <a
                    href={mentor.href}
                    className="block w-full text-center bg-sky-500 text-white font-semibold py-2.5 rounded-lg transition-all duration-300 hover:bg-sky-600"
                  >
                    View Profile
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 5. Final CTA Section */}
      <motion.section
        className="bg-gradient-to-r from-sky-600 to-cyan-500 py-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={fadeIn}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Find Your Mentor Today
          </h2>
          <p className="text-lg text-sky-100 max-w-2xl mx-auto mb-8">
            Ready to take the next step? Browse our mentors and book your first
            session.
          </p>
          <a
            href="#meet-mentors"
            className="group inline-flex items-center gap-2 px-8 py-3 bg-white text-sky-600 rounded-lg font-semibold text-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg"
          >
            Browse All Mentors
            <ArrowRight className="w-5 h-5 transition-transform duration-200 ease-in-out group-hover:translate-x-1" />
          </a>
        </div>
      </motion.section>

    </div>
  );
}