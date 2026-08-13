import React from 'react';
import { FiUser, FiMail, FiPhone, FiCalendar, FiLock, FiShield, FiCreditCard, FiMapPin, FiEdit, FiClock, FiBell } from 'react-icons/fi';

function Profile() {
  const profile = {
    name: 'Charles John Buque',
    email: 'charles.buque@email.com',
    phone: '0912 345 6789',
    address: '123 San Pedro Street, Clark Freeport Zone, Pampanga',
    licenseNumber: 'N01-23-456789',
    licenseExpiry: 'May 15, 2031',
    dateOfBirth: 'May 15, 2001',
    memberSince: 'April 10, 2026',
    faceRecognition: 'Enabled'
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-2">My Profile</h1>
      <p className="text-gray-500 mb-6">Manage your personal information and account settings.</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Profile */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Header */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-4">
                <div className="h-20 w-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-3xl font-bold">
                  CB
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">{profile.name}</h2>
                  <p className="text-gray-500">Member since {profile.memberSince}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">Verified</span>
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full">Face Recognition Active</span>
                  </div>
                </div>
              </div>
              <button className="text-blue-600 hover:text-blue-700 flex items-center space-x-1 text-sm">
                <FiEdit className="h-4 w-4" />
                <span>Edit Profile</span>
              </button>
            </div>
          </div>

          {/* Profile Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-800 mb-4">Profile Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Full Name</p>
                <p className="font-medium text-gray-800">{profile.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone Number</p>
                <p className="font-medium text-gray-800">{profile.phone}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-gray-500">Address</p>
                <p className="font-medium text-gray-800">{profile.address}</p>
              </div>
            </div>
          </div>

          {/* Driver's License */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-800 mb-4">Driver's License Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-500">License Number</p>
                <p className="font-medium text-gray-800">{profile.licenseNumber}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">License Expiry</p>
                <p className="font-medium text-gray-800">{profile.licenseExpiry}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Date of Birth</p>
                <p className="font-medium text-gray-800">{profile.dateOfBirth}</p>
              </div>
            </div>
          </div>

          {/* Account Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-800 mb-4">Account Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Email Address</p>
                <p className="font-medium text-gray-800">{profile.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone Number</p>
                <p className="font-medium text-gray-800">{profile.phone}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Password</p>
                <p className="font-medium text-gray-800">••••••••</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Member Since</p>
                <p className="font-medium text-gray-800">{profile.memberSince}</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-sm text-gray-500">Keep your account information up to date to ensure a smooth rental experience.</p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Links */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h3 className="font-semibold text-gray-800 mb-3">Quick Links</h3>
            <div className="space-y-2">
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 text-sm text-gray-600 flex items-center space-x-2">
                <FiCalendar className="h-4 w-4" />
                <span>My Reservations</span>
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 text-sm text-gray-600 flex items-center space-x-2">
                <FiClock className="h-4 w-4" />
                <span>Rental History</span>
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 text-sm text-gray-600 flex items-center space-x-2">
                <FiBell className="h-4 w-4" />
                <span>Notifications</span>
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 text-sm text-gray-600 flex items-center space-x-2">
                <FiShield className="h-4 w-4" />
                <span>Security</span>
              </button>
            </div>
          </div>

          {/* Account Security */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h3 className="font-semibold text-gray-800 mb-3">Account Security</h3>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center space-x-2">
                <FiShield className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm font-medium text-gray-800">Face Recognition</p>
                  <p className="text-xs text-green-600">{profile.faceRecognition}</p>
                </div>
              </div>
              <span className="px-2 py-0.5 bg-green-200 text-green-700 text-xs rounded-full">Active</span>
            </div>
            <p className="text-sm text-gray-500 mt-2">Your account is protected with face recognition.</p>
            <button className="mt-3 w-full px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition font-medium">
              Manage Security Settings
            </button>
          </div>

          {/* Contact Support */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h3 className="font-semibold text-gray-800 mb-2">Need Help?</h3>
            <p className="text-sm text-gray-600">We're here to help you! If you need any assistance with your account.</p>
            <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;