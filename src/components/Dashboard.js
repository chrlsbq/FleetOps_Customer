import React from 'react';
import { FiTruck, FiClock, FiCheckCircle, FiXCircle, FiBell, FiArrowRight } from 'react-icons/fi';

function Dashboard() {
  return (
    <div>
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 mb-6 text-white">
        <h1 className="text-2xl font-bold">Welcome, Charles Buque 🚗</h1>
        <p className="text-blue-100 mt-1">Good afternoon! Ready for another great journey with Hollydot?</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Available Vehicles</p>
              <p className="text-2xl font-bold text-gray-800">18</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
              <FiTruck className="h-5 w-5" />
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-1">vehicles available</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Pending Reservations</p>
              <p className="text-2xl font-bold text-gray-800">2</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg text-yellow-600">
              <FiClock className="h-5 w-5" />
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-1">waiting for approval</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active Rental</p>
              <p className="text-2xl font-bold text-gray-800">1</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg text-green-600">
              <FiCheckCircle className="h-5 w-5" />
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-1">ongoing rental</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Completed Rentals</p>
              <p className="text-2xl font-bold text-gray-800">5</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg text-purple-600">
              <FiXCircle className="h-5 w-5" />
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-1">total completed</p>
        </div>
      </div>

      {/* Latest Reservation & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Latest Reservation</h2>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-500">Reservation No.</p>
              <p className="font-medium text-gray-800">RES-2025-0056</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Vehicle</p>
              <p className="font-medium text-gray-800">Toyota Innova</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Pickup Date</p>
                <p className="font-medium text-gray-800">May 25, 2025</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Return Date</p>
                <p className="font-medium text-gray-800">May 28, 2025</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Recommended For You</h2>
          <div className="flex items-center space-x-4">
            <div className="bg-blue-50 p-4 rounded-xl">
              <FiTruck className="h-10 w-10 text-blue-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-800">Toyota Fortuner</p>
              <p className="text-sm text-gray-500">SUV · 7 Seats · Diesel</p>
              <p className="text-xs text-gray-400 mt-1">Because it matches your previous rentals</p>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Notifications</h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 pb-3 border-b border-gray-100">
              <FiBell className="h-5 w-5 text-green-500 mt-0.5" />
              <div>
                <p className="text-sm text-gray-800">Reservation RES-2025-0048 has been approved</p>
                <p className="text-xs text-gray-400">May 20, 2025 · 10:30 AM</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 pb-3 border-b border-gray-100">
              <FiBell className="h-5 w-5 text-yellow-500 mt-0.5" />
              <div>
                <p className="text-sm text-gray-800">Reminder: Your vehicle pickup is tomorrow</p>
                <p className="text-xs text-gray-400">May 24, 2025 · 06:00 PM</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <FiBell className="h-5 w-5 text-blue-500 mt-0.5" />
              <div>
                <p className="text-sm text-gray-800">New announcement: Office is closed on May 26</p>
                <p className="text-xs text-gray-400">May 23, 2025 · 02:15 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition">
              <div className="flex items-center space-x-3">
                <FiTruck className="h-5 w-5 text-blue-600" />
                <span className="font-medium text-gray-800">Browse Vehicles</span>
              </div>
              <FiArrowRight className="h-4 w-4 text-blue-600" />
            </button>
            <button className="w-full flex items-center justify-between p-3 bg-green-50 hover:bg-green-100 rounded-lg transition">
              <div className="flex items-center space-x-3">
                <FiCheckCircle className="h-5 w-5 text-green-600" />
                <span className="font-medium text-gray-800">My Reservations</span>
              </div>
              <FiArrowRight className="h-4 w-4 text-green-600" />
            </button>
            <button className="w-full flex items-center justify-between p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition">
              <div className="flex items-center space-x-3">
                <FiClock className="h-5 w-5 text-purple-600" />
                <span className="font-medium text-gray-800">Rental History</span>
              </div>
              <FiArrowRight className="h-4 w-4 text-purple-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;