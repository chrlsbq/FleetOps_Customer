import React, { useState } from 'react';
import { 
  FiHome, 
  FiTruck, 
  FiCalendar, 
  FiClock, 
  FiBell, 
  FiMessageSquare, 
  FiUser, 
  FiShield, 
  FiHelpCircle,
  FiLogOut,
  FiMenu,
  FiX
} from 'react-icons/fi';
import Dashboard from './components/Dashboard';
import BrowseVehicles from './components/BrowseVehicles';
import MyReservations from './components/MyReservations';
import RentalHistory from './components/RentalHistory';
import Notifications from './components/Notifications';
import Feedback from './components/Feedback';
import Profile from './components/Profile';
import Security from './components/Security';
import HelpCenter from './components/HelpCenter';

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: FiHome },
    { id: 'browse', label: 'Browse Vehicles', icon: FiTruck },
    { id: 'reservations', label: 'My Reservations', icon: FiCalendar },
    { id: 'history', label: 'Rental History', icon: FiClock },
    { id: 'notifications', label: 'Notifications', icon: FiBell },
    { id: 'feedback', label: 'Feedback', icon: FiMessageSquare },
    { id: 'profile', label: 'My Profile', icon: FiUser },
    { id: 'security', label: 'Security', icon: FiShield },
    { id: 'help', label: 'Help Center', icon: FiHelpCircle },
  ];

  const renderPage = () => {
    switch(activePage) {
      case 'dashboard':
        return <Dashboard />;
      case 'browse':
        return <BrowseVehicles />;
      case 'reservations':
        return <MyReservations />;
      case 'history':
        return <RentalHistory />;
      case 'notifications':
        return <Notifications />;
      case 'feedback':
        return <Feedback />;
      case 'profile':
        return <Profile />;
      case 'security':
        return <Security />;
      case 'help':
        return <HelpCenter />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-gray-200 transition-all duration-300 fixed h-full z-20 overflow-y-auto`}>
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className={`flex items-center space-x-2 ${!sidebarOpen && 'justify-center w-full'}`}>
              <div className="bg-blue-600 text-white p-1.5 rounded-lg flex-shrink-0">
                <FiTruck className="h-6 w-6" />
              </div>
              {sidebarOpen && (
                <div>
                  <span className="text-xl font-bold text-gray-800">FleetOps</span>
                  <p className="text-xs text-gray-500">Hollydot Car Rental</p>
                </div>
              )}
            </div>
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1 hover:bg-gray-100 rounded-lg"
            >
              {sidebarOpen ? <FiX className="h-5 w-5 text-gray-500" /> : <FiMenu className="h-5 w-5 text-gray-500" />}
            </button>
          </div>
        </div>

        <nav className="p-3 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition ${
                activePage === item.id
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <item.icon className={`h-5 w-5 flex-shrink-0 ${activePage === item.id ? 'text-blue-600' : 'text-gray-400'}`} />
              {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
            </button>
          ))}
          
          <div className="border-t border-gray-200 my-2"></div>
          
          <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-red-600 hover:bg-red-50 transition">
            <FiLogOut className="h-5 w-5" />
            {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
        </nav>

        {sidebarOpen && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-white">
            <div className="flex items-center space-x-3">
              <div className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-medium">
                CB
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">Charles Buque</p>
                <p className="text-xs text-gray-500">charles.buque@email.com</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
        <div className="p-6">
          {renderPage()}
        </div>
      </div>
    </div>
  );
}

export default App;