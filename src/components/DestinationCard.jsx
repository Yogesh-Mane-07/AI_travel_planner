// src/components/DestinationCard.jsx
import React from 'react';

const DestinationCard = ({ destination }) => {
  return (
    <div className="relative bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden group">
      <img
        src={destination.image}
        alt={destination.name}
        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">{destination.name}</h3>
        <p className="text-gray-600 dark:text-gray-400 mt-1">{destination.description}</p>
      </div>
    </div>
  );
};

export default DestinationCard;