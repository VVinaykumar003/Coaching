import React from 'react';

const ParentsCorner = () => {
  return (
    <div className="py-8 md:py-12 font-sans border-y border-[#E2E8F0]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-extrabold text-[#1E1B4B] mb-4">Parent's Corner</h2>
          <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
            Education is a partnership. We keep you completely in the loop so you never have to guess how your child is performing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#1E1B4B] mb-2">Weekly WhatsApp Reports</h3>
                <p className="text-base-content/70 leading-relaxed">
                  Every Sunday, receive an automated detailed breakdown of attendance, test scores, and assignment completion directly on your WhatsApp. No more waiting for parent-teacher meetings.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" /></svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#1E1B4B] mb-2">Performance Analytics Dashboard</h3>
                <p className="text-base-content/70 leading-relaxed">
                  Log into the parent portal to see historical trends, subject-wise strengths, and weak areas. We identify exactly where your child needs extra help.
                </p>
              </div>
            </div>

            <div className="pt-4">
              <a href="https://wa.me/918770459007?text=Hi%20Kunal%20Sir,%20I'm%20a%20parent%20and%20I'd%20like%20to%20discuss%20my%20child's%20admission." target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-lg border-[#1A237E] text-[#1A237E] hover:bg-[#1A237E] hover:text-white shadow-sm hover:shadow-md transition-all gap-3 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                Direct Chat with Founder
              </a>
            </div>
          </div>

          {/* Sample Analytics Mockup */}
          <div className="bg-white p-6 md:p-8 rounded-[24px] shadow-layered-card border border-[#E2E8F0] relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-brand-gradient"></div>
            <div className="flex justify-between items-center mb-6">
              <h4 className="font-bold text-lg text-[#1E1B4B]">Rahul's Progress (Physics)</h4>
              <span className="badge badge-success text-white border-none badge-sm">Top 10%</span>
            </div>
            
            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-sm font-semibold mb-1">
                  <span className="text-base-content/80">Class Attendance</span>
                  <span className="text-[#1E1B4B]">95%</span>
                </div>
                <progress className="progress progress-success w-full h-2" value="95" max="100"></progress>
              </div>
              
              <div>
                <div className="flex justify-between text-sm font-semibold mb-1">
                  <span className="text-base-content/80">Weekly Mock Test Avg</span>
                  <span className="text-[#1E1B4B]">82/100</span>
                </div>
                <progress className="progress progress-info w-full h-2" value="82" max="100"></progress>
              </div>

              <div>
                <div className="flex justify-between text-sm font-semibold mb-1">
                  <span className="text-base-content/80">Assignments Completed</span>
                  <span className="text-[#1E1B4B]">14/15</span>
                </div>
                <progress className="progress progress-primary w-full h-2" value="93" max="100"></progress>
              </div>
            </div>

            <div className="mt-8 bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0]">
              <p className="text-sm font-semibold text-[#1E1B4B] mb-1">Teacher's Note (Kunal Sir):</p>
              <p className="text-sm text-base-content/70 italic">"Rahul is grasping electromagnetism very well, but needs a bit more focus on optics numericals. I have assigned him extra practice sheets."</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentsCorner;