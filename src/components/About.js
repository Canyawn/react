import React from 'react';

function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Image/Illustration */}
          <div className="relative">
            <div className="bg-primary-100 rounded-3xl p-8">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl shadow-sm">
                  <div className="w-12 h-12 bg-primary-500 rounded-full mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm mt-8">
                  <div className="w-12 h-12 bg-teal-500 rounded-full mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm">
                  <div className="w-12 h-12 bg-primary-400 rounded-full mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm mt-8">
                  <div className="w-12 h-12 bg-primary-600 rounded-full mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-200 rounded-full opacity-20"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary-300 rounded-full opacity-20"></div>
          </div>

          {/* Right side - Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">About Us</h2>
            <p className="text-xl text-gray-600 mb-4">Learn more about our company and mission</p>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold text-primary-500 mb-3">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our mission is to make the process of finding a home simple, reliable, and meaningful. 
                  We aim to help individuals and families discover places where memories are made and lives are built.
                </p>
              </div>

              <p className="text-gray-600 leading-relaxed">
                This project is designed to understand the unique needs and preferences of users, 
                providing them with personalized recommendations and guidance throughout their property search journey.
              </p>

              <p className="text-gray-600 leading-relaxed">
                By combining thoughtful design and practical features, our goal is to create a platform 
                that makes home discovery easier, more efficient, and emotionally fulfilling.
              </p>

              <button className="bg-primary-500 text-white px-8 py-3 rounded-lg hover:bg-primary-600 transition font-semibold mt-4">
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;