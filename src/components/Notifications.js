import React, { useState } from 'react';
import { FiBell, FiCheckCircle, FiClock, FiXCircle, FiInfo } from 'react-icons/fi';

const notifications = {
  all: [
    { id: 1, title: 'Reservation Approved', message: 'Your reservation RES-2026-0009 for Toyota Innova has been approved. Please check your reservation details.', time: 'May 4, 2026 • 9:15 AM', type: 'reservation', read: false, icon: FiCheckCircle, color: 'text-green-500' },
    { id: 2, title: 'Reminder: Upcoming Pickup', message: 'This is a reminder that your pickup for RES-2026-0009 is on May 15, 2026 at 10:00 AM. Please arrive on time and bring the required documents.', time: 'May 4, 2026 • 8:00 AM', type: 'reservation', read: false, icon: FiClock, color: 'text-yellow-500' },
    { id: 3, title: 'Vehicle Returned', message: 'Thank you! The vehicle for reservation RES-2026-0005 has been successfully returned.', time: 'May 4, 2026 • 10:20 AM', type: 'reservation', read: false, icon: FiCheckCircle, color: 'text-blue-500' },
    { id: 4, title: 'Reservation Completed', message: 'Your reservation RES-2026-0005 for Toyota Innova has been completed. Thank you for choosing Hollydot Car Rental!', time: 'May 4, 2026 • 10:25 AM', type: 'reservation', read: true, icon: FiCheckCircle, color: 'text-green-500' },
    { id: 5, title: 'Reservation Cancelled', message: 'Your reservation RES-2026-0001 has been cancelled. If you have any questions, please contact our support team.', time: 'Apr 27, 2026 • 2:30 PM', type: 'reservation', read: true, icon: FiXCircle, color: 'text-red-500' },
    { id: 6, title: 'Password Changed', message: 'Your account password was successfully changed.', time: 'May 4, 2026 • 9:30 AM', type: 'account', read: true, icon: FiInfo, color: 'text-purple-500' },
    { id: 7, title: 'Email Address Updated', message: 'Your email address was successfully updated.', time: 'May 2, 2026 • 3:15 PM', type: 'account', read: true, icon: FiInfo, color: 'text-purple-500' },
    { id: 8, title: 'Profile Updated', message: 'Your profile information has been updated successfully.', time: 'Apr 30, 2026 • 11:45 AM', type: 'account', read: true, icon: FiInfo, color: 'text-purple-500' },
    { id: 9, title: 'Scheduled Maintenance', message: 'Our system will undergo scheduled maintenance on May 6, 2026 from 12:00 AM to 2:00 AM. Some features may be temporarily unavailable.', time: 'May 4, 2026 • 4:45 PM', type: 'system', read: true, icon: FiInfo, color: 'text-orange-500' },
    { id: 10, title: 'New Feature Available', message: "We've added new features to improve your booking experience. Check them out now!", time: 'May 1, 2026 • 10:00 AM', type: 'system', read: true, icon: FiInfo, color: 'text-blue-500' },
  ]
};

function Notifications() {
  const [activeTab, setActiveTab] = useState('all');
  const [showAll, setShowAll] = useState(false);

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'unread', label: 'Unread' },
    { id: 'reservation', label: 'Reservations' },
    { id: 'account', label: 'Account' },
    { id: 'system', label: 'System' }
  ];

  const getFilteredNotifications = () => {
    if (activeTab === 'all') return notifications.all;
    if (activeTab === 'unread') return notifications.all.filter(n => !n.read);
    return notifications.all.filter(n => n.type === activeTab);
  };

  const filtered = getFilteredNotifications();
  const displayNotifications = showAll ? filtered : filtered.slice(0, 5);

  const summary = {
    total: notifications.all.length,
    unread: notifications.all.filter(n => !n.read).length,
    reservations: notifications.all.filter(n => n.type === 'reservation').length,
    account: notifications.all.filter(n => n.type === 'account').length,
    system: notifications.all.filter(n => n.type === 'system').length
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Notifications</h1>
      <p className="text-gray-500 mb-6">Stay updated with the latest announcements and important updates.</p>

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
            {tab.label}
          </button>
        ))}
      </div>

      {/* Unread Banner */}
      {activeTab === 'all' && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-blue-800">Unread Notifications ({summary.unread})</h3>
          <p className="text-sm text-blue-600">These are the latest notifications you haven't read yet.</p>
        </div>
      )}

      {/* Notification List */}
      <div className="space-y-4">
        {displayNotifications.map((notif) => (
          <div key={notif.id} className={`bg-white rounded-xl shadow-sm border p-4 ${!notif.read ? 'border-blue-200 bg-blue-50/30' : 'border-gray-100'}`}>
            <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-lg ${notif.read ? 'bg-gray-100' : 'bg-blue-100'} flex-shrink-0`}>
                <notif.icon className={`h-5 w-5 ${notif.color}`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className={`font-semibold ${!notif.read ? 'text-gray-800' : 'text-gray-600'}`}>{notif.title}</h4>
                  {!notif.read && (
                    <span className="px-2 py-0.5 bg-blue-600 text-white text-xs rounded-full">NEW</span>
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-1">{notif.message}</p>
                <p className="text-xs text-gray-400 mt-2">{notif.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Show More Button */}
      {filtered.length > 5 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-4 text-blue-600 hover:text-blue-700 font-medium text-sm"
        >
          {showAll ? 'Show less' : `View all ${filtered.length} notifications`}
        </button>
      )}

      {/* Notification Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-sm text-gray-500">Total Notifications</p>
          <p className="text-2xl font-bold text-gray-800">{summary.total}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-sm text-gray-500">Unread</p>
          <p className="text-2xl font-bold text-yellow-600">{summary.unread}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-sm text-gray-500">Reservations</p>
          <p className="text-2xl font-bold text-blue-600">{summary.reservations}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-sm text-gray-500">System</p>
          <p className="text-2xl font-bold text-purple-600">{summary.system}</p>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h3 className="font-semibold text-gray-800 mb-2">Notification Settings</h3>
        <p className="text-sm text-gray-600">Enable all notifications to receive important updates about your reservations and account activities.</p>
        <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">
          Manage Settings
        </button>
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

export default Notifications;