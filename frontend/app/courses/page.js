// We don't need 'import React from "react"' in Next.js App Router

// Import icons from lucide-react
import { Search, Star, BookOpen, Clock } from 'lucide-react';

// Dummy data for your courses. 
// In a real app, you'd fetch this from a database or API.
const courses = [
  {
    id: 1,
    title: 'Modern React with Hooks & Context',
    category: 'Development',
    instructor: 'Jane Doe',
    price: 49.99,
    rating: 4.8,
    duration: '12 Hours',
    imageUrl: 'https://images.unsplash.com/photo-1526666923127-b2970f64b422?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1472&q=80'
  },
  {
    id: 2,
    title: 'Advanced Node.js and Express',
    category: 'Backend',
    instructor: 'John Smith',
    price: 59.99,
    rating: 4.9,
    duration: '18 Hours',
    imageUrl: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
  },
  {
    id: 3,
    title: 'UI/UX Design Fundamentals',
    category: 'Design',
    instructor: 'Alice Johnson',
    price: 39.99,
    rating: 4.7,
    duration: '10 Hours',
    imageUrl: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
  },
  {
    id: 4,
    title: 'Next.js 14: The Full Course',
    category: 'Development',
    instructor: 'Michael Brown',
    price: 79.99,
    rating: 5.0,
    duration: '22 Hours',
    imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
  },
  {
    id: 5,
    title: 'Complete Python Bootcamp',
    category: 'Development',
    instructor: 'Emily Davis',
    price: 69.99,
    rating: 4.8,
    duration: '30 Hours',
    imageUrl: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80'
  },
  {
    id: 6,
    title: 'Figma for UI/UX Design (Advanced)',
    category: 'Design',
    instructor: 'Chris Lee',
    price: 59.99,
    rating: 4.9,
    duration: '15 Hours',
    imageUrl: 'https://images.unsplash.com/photo-1611162616805-688035213605?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80'
  },
];

// This is the main component for the page
export default function CoursesPage() {
  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen text-gray-900 dark:text-gray-100">
      <div className="container mx-auto px-4 py-12">
        
        {/* === Header Section === */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 dark:from-blue-400 dark:to-purple-500 mb-4">
            Explore Our Courses
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Find the perfect course to boost your skills. From web development to design, we have got you covered.
          </p>
        </header>

        {/* === Search and Filter Section === */}
        <div className="mb-10 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative w-full md:flex-1">
            <input
              type="text"
              placeholder="Search for any course..."
              className="w-full pl-12 pr-4 py-3 rounded-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
          <select className="w-full md:w-auto px-4 py-3 rounded-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All Categories</option>
            <option>Development</option>
            <option>Design</option>
            <option>Backend</option>
          </select>
        </div>

        {/* === Courses Grid === */}
        <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </main>
        
      </div>
    </div>
  );
}

// === Course Card Sub-Component ===
// Breaking this out makes the code cleaner.
function CourseCard({ course }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group">
      <div className="relative">
        <img 
          src={course.imageUrl} 
          alt={course.title} 
          className="w-full h-48 object-cover" 
        />
        <div className="absolute top-4 left-4 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">
          {course.category}
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {course.title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          By {course.instructor}
        </p>
        
        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300 mb-4">
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-blue-500" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Star className="w-4 h-4 text-yellow-500" fill="currentColor" />
            <span className="font-bold">{course.rating}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            ${course.price}
          </p>
          <a
            href="#" // In a real app, this would be /courses/[id]
            className="bg-blue-600 text-white px-5 py-2.5 rounded-full font-semibold text-sm shadow-md transition-all duration-300 hover:bg-blue-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
          >
            Enroll Now
          </a>
        </div>
      </div>
    </div>
  );
}