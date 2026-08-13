import React, { useState } from 'react';
import { FiStar, FiMessageSquare, FiCalendar, FiUser, FiMail, FiSend, FiClock } from 'react-icons/fi';

const feedbackList = [
  { 
    id: 1, 
    title: 'Excellent Service!', 
    rating: 5, 
    comment: 'The car was clean and in great condition. The staff was friendly and very accommodating. Will definitely rent again!',
    date: 'May 2, 2026',
    reservation: 'RES-2026-0009',
    status: 'Published'
  },
  { 
    id: 2, 
    title: 'Good Experience', 
    rating: 4, 
    comment: 'Smooth booking process and easy pickup. The vehicle was good, but it could use more interior cleaning.',
    date: 'Apr 20, 2026',
    reservation: 'RES-2026-0005',
    status: 'Published'
  },
  { 
    id: 3, 
    title: 'Needs Improvement', 
    rating: 2, 
    comment: 'I had issues with the air conditioning and it took a while to get assistance. Hope this will be improved.',
    date: 'Apr 10, 2026',
    reservation: 'RES-2026-0002',
    status: 'Under Review'
  },
];

function Feedback() {
  const [formData, setFormData] = useState({
    title: '',
    rating: 5,
    comment: '',
    reservation: ''
  });

  const ratingSummary = {
    5: 12,
    4: 4,
    3: 1,
    2: 1,
    1: 0,
    total: 18
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Feedback</h1>
      <p className="text-gray-500 mb-6">We value your feedback! Share your experience and help us improve our services.</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">My Feedback</h2>
          <p className="text-sm text-gray-500 mb-4">View the feedback you've submitted.</p>

          <div className="space-y-4">
            {feedbackList.map((feedback) => (
              <div key={feedback.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-800">{feedback.title}</h3>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    feedback.status === 'Published' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {feedback.status}
                  </span>
                </div>
                
                <div className="flex items-center space-x-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} className={`h-4 w-4 ${i < feedback.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                  ))}
                  <span className="text-sm text-gray-500 ml-1">{feedback.rating}.0</span>
                </div>

                <p className="text-sm text-gray-600 mt-2">{feedback.comment}</p>

                <div className="flex items-center space-x-4 mt-3 pt-3 border-t border-gray-100 text-sm text-gray-500">
                  <span className="flex items-center"><FiCalendar className="h-3 w-3 mr-1" /> {feedback.date}</span>
                  <span className="flex items-center"><FiMessageSquare className="h-3 w-3 mr-1" /> {feedback.reservation}</span>
                </div>
              </div>
            ))}
          </div>

          <p className="text-sm text-gray-500 mt-4">Showing 1 to 3 of 3 feedback</p>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Rating Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h3 className="font-semibold text-gray-800 mb-3">Feedback Summary</h3>
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map((star) => (
                <div key={star} className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1 w-16">
                    <span className="text-sm text-gray-600">{star} ⭐</span>
                  </div>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-yellow-400 rounded-full"
                      style={{ width: `${(ratingSummary[star] / ratingSummary.total) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-500 w-8">({ratingSummary[star]})</span>
                </div>
              ))}
              <div className="mt-2 pt-2 border-t border-gray-100">
                <p className="text-sm font-medium text-gray-800">Total Feedback: {ratingSummary.total}</p>
              </div>
            </div>
          </div>

          {/* Submit Feedback */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h3 className="font-semibold text-gray-800 mb-3">Submit New Feedback</h3>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Feedback Title"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Rating:</span>
                {[1,2,3,4,5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setFormData({...formData, rating: star})}
                    className="focus:outline-none"
                  >
                    <FiStar className={`h-5 w-5 ${star <= formData.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                  </button>
                ))}
              </div>
              <textarea
                placeholder="Share your experience..."
                rows="3"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.comment}
                onChange={(e) => setFormData({...formData, comment: e.target.value})}
              />
              <input
                type="text"
                placeholder="Reservation ID (e.g., RES-2026-0009)"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.reservation}
                onChange={(e) => setFormData({...formData, reservation: e.target.value})}
              />
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium flex items-center justify-center space-x-2">
                <FiSend className="h-4 w-4" />
                <span>Submit Feedback</span>
              </button>
            </div>
          </div>

          {/* Contact Support */}
          <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
            <h3 className="font-semibold text-gray-800 mb-2">We're Here to Help</h3>
            <p className="text-sm text-gray-600">Have an issue that needs immediate attention?</p>
            <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Feedback;