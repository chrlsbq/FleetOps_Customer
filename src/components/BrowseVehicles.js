import React, { useState } from 'react';
import { FiSearch, FiFilter, FiChevronDown, FiStar, FiTruck } from 'react-icons/fi';

const vehicles = [
  { id: 1, name: 'Toyota Innova', type: 'MPV', seats: 7, price: 2500, image: '🚗', rating: 4.5 },
  { id: 2, name: 'Mitsubishi Xpander', type: 'MPV', seats: 7, price: 2300, image: '🚙', rating: 4.3 },
  { id: 3, name: 'Toyota Veloz', type: 'MPV', seats: 7, price: 2300, image: '🚐', rating: 4.4 },
  { id: 4, name: 'Toyota Fortuner', type: 'SUV', seats: 7, price: 3800, image: '🚘', rating: 4.7 },
  { id: 5, name: 'Honda City', type: 'Sedan', seats: 5, price: 1800, image: '🚗', rating: 4.2 },
  { id: 6, name: 'Nissan Urban', type: 'Van', seats: 15, price: 4000, image: '🚐', rating: 4.1 },
  { id: 7, name: 'Hyundai Starex', type: 'Van', seats: 12, price: 3500, image: '🚙', rating: 4.3 },
  { id: 8, name: 'Toyota Hiace', type: 'Van', seats: 15, price: 4200, image: '🚐', rating: 4.6 },
];

function BrowseVehicles() {
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState(6000);

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Browse Vehicles</h1>
        <p className="text-gray-500">Find the perfect vehicle for your trip</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100 sticky top-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">Filters</h3>
              <button className="text-sm text-blue-600 hover:text-blue-700">Clear All</button>
            </div>

            {/* Vehicle Type */}
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700 block mb-2">Vehicles</label>
              <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>All Types</option>
                <option>MPV</option>
                <option>SUV</option>
                <option>Sedan</option>
                <option>Van</option>
              </select>
            </div>

            {/* Seating Capacity */}
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700 block mb-2">Seating Capacity</label>
              <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>All Capacity</option>
                <option>5 Seats</option>
                <option>7 Seats</option>
                <option>12 Seats</option>
                <option>15 Seats</option>
              </select>
            </div>

            {/* Transmission */}
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700 block mb-2">Transmission</label>
              <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>All Transmission</option>
                <option>Automatic</option>
                <option>Manual</option>
              </select>
            </div>

            {/* Price Range */}
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700 block mb-2">Price Range (per day)</label>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">₱1,000</span>
                <input
                  type="range"
                  min="1000"
                  max="6000"
                  step="500"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="flex-1"
                />
                <span className="text-sm text-gray-500">₱{priceRange.toLocaleString()}</span>
              </div>
            </div>

            {/* Availability */}
            <div className="mb-4">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded border-gray-300 text-blue-600" />
                <span className="text-sm text-gray-700">Available Only</span>
              </label>
            </div>

            {/* Features */}
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Features</p>
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-gray-300 text-blue-600" />
                  <span className="text-sm text-gray-700">Airconditioned</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-gray-300 text-blue-600" />
                  <span className="text-sm text-gray-700">Large Luggage Capacity</span>
                </label>
              </div>
            </div>

            <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium">
              Apply Filters
            </button>
          </div>
        </div>

        {/* Vehicle Grid */}
        <div className="lg:col-span-3">
          {/* Search */}
          <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100 mb-6">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search vehicles..."
                className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <p className="text-sm text-gray-500 mb-4">18 vehicles available</p>

          {/* Vehicle Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {vehicles.map((vehicle) => (
              <div key={vehicle.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-4xl">{vehicle.image}</div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{vehicle.name}</h3>
                      <p className="text-sm text-gray-500">{vehicle.type}</p>
                      <p className="text-sm text-gray-500">{vehicle.seats} Seats</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <FiStar className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">{vehicle.rating}</span>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <p className="text-lg font-bold text-blue-600">₱{vehicle.price.toLocaleString()} <span className="text-sm font-normal text-gray-500">/ day</span></p>
                  <button className="px-4 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition">
                    Rent Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-6 flex items-center justify-between bg-white rounded-xl shadow-sm p-4 border border-gray-100">
            <p className="text-sm text-gray-500">Showing 1 to 8 of 18 vehicles</p>
            <div className="flex space-x-2">
              <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">Previous</button>
              <button className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm">1</button>
              <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">2</button>
              <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">3</button>
              <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BrowseVehicles;