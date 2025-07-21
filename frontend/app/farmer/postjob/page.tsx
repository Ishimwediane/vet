'use client';

import { useState, useEffect, FormEvent } from 'react';
import { X, Loader2, Trash2, Pencil, CheckCircle } from 'lucide-react';

interface Job {
  _id: string;
  title: string;
  description: string;
  location: string;
  animal: string;
  contact: string;
  status?: string;
}

export default function HireVetPage() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [editingJob, setEditingJob] = useState<Job | null>(null);

  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;

  useEffect(() => {
    fetchJobs();

    // Close modal on Escape key press
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keyup', esc);
    return () => window.removeEventListener('keyup', esc);
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await fetch('https://veteritech.onrender.com/jobs/jobs', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      // Ensure jobs is always an array to avoid map errors
      setJobs(Array.isArray(data) ? data : data.jobs || []);
    } catch (err) {
      console.error('Error fetching jobs:', err);
    }
  };

  const postJob = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const form = e.currentTarget as HTMLFormElement;
    const data = Object.fromEntries(new FormData(form));

    if (!(data.title && data.description && data.location)) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        editingJob
          ? `https://veteritech.onrender.com/jobs/jobs/${editingJob._id}`
          : 'https://veteritech.onrender.com/jobs/jobs',
        {
          method: editingJob ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(data),
        }
      );

      const result = await res.json();

      if (!res.ok) {
        setError(result.message || 'Something went wrong');
        return;
      }

      alert(`Job ${editingJob ? 'updated' : 'posted'} successfully.`);
      setOpen(false);
      setEditingJob(null);
      form.reset();
      fetchJobs();
    } catch (err) {
      console.error(err);
      setError('A network error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const deleteJob = async (id: string) => {
    if (!confirm('Delete this job post?')) return;
    try {
      const res = await fetch(`https://veteritech.onrender.com/jobs/jobs/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        setJobs((prev) => prev.filter((job) => job._id !== id));
      } else {
        alert('Failed to delete job.');
      }
    } catch (err) {
      console.error(err);
      alert('Error deleting job.');
    }
  };

  const markAsCompleted = async (id: string) => {
    if (!confirm('Mark this job as completed?')) return;
    try {
      const res = await fetch(`https://veteritech.onrender.com/jobs/jobs/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: 'completed' }),
      });

      if (res.ok) {
        setJobs((prev) => prev.filter((job) => job._id !== id));
      } else {
        const result = await res.json();
        alert(result.message || 'Failed to mark as completed.');
      }
    } catch (err) {
      console.error(err);
      alert('Error marking job as completed.');
    }
  };

  const handleEdit = (job: Job) => {
    setEditingJob(job);
    setOpen(true);
  };

  return (
    <main className="p-6 md:p-12 bg-gray-50 text-[#2d2f16] space-y-16">
      {/* Hero */}
      <section className="bg-white rounded-xl shadow-md p-8 text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
          Healthy Animals, Thriving Farm
        </h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          A professional veterinarian is your best investment in productivity and peace of mind.
        </p>
        <button
          onClick={() => {
            setEditingJob(null);
            setOpen(true);
          }}
          className="inline-block mt-6 bg-amber-400 text-[#2d2f16] px-8 py-3 rounded-md font-semibold hover:bg-amber-500 transition"
        >
          Post a Vet Job
        </button>
      </section>

      {/* Why hire a vet */}
      <section className="grid gap-6 md:grid-cols-3">
        {[
          ['🩺 Prevent Costly Diseases', 'Routine check‑ups detect issues early—saving animals and money.'],
          ['📊 Boost Productivity', 'Healthy livestock gain weight faster and produce more.'],
          ['💡 Expert Advice', 'Get tailored feeding, breeding and housing recommendations.'],
        ].map(([title, desc]) => (
          <div key={title} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
            <p className="text-gray-700 text-sm">{desc}</p>
          </div>
        ))}
      </section>

      {/* My Posted Jobs */}
      <section>
        <h2 className="text-2xl font-bold mb-4 text-gray-800">My Posted Jobs</h2>
        {jobs.filter((job) => job.status !== 'completed').length === 0 ? (
          <p className="text-gray-600">No jobs posted yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {jobs
              .filter((job) => job.status !== 'completed')
              .map((job) => (
                <div
                  key={job._id}
                  className="bg-white border rounded-xl p-6 shadow-sm relative hover:shadow-lg transition"
                >
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">{job.title}</h3>
                  <p className="text-sm text-gray-700 mb-1">{job.description}</p>
                  <p className="text-sm text-gray-600">
                    📍 <span className="font-medium">{job.location}</span> | 🐄 {job.animal} | ☎ {job.contact}
                  </p>
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button
                      onClick={() => handleEdit(job)}
                      className="text-blue-600 hover:text-blue-800"
                      title="Edit"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => deleteJob(job._id)}
                      className="text-red-600 hover:text-red-800"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                    <button
                      onClick={() => markAsCompleted(job._id)}
                      className="text-green-600 hover:text-green-800"
                      title="Mark as Completed"
                    >
                      <CheckCircle size={18} />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </section>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative w-full max-w-lg bg-white rounded-xl shadow-lg p-6 md:p-8 z-10">
            <button
              onClick={() => {
                setOpen(false);
                setEditingJob(null);
              }}
              aria-label="Close"
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>

            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              {editingJob ? 'Update Vet Job' : 'Post a Vet Job'}
            </h3>

            <form onSubmit={postJob} className="space-y-4">
              <input
                name="title"
                defaultValue={editingJob?.title || ''}
                required
                placeholder="Job Title"
                className="w-full px-4 py-2 border rounded-md placeholder-gray-500 focus:outline-none"
              />
              <textarea
                name="description"
                defaultValue={editingJob?.description || ''}
                required
                placeholder="Describe the issue, animals, etc."
                className="w-full h-28 px-4 py-2 border rounded-md resize-none placeholder-gray-500 focus:outline-none"
              />
              <div className="flex gap-4">
                <input
                  name="location"
                  defaultValue={editingJob?.location || ''}
                  required
                  placeholder="Location"
                  className="w-[200px] px-4 py-2 border rounded-md placeholder-gray-500 focus:outline-none"
                />
                <input
                  name="animal"
                  defaultValue={editingJob?.animal || ''}
                  required
                  placeholder="Animal Type"
                  className="w-[200px] px-4 py-2 border rounded-md placeholder-gray-500 focus:outline-none"
                />
              </div>
              <input
                name="contact"
                defaultValue={editingJob?.contact || ''}
                required
                type="tel"
                placeholder="Contact Number"
                className="w-full px-4 py-2 border rounded-md placeholder-gray-500 focus:outline-none"
              />

              {error && <p className="text-sm text-red-600">{error}</p>}

              <div className="flex justify-end gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setEditingJob(null);
                  }}
                  className="px-4 py-2 border rounded-md text-gray-700 hover:bg-gray-100 transition"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2 bg-green-800 text-white rounded-md font-semibold hover:bg-green-700 transition flex items-center gap-2"
                >
                  {loading && <Loader2 size={16} className="animate-spin" />}
                  {editingJob ? 'Update' : 'Post'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
