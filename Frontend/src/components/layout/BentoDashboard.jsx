import React from 'react';

const BentoDashboard = () => {
  return (
    <div className="container mx-auto p-4 md:p-8 bg-transparent rounded-3xl font-sans">
      <div className="mb-8 shadow-level-1 pb-4">
        <h2 className="text-3xl font-extrabold text-base-content">My Dashboard</h2>
        <p className="text-base-content/70 mt-2">Welcome back, let's keep the momentum going.</p>
      </div>
      
      {/* Bento Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:auto-rows-[220px]">
        
        {/* 1. Next Live Class - Large Card (2x2) */}
        <div className="col-span-1 md:col-span-2 row-span-1 md:row-span-2 bg-white border border-[#989a9b] shadow-soft-elevation hover:shadow-level-3 rounded-[24px] transition-all duration-300 p-8 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-6">
              <span className="bg-gray-900 text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider">
                Live in 2h
              </span>
              <span className="text-gray-400 font-medium bg-gray-100 px-3 py-1 rounded-full text-sm">
                Today, 2:00 PM
              </span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-3 leading-tight">
              Class 12 Physics: Electric Charges & Fields
            </h3>
            <p className="text-gray-500 text-lg line-clamp-2 md:line-clamp-none max-w-lg">
              Join the live session to dive deep into Gauss's Law applications and past year JEE/NEET questions.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gray-100">
                <img src="https://i.pravatar.cc/150?img=11" alt="Instructor" className="w-full h-full object-cover" 
                loading='lazy'
                />
              </div>
              <div>
            <p className="font-bold text-gray-900">Kunal Sir</p>
            <p className="text-gray-500 text-sm">Founder & Lead Instructor</p>
              </div>
            </div>
            {/* High-contrast CTA */}
            <button className="sm:ml-auto bg-brand-gradient border-none text-white font-bold py-3 px-8 rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-brand-glow hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(0,188,212,0.7)]">
              Join Class Now
            </button>
          </div>
        </div>

        {/* 2. Daily Streak/Gamification - Small Square Card (1x1) */}
        <div className="col-span-1 row-span-1 bg-white border border-[#989a9b]  shadow-soft-elevation hover:shadow-level-3 rounded-[24px] transition-all duration-300 p-6 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          {/* Subtle background decoration */}
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-50 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
          
          <div className="w-16 h-16 bg-gray-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4 z-10 shadow-sm">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd"></path>
            </svg>
          </div>
          <h4 className="text-4xl font-black text-gray-900 z-10">12</h4>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-1 z-10">Day Streak</p>
        </div>

        {/* 3. Recent Study Material - Medium Card (1x1) */}
        <div className="col-span-1 row-span-1 bg-white border border-[#989a9b]  shadow-soft-elevation hover:shadow-level-3 rounded-[24px] transition-all duration-300 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 bg-gray-50 rounded-xl text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 leading-tight">Basic Maths: Differentiation</h3>
            </div>
            <p className="text-sm text-gray-500 font-medium">PDF Guide • 24 Pages</p>
          </div>
          
          <div className="mt-4">
            <div className="w-full bg-gray-100 rounded-full h-1.5 mb-3">
              <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '45%' }}></div>
            </div>
            <button className="w-full bg-gray-50 hover:bg-gray-100 text-gray-900 font-bold py-2.5 rounded-xl transition-colors border border-gray-200">
              Continue (45%)
            </button>
          </div>
        </div>

        {/* 4. Test Performance Analytics - Wide Card (3x1) */}
        <div className="col-span-1 md:col-span-3 row-span-1 bg-white border border-[#989a9b]  shadow-soft-elevation hover:shadow-level-3 rounded-[24px] transition-all duration-300 p-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="w-full md:w-1/3">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Performance Analytics</h3>
            <p className="text-sm text-gray-500 mb-6">Your scores are consistently improving across Physics modules.</p>
            <div className="flex gap-6">
               <div>
                 <p className="text-3xl font-black text-gray-900">85<span className="text-xl text-gray-400">%</span></p>
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-1">Avg Score</p>
               </div>
               <div>
                 <p className="text-3xl font-black text-gray-900">4</p>
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-1">Tests Taken</p>
               </div>
            </div>
          </div>
          
          {/* Line Chart Analytics representation */}
          <div className="w-full md:w-2/3 h-32 relative flex flex-col justify-end mt-4 md:mt-0 lg:px-4">
            <svg className="w-full h-24 overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none">
              {/* Trend Line */}
              <polyline
                fill="none"
                stroke="#2563EB"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="0,35 25,30 50,22 75,15 100,8"
                className="drop-shadow-[0_4px_4px_rgba(37,99,235,0.3)]"
              />
              {/* Data Points */}
              <circle cx="0" cy="35" r="2.5" fill="#ffffff" stroke="#2563EB" strokeWidth="2" />
              <circle cx="25" cy="30" r="2.5" fill="#ffffff" stroke="#2563EB" strokeWidth="2" />
              <circle cx="50" cy="22" r="2.5" fill="#ffffff" stroke="#2563EB" strokeWidth="2" />
              <circle cx="75" cy="15" r="2.5" fill="#ffffff" stroke="#2563EB" strokeWidth="2" />
              <circle cx="100" cy="8" r="3.5" fill="#2563EB" className="animate-pulse" />
            </svg>
            <div className="flex justify-between w-full mt-4">
              <span className="text-xs font-bold text-gray-400">T1</span>
              <span className="text-xs font-bold text-gray-400">T2</span>
              <span className="text-xs font-bold text-gray-400">T3</span>
              <span className="text-xs font-bold text-gray-400">T4</span>
              <span className="text-xs font-bold text-blue-600">T5</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BentoDashboard;