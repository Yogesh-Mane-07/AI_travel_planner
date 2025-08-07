// src/pages/PlanPage.jsx
import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';

const PlanPage = () => {
  // State for the travel planner form
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [days, setDays] = useState('3');
  const [foodPreference, setFoodPreference] = useState('veg');
  const [category, setCategory] = useState('budget');
  const [travelMode, setTravelMode] = useState('car');
  const [date, setDate] = useState('');
  
  // New state for intermediate places
  const [availableIntermediates, setAvailableIntermediates] = useState([]);
  const [inBetweenPlaces, setInBetweenPlaces] = useState([]);
  const [fetchingIntermediates, setFetchingIntermediates] = useState(false);
  
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // State for the chatbot
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hello! I am your AI Travel Assistant for India. How can I help you today?' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  // useEffect to fetch intermediate places dynamically
  useEffect(() => {
    if (source.length > 2 && destination.length > 2) {
      const fetchIntermediates = async () => {
        setFetchingIntermediates(true);
        try {
          const response = await fetch('http://localhost:3001/get-intermediates', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ source, destination }),
          });
          if (response.ok) {
            const data = await response.json();
            setAvailableIntermediates(data.places);
            setInBetweenPlaces([]); // Clear selections when new places are fetched
          } else {
            setAvailableIntermediates([]);
          }
        } catch (error) {
          console.error("Failed to fetch intermediate places:", error);
          setAvailableIntermediates([]);
        } finally {
          setFetchingIntermediates(false);
        }
      };
      fetchIntermediates();
    } else {
      setAvailableIntermediates([]);
      setInBetweenPlaces([]);
    }
  }, [source, destination]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setPlan(null);
    setError(null);

    if (!source || !destination) {
      setError("Please provide both a source and a destination.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:3001/generate-plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          source, 
          destination, 
          days, 
          foodPreference, 
          category, 
          travelMode,
          date,
          inBetweenPlaces
        }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok. Failed to fetch AI plan.');
      }

      const data = await response.json();
      setPlan(data.plan);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Something went wrong. Please check your backend server and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleChatSubmit = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMessage = chatInput.trim();
    setMessages(prevMessages => [...prevMessages, { sender: 'user', text: userMessage }]);
    setChatInput('');
    setChatLoading(true);

    try {
      const response = await fetch('http://localhost:3001/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userMessage }),
      });

      if (!response.ok) {
        throw new Error('Failed to get a response from the chatbot.');
      }

      const data = await response.json();
      setMessages(prevMessages => [...prevMessages, { sender: 'ai', text: data.message }]);
    } catch (err) {
      console.error("Chat fetch error:", err);
      setMessages(prevMessages => [...prevMessages, { sender: 'ai', text: 'Sorry, I am unable to connect to the server right now. Please try again later.' }]);
    } finally {
      setChatLoading(false);
    }
  };

  const handleCheckboxChange = (place) => {
    setInBetweenPlaces(prevPlaces => 
      prevPlaces.includes(place) 
        ? prevPlaces.filter(p => p !== place) 
        : [...prevPlaces, place]
    );
  };
  
  return (
    <div className="container mx-auto p-8 flex flex-col items-center">
      <h2 className="text-4xl font-bold mb-8 text-gray-900 dark:text-gray-100">AI Travel Planner</h2>

      {/* Input and Button Section */}
      <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-2xl text-center mb-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 items-center">
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <div className="flex-1 text-left">
              <label htmlFor="source" className="block text-gray-700 dark:text-gray-200 mb-1">Source:</label>
              <input type="text" id="source" value={source} onChange={(e) => setSource(e.target.value)} placeholder="e.g., Pune, Maharashtra" className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200 w-full"/>
            </div>
            <div className="flex-1 text-left">
              <label htmlFor="destination" className="block text-gray-700 dark:text-gray-200 mb-1">Destination:</label>
              <input type="text" id="destination" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="e.g., Mahabaleshwar" className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200 w-full"/>
            </div>
          </div>
          
          <div className="w-full text-left">
            <label className="block text-gray-700 dark:text-gray-200 mb-2">
              Select Places to visit in between (Optional):
            </label>
            <div className={`p-4 border border-gray-300 dark:border-gray-600 rounded-lg max-h-40 overflow-y-auto ${!source || !destination ? 'bg-gray-100 dark:bg-gray-900' : 'bg-white dark:bg-gray-700'}`}>
              {fetchingIntermediates && <p>Loading places...</p>}
              {!fetchingIntermediates && availableIntermediates.length === 0 && (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Enter a source and destination to see a list of places you can visit along the way.
                </p>
              )}
              {!fetchingIntermediates && availableIntermediates.length > 0 && availableIntermediates.map((place, index) => (
                <label key={index} className="flex items-center space-x-2 cursor-pointer mb-2">
                  <input
                    type="checkbox"
                    checked={inBetweenPlaces.includes(place)}
                    onChange={() => handleCheckboxChange(place)}
                    className="form-checkbox text-blue-600 dark:bg-gray-600"
                  />
                  <span>{place}</span>
                </label>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <div className="flex-1 text-left">
              <label htmlFor="days" className="block text-gray-700 dark:text-gray-200 mb-1">Trip Duration (in days):</label>
              <input type="number" id="days" value={days} onChange={(e) => setDays(e.target.value)} min="1" placeholder="e.g., 3" className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200 w-full"/>
            </div>
            <div className="flex-1 text-left">
              <label htmlFor="travelMode" className="block text-gray-700 dark:text-gray-200 mb-1">Traveling by:</label>
              <select id="travelMode" value={travelMode} onChange={(e) => setTravelMode(e.target.value)} className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200 w-full">
                <option value="car">Car</option>
                <option value="train">Train</option>
                <option value="bus">Bus</option>
                <option value="bike">Bike</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <div className="flex-1 text-left">
              <label htmlFor="foodPreference" className="block text-gray-700 dark:text-gray-200 mb-1">Food Preference:</label>
              <select id="foodPreference" value={foodPreference} onChange={(e) => setFoodPreference(e.target.value)} className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200 w-full">
                <option value="veg">Vegetarian</option>
                <option value="non-veg">Non-Vegetarian</option>
                <option value="both">Both</option>
              </select>
            </div>
            <div className="flex-1 text-left">
              <label htmlFor="category" className="block text-gray-700 dark:text-gray-200 mb-1">Category:</label>
              <select id="category" value={category} onChange={(e) => setCategory(e.target.value)} className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200 w-full">
                <option value="budget">Budget (Solo)</option>
                <option value="mid-range">Mid-Range (Couple/Friends)</option>
                <option value="luxury">Luxury (Family)</option>
              </select>
            </div>
          </div>
          <div className="w-full text-left">
            <label htmlFor="date" className="block text-gray-700 dark:text-gray-200 mb-1">Date of Travel:</label>
            <input type="date" id="date" value={date} onChange={(e) => setDate(e.target.value)} className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200 w-full"/>
          </div>
          
          <button
            type="submit"
            className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors w-full sm:w-auto mt-4"
            disabled={loading}
          >
            {loading ? 'Generating...' : 'Generate'}
          </button>
        </form>
      </div>

      {/* NEW: Container for side-by-side cards */}
      <div className="flex flex-col lg:flex-row gap-8 w-full max-w-6xl">
        {/* AI Response Section (Card 1) */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg w-full lg:w-1/2 text-left">
          <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">AI Response:</h3>
          <div className="prose dark:prose-invert min-h-96 text-gray-700 dark:text-gray-300">
            {loading && <p>Generating your personalized travel plan. Please wait...</p>}
            {error && <p className="text-red-500">{error}</p>}
            {plan && <ReactMarkdown rehypePlugins={[rehypeRaw]}>{plan}</ReactMarkdown>}
            {!loading && !error && !plan && <p>Your AI-generated travel plan will appear here. It will include information about cost, distance, time, hotel availability, safety, and more.</p>}
          </div>
        </div>

        {/* AI Chatbot Section (Card 2) */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg w-full lg:w-1/2 text-left">
          <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">AI Travel Chat</h3>
          <div className="flex flex-col h-96 overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-lg p-4 mb-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} mb-2`}>
                <div className={`p-3 rounded-lg max-w-xs md:max-w-md ${msg.sender === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={handleChatSubmit} className="flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="flex-1 p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200"
              placeholder="Ask me a question about your trip..."
              disabled={chatLoading}
            />
            <button
              type="submit"
              className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors"
              disabled={chatLoading}
            >
              {chatLoading ? 'Sending...' : 'Send'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PlanPage;