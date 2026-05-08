import React, { useState, useEffect } from 'react';

const ManageUsers = () => {
  // Static mock data - eventually this will come from your backend API
  const [users, setUsers] = useState([
    { id: 1, name: "Rahul Sharma", email: "rahul@example.com", course: "Class 12th Physics Mastery", payment: "Paid", progress: "85%" },
    { id: 2, name: "Priya Singh", email: "priya@example.com", course: "NEET Crash Course", payment: "Pending", progress: "10%" },
    { id: 3, name: "Amit Patel", email: "amit@example.com", course: "Basic Mathematics", payment: "Paid", progress: "45%" },
    { id: 4, name: "Sneha Reddy", email: "sneha@example.com", course: "Class 11th Physics", payment: "Paid", progress: "60%" },
  ]);

  // Pagination Logic
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const indexOfLastUser = currentPage * itemsPerPage;
  const indexOfFirstUser = indexOfLastUser - itemsPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(users.length / itemsPerPage);

  // Ensure current page is valid after deletions or itemsPerPage changes
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [users.length, currentPage, totalPages]);

  return (
    <div className="font-sans">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">Manage Students</h1>
          <p className="text-sm sm:text-base text-gray-500">View registered student lists, track course progress, and check payment status.</p>
        </div>
        <button className="btn btn-neutral btn-outline shadow-sm w-full sm:w-auto">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-1"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>
          Export CSV
        </button>
      </div>

      {/* Students Table */}
      <div className="card bg-base-100 shadow-sm border border-base-200">
        <div className="overflow-x-auto w-full">
          <table className="table table-zebra w-full border-t border-base-200/50">
            <thead>
              <tr className="bg-base-200/50 text-base-content border-b border-base-200/50">
                <th className="whitespace-nowrap">Student Name</th>
                <th className="whitespace-nowrap">Email</th>
                <th className="whitespace-nowrap">Enrolled Course</th>
                <th className="whitespace-nowrap">Payment Status</th>
                <th className="whitespace-nowrap">Progress</th>
                <th className="text-right whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-base-200/50">
              {currentUsers.map((user) => (
                <tr key={user.id} className="hover:bg-base-200/40 transition-colors duration-150">
                  <td className="font-bold text-base-content whitespace-nowrap">{user.name}</td>
                  <td className="text-base-content/80 whitespace-nowrap">{user.email}</td>
                  <td className="whitespace-nowrap">
                    <span className="badge badge-ghost badge-sm font-medium whitespace-nowrap">{user.course}</span>
                  </td>
                  <td className="whitespace-nowrap">
                    <span className={`badge badge-sm whitespace-nowrap ${user.payment === 'Paid' ? 'badge-success border-none text-white' : 'badge-warning border-none'}`}>
                      {user.payment}
                    </span>
                  </td>
                  <td className="whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <progress className="progress progress-primary w-16" value={parseInt(user.progress)} max="100"></progress>
                      <span className="text-xs font-bold text-base-content/70">{user.progress}</span>
                    </div>
                  </td>
                  <td className="text-right whitespace-nowrap">
                    <div className="flex justify-end gap-1 sm:gap-2">
                      <button className="btn btn-sm btn-ghost text-primary border border-base-300">View</button>
                      <button className="btn btn-sm btn-ghost text-error border border-base-300">Revoke</button>
                    </div>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-gray-500">No registered students found.</td>
                </tr>
              )}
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
  );
};

export default ManageUsers;