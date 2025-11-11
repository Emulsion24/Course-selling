"use client";

import { Star, Quote } from "lucide-react";

export default function TestimonialCard({ name, role, content, rating }) {
  return (
    <div className="group relative h-full">
      {/* Gradient border glow */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl opacity-0 group-hover:opacity-100 blur transition-all duration-500"></div>

      <div className="relative h-full bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
        {/* Top accent bar animation */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-t-2xl transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>

        {/* Quote mark decoration */}
        <div className="absolute top-6 right-6 text-6xl text-purple-100 font-serif leading-none">
          <Quote className="w-8 h-8 text-purple-200" />
        </div>

        {/* Animated stars */}
        <div className="flex gap-1 mb-6 relative z-10">
          {[...Array(rating)].map((_, i) => (
            <div
              key={i}
              className="animate-scale-in"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400 drop-shadow-sm" />
            </div>
          ))}
        </div>

        {/* Content */}
        <p className="text-gray-700 mb-8 leading-relaxed text-lg relative z-10 italic">
          &quote;{content} &quote;
        </p>

        {/* Author with gradient avatar */}
        <div className="flex items-center gap-4 relative z-10">
          <div className="relative">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
              {name.charAt(0)}
            </div>
            {/* Online indicator */}
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
          <div>
            <div className="font-bold text-gray-900 text-lg">{name}</div>
            <div className="text-sm text-purple-600 font-medium">{role}</div>
          </div>
        </div>

        {/* Hover gradient orb */}
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-purple-100 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
    </div>
  );
}
