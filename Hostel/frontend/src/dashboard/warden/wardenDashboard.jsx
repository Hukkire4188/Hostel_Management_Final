import React from "react";
import { Link } from "react-router-dom";

const WardenDashboard = () => {
  return (
    <div className="min-h-screen flex bg-gray-50">

      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-5">
        <h2 className="text-lg font-bold text-gray-700 mb-6">Menu</h2>

        <nav className="space-y-3">
          <Link
            to="#"
            className="flex items-center gap-3 p-3 rounded-lg bg-emerald-600 text-white font-semibold"
          >
            Overview
          </Link>

          <Link
            to="#"
            className="flex items-center gap-3 p-3 rounded-lg text-gray-700 hover:bg-gray-100"
          >
            Room Monitoring
          </Link>

          <Link
            to="#"
            className="flex items-center gap-3 p-3 rounded-lg text-gray-700 hover:bg-gray-100"
          >
            Complaints
          </Link>

          <Link
            to="#"
            className="flex items-center gap-3 p-3 rounded-lg text-gray-700 hover:bg-gray-100"
          >
            Staff Monitoring
          </Link>

          <Link
            to="#"
            className="flex items-center gap-3 p-3 rounded-lg text-gray-700 hover:bg-gray-100"
          >
            Reports
          </Link>

          <Link
            to="#"
            className="flex items-center gap-3 p-3 rounded-lg text-gray-700 hover:bg-gray-100"
          >
            Notifications
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Warden Dashboard</h1>
            <p className="text-gray-500">Central Boys Hostel</p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-gray-700">Warden</span>
            <button className="bg-gray-200 px-4 py-2 rounded-md">Edit profile</button>
            <button className="bg-red-200 text-red-700 px-4 py-2 rounded-md">
              Logout
            </button>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 font-semibold mb-2">Total Rooms</h3>
            <p className="text-3xl font-bold">120</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 font-semibold mb-2">Occupied Rooms</h3>
            <p className="text-3xl font-bold">98</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 font-semibold mb-2">Pending Complaints</h3>
            <p className="text-3xl font-bold">14</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 font-semibold mb-2">Staff Count</h3>
            <p className="text-3xl font-bold">22</p>
          </div>

        </div>
      </main>
    </div>
  );
};

export default WardenDashboard;
