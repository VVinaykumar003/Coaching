import React, { useState, useEffect } from 'react';
import { courseAPI, blogAPI } from '../../api/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    students: 1240, // Mocked until user/student API is ready
    courses: 0,
    inquiries: 28,  // Mocked until inquiry API is ready
    blogs: 0
  });
  const [loading, setLoading] = useState(true);

  // Static mock data for Recent Inquiries
  const [inquiriesData] = useState([
    { id: 1, name: "Rahul Sharma", subject: "Class 12 Physics Batch", date: "Oct 24, 2026", status: "Pending" },
    { id: 2, name: "Priya Singh", subject: "NEET Crash Course", date: "Oct 23, 2026", status: "Pending" },
    { id: 3, name: "Amit Patel", subject: "Doubt in Gauss's Law", date: "Oct 23, 2026", status: "Resolved" },
    { id: 4, name: "Sneha Reddy", subject: "Registration Issue", date: "Oct 22, 2026", status: "Resolved" },
    { id: 5, name: "Vikram Kumar", subject: "JEE Advanced Test Series", date: "Oct 21, 2026", status: "Pending" },
  ]);

  // Pagination Logic
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(3); // Setting to 3 so the pagination is visible with 5 items
  const totalPages = Math.ceil(inquiriesData.length / itemsPerPage);
  const currentInquiries = inquiriesData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const [coursesData, blogsData] = await Promise.all([
          courseAPI.getAll(),
          blogAPI.getAll()
        ]);
        
        const coursesCount = Array.isArray(coursesData) ? coursesData.length : (coursesData.courses?.length || 0);
        const blogsCount = Array.isArray(blogsData) ? blogsData.length : (blogsData.blogs?.length || 0);

        setStats(prev => ({ ...prev, courses: coursesCount, blogs: blogsCount }));
      } catch (error) {
        console.error("Failed to fetch dashboard stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  return (
    <div className="font-sans">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-sm sm:text-base text-gray-500">Welcome to your admin control panel. Here is what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Stat 1: Total Students */}
        <div className="card bg-base-100 shadow-sm border border-base-200 hover:shadow-md transition-shadow">
          <div className="card-body p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 text-primary rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              </div>
              <div>
                <div className="text-xs text-base-content/60 font-bold uppercase tracking-wider">Total Students</div>
                <div className="text-3xl font-black text-base-content">
                  {loading ? <span className="loading loading-spinner loading-md text-primary"></span> : stats.students}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stat 2: Active Courses */}
        <div className="card bg-base-100 shadow-sm border border-base-200 hover:shadow-md transition-shadow">
          <div className="card-body p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-secondary/10 text-secondary rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                </svg>
              </div>
              <div>
                <div className="text-xs text-base-content/60 font-bold uppercase tracking-wider">Active Courses</div>
                <div className="text-3xl font-black text-base-content">
                  {loading ? <span className="loading loading-spinner loading-md text-secondary"></span> : stats.courses}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stat 3: Pending Inquiries */}
        <div className="card bg-base-100 shadow-sm border border-base-200 hover:shadow-md transition-shadow">
          <div className="card-body p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-warning/10 text-warning rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z" />
                </svg>
              </div>
              <div>
                <div className="text-xs text-base-content/60 font-bold uppercase tracking-wider">Pending Inquiries</div>
                <div className="text-3xl font-black text-base-content">
                  {loading ? <span className="loading loading-spinner loading-md text-warning"></span> : stats.inquiries}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stat 4: Published Blogs */}
        <div className="card bg-base-100 shadow-sm border border-base-200 hover:shadow-md transition-shadow">
          <div className="card-body p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-accent/10 text-accent rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
              </div>
              <div>
                <div className="text-xs text-base-content/60 font-bold uppercase tracking-wider">Published Blogs</div>
                <div className="text-3xl font-black text-base-content">
                  {loading ? <span className="loading loading-spinner loading-md text-accent"></span> : stats.blogs}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="card bg-base-100 shadow-sm border border-base-200">
        <div className="card-body p-0">
          <div className="p-4 sm:p-6 border-b border-base-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
            <h2 className="text-lg sm:text-xl font-bold text-base-content">Recent Inquiries</h2>
            <button className="btn btn-sm btn-outline w-full sm:w-auto">View All</button>
          </div>
          <div className="overflow-x-auto w-full">
            <table className="table table-zebra w-full border-t border-base-200/50">
              <thead>
                <tr className="bg-base-200/70 border-b border-base-200/50">
                  <th className="whitespace-nowrap">Name</th>
                  <th className="whitespace-nowrap">Subject</th>
                  <th className="whitespace-nowrap">Date</th>
                  <th className="whitespace-nowrap">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-base-200/50">
                {currentInquiries.map((inquiry) => (
                  <tr key={inquiry.id} className="hover:bg-base-200/40 transition-colors duration-150">
                    <td className="font-medium whitespace-nowrap">{inquiry.name}</td>
                    <td className="whitespace-nowrap">{inquiry.subject}</td>
                    <td className="whitespace-nowrap">{inquiry.date}</td>
                    <td>
                      <span className={`badge badge-sm whitespace-nowrap ${inquiry.status === 'Resolved' ? 'badge-success border-none text-white' : 'badge-warning border-none'}`}>
                        {inquiry.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {totalPages > 1 && (
            <div className="flex justify-center p-4 border-t border-base-200/50">
              <div className="join">
                <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className="join-item btn btn-sm">«</button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button key={i + 1} onClick={() => setCurrentPage(i + 1)} className={`join-item btn btn-sm ${currentPage === i + 1 ? 'btn-active' : ''}`}>{i + 1}</button>
                ))}
                <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages} className="join-item btn btn-sm">»</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;