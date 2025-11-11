// We need to import 'motion' from framer-motion for animations
// Also, add 'use client' at the top if you're in the Next.js App Router
'use client'; 

import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
// Import motion from framer-motion
import { motion } from 'framer-motion';

// --- Static Mock Data ---
// (No changes to your data structure, it's perfect)
const courses = [
  {
    id: 1,
    title: 'The Complete 2025 Web Developer Bootcamp',
    category: 'Web Development',
    description: 'Learn HTML, CSS, Javascript, React, Node.js, and more! Build a portfolio of 16 real-world projects.',
    imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1470&q=80',
    rating: 4.8,
    reviews: 1240,
    price: '$89.99',
    href: '/courses/web-development-bootcamp'
  },
  {
    id: 2,
    title: 'UI/UX Design Masterclass: From Beginner to Pro',
    category: 'Design',
    description: 'Master Figma and Adobe XD. Learn to design beautiful, user-centered websites and mobile apps.',
    imageUrl: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1470&q=80',
    rating: 4.9,
    reviews: 980,
    price: '$79.99',
    href: '/courses/ui-ux-masterclass'
  },
  {
    id: 3,
    title: 'Python for Data Science and Machine Learning',
    category: 'Data Science',
    description: 'Go from zero to hero in Python 3. Learn data analysis, visualization, and machine learning with Pandas & Scikit-Learn.',
    imageUrl: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1470&q=80',
    rating: 4.7,
    reviews: 2150,
    price: '$99.99',
    href: '/courses/python-data-science'
  },
  {
    id: 4,
    title: 'Digital Marketing Fundamentals: Get Certified',
    category: 'Marketing',
    description: 'Learn SEO, SEM, content marketing, social media strategy, and analytics to grow any business.',
    imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1470&q=80',
    rating: 4.6,
    reviews: 730,
    price: '$69.99',
    href: '/courses/digital-marketing'
  },
  {
    id: 5,
    title: 'React Native: Build Cross-Platform Mobile Apps',
    category: 'Mobile Dev',
    description: 'Use your React skills to build native iOS and Android applications with one codebase.',
    imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1470&q=80',
    rating: 4.8,
    reviews: 890,
    price: '$89.99',
    href: '/courses/react-native'
  },
  {
    id: 6,
    title: 'Certified Cloud Practitioner (AWS)',
    category: 'Cloud',
    description: 'Prepare and pass the AWS Certified Cloud Practitioner exam (CLF-C01) with hands-on labs.',
    imageUrl: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?auto=format&fit=crop&w=1470&q=80',
    rating: 4.9,
    reviews: 1420,
    price: '$79.99',
    href: '/courses/aws-practitioner'
  },
];

// --- Helper for Dynamic Category Colors ---
const categoryStyles = {
  'Web Development': 'bg-blue-100 text-blue-700',
  'Design': 'bg-purple-100 text-purple-700',
  'Data Science': 'bg-emerald-100 text-emerald-700',
  'Marketing': 'bg-rose-100 text-rose-700',
  'Mobile Dev': 'bg-orange-100 text-orange-700',
  'Cloud': 'bg-indigo-100 text-indigo-700',
  'default': 'bg-gray-100 text-gray-700',
};

const getCategoryStyles = (category) => {
  return categoryStyles[category] || categoryStyles['default'];
};

// --- Framer Motion Variants ---
// This controls the animation of the elements.
// We define a "container" for the grid and "item" for each card
// to create a "stagger" effect.

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Each child will animate 0.1s after the previous one
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 }, // Start 20px below and invisible
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring', // A more natural, "bouncy" animation
      stiffness: 100,
    },
  },
};

const headerVariants = {
  hidden: { y: -20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: 'easeInOut',
    },
  },
};

// --- The Component ---
export default function CoursesCard() {
  return (
    // NEW: Added a subtle gradient background
    <section className="py-24 bg-gradient-to-b from-white to-sky-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header
          NEW: Wrapped in motion.div to animate on load.
          'whileInView' triggers the animation when it enters the viewport.
          'viewport={{ once: true }}' ensures it only animates once.
        */}
        <motion.div
          className="text-center mb-16"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* NEW: Updated colors to sky */}
          <span className="inline-block px-4 py-1 bg-sky-100 text-sky-700 rounded-lg text-sm font-semibold tracking-wide uppercase mb-4">
            Our Courses
          </span>
          {/* NEW: Updated text color to a softer slate */}
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Find Your Next Opportunity
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Get hands-on experience and build a portfolio that will get you hired, 
            one course at a time.
          </p>
        </motion.div>

        {/* Courses Grid
          NEW: Wrapped in motion.div and applied container/item variants
          to stagger the animation of the cards.
        */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }} // Triggers when 20% is visible
        >
          {courses.map((course) => (
            // NEW: Card is now a motion.div and uses the itemVariants
            <motion.div
              key={course.id}
              variants={itemVariants}
              className="group bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2"
            >
              <Link href={course.href} className="block">
                <div className="overflow-hidden">
                  {/* NEW: Image zoom is smoother and slightly larger */}
                  <img
                    className="w-full h-48 object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
                    src={course.imageUrl}
                    alt={`Promotional image for ${course.title}`}
                  />
                </div>
                <div className="p-6">
                  {/* NEW: Dynamically applying colorful category styles */}
                  <span className={`inline-block rounded-full px-3 py-1 text-sm font-semibold mb-3 ${getCategoryStyles(course.category)}`}>
                    {course.category}
                  </span>
                  {/* NEW: Title hover color updated to sky */}
                  <h3 className="text-xl font-bold text-slate-900 mb-2 truncate transition-colors duration-200 group-hover:text-sky-600">
                    {course.title}
                  </h3>
                  <p className="text-slate-600 text-base mb-4 line-clamp-3 h-[4.5rem]">
                    {course.description}
                  </p>
                  
                  {/* Card Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 text-yellow-500 fill-current" />
                      <span className="text-slate-900 font-bold">{course.rating}</span>
                      <span className="text-slate-500 text-sm ml-1">({course.reviews})</span>
                    </div>
                    {/* NEW: Price color updated to sky */}
                    <span className="text-lg font-bold text-sky-600">
                      {course.price}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* View More Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }} // Fades in after cards
        >
          {/* NEW: Replaced outline button with a modern gradient button */}
          <Link
            href="/courses"
            className="group inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-sky-500 to-cyan-500 text-white rounded-lg font-semibold text-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg hover:from-sky-600 hover:to-cyan-600"
          >
            Browse All Courses
            {/* NEW: Icon has a slightly larger move on hover */}
            <ArrowRight className="w-5 h-5 transition-transform duration-200 ease-in-out group-hover:translate-x-1.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}