import React, { useState } from 'react';
import { FiCalendar, FiClock, FiDollarSign, FiTrendingUp, FiCheckCircle, FiXCircle, FiTruck } from 'react-icons/fi';

const rentalHistory = [
  { 
    id: 'RES-2026-0005', 
    vehicle: 'Toyota Innova MPV', 
    type: 'MPV',
    pickup: 'May 1, 2026', 
    return: 'May 4, 2026',
    time: '10:00 AM',
    price: '₱5,400.00',
    status: 'Completed',
    duration: '3 Days'
  },
  { 
    id: 'RES-2026-0003', 
    vehicle: 'Toyota Fortuner SUV', 
    type: 'SUV',
    pickup: 'Apr 18, 2026', 
    return: 'Apr 21, 2026',
    time: '9:00 AM',
    price: '₱7,800.00',
    status: 'Completed',
    duration: '3 Days'
  },
  { 
    id: 'RES-2026-0002', 
    vehicle: 'Toyota Hiace Van', 
    type: 'Van',
    pickup: 'Apr 5, 2026', 
    return: 'Apr 7, 2026',
    time: '8:00 AM',
    price: '₱8,400.00',
    status: 'Completed',
    duration: '2 Days'
  },
  { 
    id: 'RES-2026-0001', 
    vehicle: 'Toyota Vios Sedan', 
    type: 'Sedan',
    pickup: 'Mar 28, 2026', 
    return: 'Mar 30, 2026',
    time: '2:00 PM',
    price: '₱3,600.00',
    status: 'Completed',
    duration: '2 Days'
  },
  { 
    id: 'RES-2026-0006', 
    vehicle: 'Mitsubishi Xpander MPV', 
    type: 'MPV',
    pickup: 'Feb 15, 2026', 
    return: 'Feb 18, 2026',
    time: '10:00 AM',
    price: '₱6,900.00',
    status: 'Completed',
    duration: '3 Days'
  },
];

function RentalHistory() {
  const [filter, setFilter] = useState('all');

  const stats = {
    total: 12,
    totalDays: 20,
    totalSpent: '₱78,600.00',
    completed: 8,
    cancelled: 2
  };

  const mostRented = 'Toyota Innova';

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Rental History</h1>
      <p className="text-gray-500 mb-6">View your past rentals and details.</p>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button 
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          All Rentals
        </button>
        <button 
          onClick={() => setFilter('completed')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            filter === 'completed' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Completed
        </button>
        <button 
          onClick={() => setFilter('cancelled')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            filter === 'cancelled' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Cancelled
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-sm text-gray-500">Total Rentals</p>
          <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-sm text-gray-500">Total Days Rented</p>
          <p className="text-2xl font-bold text-gray-800">{stats.totalDays}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-sm text-gray-500">Total Spent</p>
          <p className="text-2xl font-bold text-blue-600">{stats.totalSpent}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-sm text-gray-500">Most Rented</p>
          <p className="text-lg font-bold text-gray-800">{mostRented}</p>
          <p className="text-xs text-gray-400">Rented 4 times</p>
        </div>
      </div>

      {/* Rental List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gray-50">
          <p className="text-sm text-gray-600">Showing {rentalHistory.length} of {stats.total} rentals</p>
        </div>
        
        <div className="divide-y divide-gray-100">
          {rentalHistory.map((rental) => (
            <div key={rental.id} className="p-4 hover:bg-gray-50 transition">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="bg-blue-50 p-2 rounded-lg">
                    <FiTruck className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <p className="text-sm text-gray-500">{rental.id}</p>
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                        {rental.status}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-800">{rental.vehicle}</h3>
                    <p className="text-sm text-gray-500">{rental.type}</p>
                  </div>
                </div>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  View Details →
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                <div>
                  <p className="text-xs text-gray-500">Pickup Date</p>
                  <p className="text-sm font-medium">{rental.pickup}</p>
                  <p className="text-xs text-gray-400">{rental.time}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Return Date</p>
                  <p className="text-sm font-medium">{rental.return}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Duration</p>
                  <p className="text-sm font-medium">{rental.duration}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Total Price</p>
                  <p className="text-sm font-bold text-blue-600">{rental.price}</p>
                  <p className="text-xs text-gray-400">Administrator Approved</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
          <p className="text-sm text-gray-500">Showing 1 to 5 of 12 rentals</p>
          <div className="flex space-x-2">
            <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-100">Previous</button>
            <button className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm">1</button>
            <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-100">2</button>
            <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-100">3</button>
            <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-100">Next</button>
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h3 className="font-semibold text-gray-800 mb-2">Need Assistance?</h3>
        <p className="text-sm text-gray-600">We're here to help you.</p>
        <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
          <div>📞 0912 345 6789</div>
          <div>✉️ support@hollydot.com</div>
          <div>🕐 Mon - Sat: 8:00 AM - 6:00 PM</div>
          <div>📍 Clark Freeport Zone, Pampanga</div>
        </div>
      </div>
    </div>
  );
}

export default RentalHistory;