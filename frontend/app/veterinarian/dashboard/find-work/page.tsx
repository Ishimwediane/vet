'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/app/components/Navbar';

const FindWorkPage = () => {
  const jobs = [
    {
      id: 1,
      title: 'Cattle vaccination',
      category: 'Cattle',
      specialization: 'Vaccination',
      location: 'Kigali',
      description: 'Vaccinate 20 cattle against FMD',
      postedBy: 'Farmer Alice',
      contact: 'alice@example.com',
      postedAt: '2025-07-01',
    },
    {
      id: 2,
      title: 'Poultry disease check',
      category: 'Poultry',
      specialization: 'Disease Diagnosis',
      location: 'Butare',
      description: 'Diagnose respiratory illness in chickens',
      postedBy: 'Farmer Bob',
      contact: 'bob@example.com',
      postedAt: '2025-06-29',
    },
  ];

  const [searchTerm, setSearchTerm] = useState('');
  const [filteredJobs, setFilteredJobs] = useState(jobs);

  useEffect(() => {
    setFilteredJobs(
      jobs.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [searchTerm]);

  const handleLogout = () => {
    alert('Logged out! Implement real logout logic here.');
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Navbar userName="Dr. Jane Doe" onLogout={handleLogout} />

      <div className="max-w-4xl mx-auto px-6 py-8">
        <h2 className="text-2xl font-bold mb-4">Find Work</h2>

        <input
          type="text"
          placeholder="Search jobs by title, category, location..."
          className="mb-6 w-full max-w-xl px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-700"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />

        <div className="space-y-4">
          {filteredJobs.length === 0 ? (
            <p className="text-gray-600">No matching jobs found.</p>
          ) : (
            filteredJobs.map(job => (
              <div
                key={job.id}
                className="bg-white p-4 rounded-md shadow border border-gray-200"
              >
                <h3 className="font-semibold text-lg mb-1">{job.title}</h3>
                <p><strong>Category:</strong> {job.category}</p>
                <p><strong>Specialization:</strong> {job.specialization}</p>
                <p><strong>Location:</strong> {job.location}</p>
                <p><strong>Description:</strong> {job.description}</p>
                <p><strong>Posted By:</strong> {job.postedBy}</p>
                <p><strong>Contact:</strong> {job.contact}</p>
                <p className="text-xs text-gray-500 mt-1">Posted At: {job.postedAt}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default FindWorkPage;
