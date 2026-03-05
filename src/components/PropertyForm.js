import React, { useState } from 'react';

function PropertyForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    sqft: '',
    bedrooms: '',
    bathrooms: '',
    yearBuilt: '',
    location: '',
    propertyType: 'house'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Square Feet */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Square Feet *
          </label>
          <input
            type="number"
            name="sqft"
            value={formData.sqft}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 
                     focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                     transition duration-200"
            placeholder="e.g., 2000"
          />
        </div>

        {/* Bedrooms */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Bedrooms *
          </label>
          <select
            name="bedrooms"
            value={formData.bedrooms}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300
                     focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                     transition duration-200"
          >
            <option value="">Select...</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5+</option>
          </select>
        </div>

        {/* Bathrooms */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Bathrooms *
          </label>
          <select
            name="bathrooms"
            value={formData.bathrooms}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300
                     focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                     transition duration-200"
          >
            <option value="">Select...</option>
            <option value="1">1</option>
            <option value="1.5">1.5</option>
            <option value="2">2</option>
            <option value="2.5">2.5</option>
            <option value="3">3</option>
            <option value="4">4+</option>
          </select>
        </div>

        {/* Year Built */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Year Built
          </label>
          <input
            type="number"
            name="yearBuilt"
            value={formData.yearBuilt}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300
                     focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                     transition duration-200"
            placeholder="e.g., 1995"
          />
        </div>

        {/* Location */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Location *
          </label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300
                     focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                     transition duration-200"
            placeholder="Enter city or address"
          />
        </div>

        {/* Property Type */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Property Type
          </label>
          <div className="flex space-x-4">
            {['house', 'apartment', 'condo', 'townhouse'].map((type) => (
              <label key={type} className="flex items-center">
                <input
                  type="radio"
                  name="propertyType"
                  value={type}
                  checked={formData.propertyType === type}
                  onChange={handleChange}
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-gray-700 capitalize">{type}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600
                 text-white font-semibold py-4 px-6 rounded-lg
                 hover:from-blue-700 hover:to-indigo-700
                 transform hover:scale-105 transition-all duration-200
                 disabled:opacity-50 disabled:cursor-not-allowed
                 disabled:hover:scale-100 text-lg shadow-lg"
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Calculating...
          </span>
        ) : (
          'Predict Property Price'
        )}
      </button>
    </form>
  );
}

export default PropertyForm;