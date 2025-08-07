// src/pages/HomePage.jsx
import React from 'react';
import DestinationCard from '../components/DestinationCard';

const HomePage = () => {
  const trendingDestinations = [
    { name: 'Mumbai, Maharashtra', description: 'The bustling financial capital of India, known for its vibrant street life and iconic landmarks.', image: 'https://images.unsplash.com/photo-1596767576579-33b8a1c8f1e9?q=80&w=2670&auto=format&fit=crop' },
    { name: 'Goa, India', description: 'A tropical paradise with stunning beaches, a rich history, and lively nightlife.', image: 'https://images.unsplash.com/photo-1555981666-4191d8e12d46?q=80&w=2670&auto=format&fit=crop' },
    { name: 'Lonavala & Khandala, Maharashtra', description: 'Popular hill stations known for their scenic beauty, lush greenery, and misty waterfalls.', image: 'https://images.unsplash.com/photo-1607567839366-4d0c1143c7b2?q=80&w=2670&auto=format&fit=crop' },
    { name: 'Mahabaleshwar, Maharashtra', description: 'Known as the "Queen of Sahyadri," famous for its strawberry farms, valleys, and breathtaking viewpoints.', image: 'https://images.unsplash.com/photo-1621217311105-0553754e015d?q=80&w=2670&auto=format&fit=crop' },
  ];

  const lessCrowdedDestinations = [
    { name: 'Lonar Lake, Maharashtra', description: 'A unique meteorite impact crater lake, a scientific and geological wonder.', image: 'https://images.unsplash.com/photo-1593356611494-b2c342f0c78a?q=80&w=2670&auto=format&fit=crop' },
    { name: 'Hampi, Karnataka', description: 'A UNESCO World Heritage Site with ancient temples and ruins, offering a glimpse into India\'s rich history.', image: 'https://images.unsplash.com/photo-1621932314644-8664188b0a99?q=80&w=2670&auto=format&fit=crop' },
    { name: 'Amboli, Maharashtra', description: 'A serene hill station with lush forests and beautiful waterfalls, especially vibrant during the monsoon.', image: 'https://images.unsplash.com/photo-1627943588267-0c7f07e5c54e?q=80&w=2574&auto=format&fit=crop' },
    { name: 'Munnar, Kerala', description: 'Known for its rolling hills, vast tea plantations, and scenic natural beauty.', image: 'https://images.unsplash.com/photo-1589136113947-8a167098e986?q=80&w=2670&auto=format&fit=crop' },
  ];

  return (
    <div className="container mx-auto p-8">
      {/* Explore Trending Places Section */}
      <section className="mb-12">
        <h2 className="text-3xl font-semibold mb-6 text-center text-gray-900 dark:text-gray-100">
          Explore Trending Destinations in India
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingDestinations.map((dest, index) => (
            <DestinationCard key={index} destination={dest} />
          ))}
        </div>
      </section>

      {/* Explore Less Crowded Places Section */}
      <section className="mb-12">
        <h2 className="text-3xl font-semibold mb-6 text-center text-gray-900 dark:text-gray-100">
          Hidden Gems & Less Crowded Spots
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {lessCrowdedDestinations.map((dest, index) => (
            <DestinationCard key={index} destination={dest} />
          ))}
        </div>
      </section>
{/* 
      <section className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg text-center">
        <h2 className="text-3xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
          Plan Your Next Adventure
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
          Tell us where you're starting and where you want to go. Our AI will generate a complete travel plan for you.
        </p>
        <form className="flex flex-col md:flex-row gap-4 justify-center">
          <input
            type="text"
            placeholder="Starting Location (e.g., Pune)"
            className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200"
          />
          <input
            type="text"
            placeholder="Ending Destination (e.g., Mahabaleshwar)"
            className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Get My Plan
          </button>
        </form>
      </section> */}
    </div>
  );
};

export default HomePage;