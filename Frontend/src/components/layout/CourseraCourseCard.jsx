import React from 'react';
import { Star } from 'lucide-react';

const CourseraCourseCard = ({
  title = "Generative AI with Large Language Models",
  partner = "DeepLearning.AI & AWS",
  credentialType = "Specialization",
  rating = 4.8,
  reviews = "12K",
  logoUrl = "https://upload.wikimedia.org/wikipedia/commons/2/2d/Tensorflow_logo.svg",
  gradientFrom = "from-indigo-600",
  gradientTo = "to-purple-600",
  glowColor = "rgba(79, 70, 229, 0.4)" // Indigo glow
}) => {
  return (
    <div 
      className="w-[280px] md:w-[300px] flex flex-col rounded-[24px] overflow-hidden shadow-lg transition-all duration-500 font-sans cursor-pointer group bg-white relative"
      style={{ '--hover-glow': glowColor }}
    >
      {/* Hover Glow Layer */}
      <div className="absolute inset-0 rounded-[24px] transition-opacity duration-500 opacity-0 group-hover:opacity-100 shadow-[0_15px_40px_-10px_var(--hover-glow)] pointer-events-none z-0"></div>
      
      {/* Inner Card Container (Lifts on hover) */}
      <div className="relative z-10 flex flex-col h-full bg-white rounded-[24px] transform transition-transform duration-500 group-hover:-translate-y-2 border border-slate-100">
        
        {/* Top Image / Gradient Section (4:3 aspect ratio) */}
        <div className={`w-full aspect-[4/3] bg-gradient-to-br ${gradientFrom} ${gradientTo} relative flex items-center justify-center p-6 overflow-hidden`}>
          {/* Abstract Glass shapes for added vibrance */}
          <div className="absolute top-0 left-0 w-full h-full bg-white/5 backdrop-blur-sm group-hover:bg-transparent transition-all duration-500"></div>
          <div className="absolute -top-12 -right-8 w-40 h-40 bg-white/20 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700 ease-out"></div>
          <div className="absolute -bottom-12 -left-8 w-40 h-40 bg-black/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700 ease-out"></div>

          {/* Center Logo / Icon Container */}
          <div className="relative z-10 w-20 h-20 md:w-24 md:h-24 bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.15)] flex items-center justify-center p-4 transform group-hover:scale-110 group-hover:shadow-[0_16px_48px_rgba(0,0,0,0.25)] transition-all duration-500">
            <img 
              src={logoUrl} 
              alt={`${partner} logo`}
              className="w-full h-full object-contain drop-shadow-md"
               loading='lazy'
            />
          </div>
        </div>

        {/* Content Section with Glassmorphism Effect */}
        <div className="p-6 flex flex-col flex-grow bg-white/80 backdrop-blur-2xl border-t border-white/50 relative z-20 -mt-6 rounded-t-[24px]">
          {/* Partner / University Name */}
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            {partner}
          </p>
          {/* Course Title */}
          <h3 className="font-extrabold text-slate-900 text-lg leading-tight line-clamp-2 mb-1.5 group-hover:text-indigo-600 transition-colors duration-300">
            {title}
          </h3>
          {/* Credential Type */}
          <p className="text-sm font-light text-slate-500 mb-6">
            {credentialType}
          </p>
          {/* Bottom Row: Social Proof */}
          <div className="mt-auto flex items-center justify-between">
            <div className="flex items-center gap-1.5 bg-amber-50/50 px-2 py-1 rounded-md border border-amber-100/50 group-hover:bg-amber-50 group-hover:border-amber-100 transition-colors duration-300">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              <span className="font-bold text-sm text-slate-800">{rating}</span>
              <span className="text-xs font-medium text-slate-400">({reviews})</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseraCourseCard;