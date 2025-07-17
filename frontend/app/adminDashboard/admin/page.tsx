'use client';

import Sidebar from "../../components/Sidebar";
import { useAuth } from "../../context/AuthContext";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({ users: 0, products: 0, productClicks: 0 });
  const [loadingStats, setLoadingStats] = useState(true);
  const [statsError, setStatsError] = useState("");

  useEffect(() => {
    if (!isLoading) {
      if (!user || user.role !== "admin") {
        router.push("/login");
      }
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    const fetchStats = async () => {
      setLoadingStats(true);
      setStatsError("");
      try {
        const token = localStorage.getItem("authToken");
        const response = await fetch("https://veteritech.onrender.com/stats/summary", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to fetch stats");
        }
        setStats({
          users: result.data.users || 0,
          products: result.data.products || 0,
          productClicks: result.data.productClicks || 0,
        });
      } catch (err) {
        setStatsError((err as Error).message || "Failed to fetch stats");
      } finally {
        setLoadingStats(false);
      }
    };
    if (user && user.role === "admin") {
      fetchStats();
    }
  }, [user]);

  if (isLoading || !user || user.role !== "admin") {
    return (
      <div className="flex items-center justify-center h-screen">
        <span className="text-lg text-gray-600">Loading...</span>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <div className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-green-800">Welcome Admin 👋</h2>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">{user?.name || "Admin Name"}</span>
            <img
              src="https://i.pravatar.cc/300"
              alt="Admin Avatar"
              className="w-10 h-10 rounded-full border-2 border-green-600"
            />
          </div>
        </div>
        {/* Dashboard Cards */}
        <div className="p-6 overflow-y-auto">
          {statsError && (
            <div className="mb-4 text-red-600 font-semibold">{statsError}</div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
              <h3 className="text-lg font-semibold text-gray-700">Total Users</h3>
              <p className="text-2xl font-bold text-green-700 mt-2">
                {loadingStats ? "..." : stats.users}
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
              <h3 className="text-lg font-semibold text-gray-700">Total Products</h3>
              <p className="text-2xl font-bold text-green-700 mt-2">
                {loadingStats ? "..." : stats.products}
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
              <h3 className="text-lg font-semibold text-gray-700">Product Clicks</h3>
              <p className="text-2xl font-bold text-green-700 mt-2">
                {loadingStats ? "..." : stats.productClicks}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
