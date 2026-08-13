import React, { useState } from 'react';
import { FiClock, FiCheckCircle, FiXCircle, FiCalendar, FiMapPin } from 'react-icons/fi';

const reservations = {
  pending: [
    { id: 'RES-2026-0012', vehicle: 'Toyota Innova MPV', pickup: 'May 25, 2026', return: 'May 28, 2026', price: '₱5,600.00', passengers: 7 }
  ],
  approved: [
    { id: 'RES-2026-0009', vehicle: 'Toyota Innova MPV', pickup: 'May 25, 2026', return: 'May 28, 2026', price: '₱5,600.00', passengers: 7, approvedOn: 'May 15, 2026' }
  ],
  ongoing: [
    { id: 'RES-2026-0007', vehicle: 'Toyota Innova MPV', pickup: 'May 15, 2026', return: 'May 18, 2026', price: '₱5,600.00', passengers: 3, duration: '3 Days' }
  ],
  completed: [
    { id: 'RES-2026-0005', vehicle: 'Toyota Innova MPV', pickup: 'May 1, 2026', return: 'May 4, 2026', price: '₱5,400.00', completedOn: 'May 4, 2026' },
    { id: 'RES-2026-0003', vehicle: 'Toyota Fortuner SUV', pickup: 'Apr 18, 2026', return: 'Apr 21, 2026', price: '₱7,800.00' },
    { id: 'RES-2026-0002', vehicle: 'Toyota Hiace Van', pickup: 'Apr 5, 2026', return: 'Apr 7, 2026', price: '₱8,400.00' }
  ]
};

function MyReservations() {
  const [activeTab, setActiveTab] = useState('pending');

  const tabs = [
    { id: 'pending', label: 'Pending', count: 2 },
    { id: 'approved', label: 'Approved', count: 1 },
    { id: 'ongoing', label: 'Ongoing', count: 1 },
    { id: 'completed', label: 'Completed', count: 3 },
    { id: 'cancelled', label: 'Cancelled', count: 1 }
  ];

  const getTabContent = () => {
    switch(activeTab) {
      case 'pending':
        return (
          <div className="space-y-4">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-yellow-800">These reservations are waiting for administrator approval.</p>
              <p className="text-sm text-yellow-600 mt-1">Showing 2 of 2 pending reservations</p>
            </div>
            {reservations.pending.map((res, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{res.id}</p>
                    <h3 className="font-semibold text-gray-800">{res.vehicle}</h3>
                  </div>
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">Pending</span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-3">
                  <div>
                    <p className="text-xs text-gray-500">Pickup Date & Time</p>
                    <p className="text-sm font-medium">{res.pickup}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Return Date & Time</p>
                    <p className="text-sm font-medium">{res.return}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                  <div>
                    <p className="text-xs text-gray-500">Passengers</p>
                    <p className="text-sm font-medium">{res.passengers}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Estimated Price</p>
                    <p className="text-sm font-bold text-blue-600">{res.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      
      case 'approved':
        return (
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-green-800">These reservations have been approved by the administrator.</p>
            </div>
            {reservations.approved.map((res, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{res.id}</p>
                    <h3 className="font-semibold text-gray-800">{res.vehicle}</h3>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full">Approved</span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-3">
                  <div>
                    <p className="text-xs text-gray-500">Approved On</p>
                    <p className="text-sm font-medium">{res.approvedOn}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Passengers</p>
                    <p className="text-sm font-medium">{res.passengers}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                  <div>
                    <p className="text-xs text-gray-500">Pickup Location</p>
                    <p className="text-sm font-medium flex items-center"><FiMapPin className="h-3 w-3 mr-1" /> Clark International Airport</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Final Price</p>
                    <p className="text-sm font-bold text-blue-600">{res.price}</p>
                  </div>
                </div>
                <button className="mt-3 w-full py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition font-medium">
                  View Details
                </button>
              </div>
            ))}
          </div>
        );
      
      case 'ongoing':
        return (
          <div className="space-y-4">
            {reservations.ongoing.map((res, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{res.id}</p>
                    <h3 className="font-semibold text-gray-800">{res.vehicle}</h3>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">Ongoing</span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-3">
                  <div>
                    <p className="text-xs text-gray-500">Pickup Date & Time</p>
                    <p className="text-sm font-medium">{res.pickup}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Return Date & Time</p>
                    <p className="text-sm font-medium">{res.return}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                  <div>
                    <p className="text-xs text-gray-500">Rental Duration</p>
                    <p className="text-sm font-medium">{res.duration}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Agreed Price</p>
                    <p className="text-sm font-bold text-blue-600">{res.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      
      case 'completed':
        return (
          <div className="space-y-4">
            {reservations.completed.map((res, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{res.id}</p>
                    <h3 className="font-semibold text-gray-800">{res.vehicle}</h3>
                  </div>
                  <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">Completed</span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-3">
                  <div>
                    <p className="text-xs text-gray-500">Pickup Date</p>
                    <p className="text-sm font-medium">{res.pickup}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Return Date</p>
                    <p className="text-sm font-medium">{res.return}</p>
                  </div>
                </div>
                {res.completedOn && (
                  <div className="mt-2">
                    <p className="text-xs text-gray-500">Completed On</p>
                    <p className="text-sm font-medium">{res.completedOn}</p>
                  </div>
                )}
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-xs text-gray-500">Final Price</p>
                  <p className="text-sm font-bold text-blue-600">{res.price}</p>
                </div>
              </div>
            ))}
          </div>
        );
      
      default:
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
            <p className="text-gray-500">No reservations in this category</p>
          </div>
        );
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-2">My Reservations</h1>
      <p className="text-gray-500 mb-6">Manage and track all your vehicle reservations.</p>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Content */}
      {getTabContent()}

      {/* Sidebar Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
          <h3 className="font-semibold text-gray-800 mb-2">Reservation Tips</h3>
          <ul className="space-y-1 text-sm text-gray-600">
            <li>• Reservations are subject to administrator approval.</li>
            <li>• You will receive a notification once your reservation status changes.</li>
            <li>• Ensure your contact information is up to date.</li>
          </ul>
        </div>

        <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-2">Rental Requirements</h3>
          <ul className="space-y-1 text-sm text-gray-600">
            <li>• Valid driver's license</li>
            <li>• Valid government-issued ID</li>
            <li>• Additional documents may be required</li>
          </ul>
        </div>
      </div>

      {/* Contact */}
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

export default MyReservations;