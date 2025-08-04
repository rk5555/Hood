// src/components/Home.js
import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-400 flex flex-col items-center justify-center text-white px-4">
      <h1 className="text-5xl font-extrabold mb-4 animate-bounce">
        Welcome to Your Social App 🚀
      </h1>
      <p className="text-xl mb-8 text-center max-w-xl">
        Connect with the world, create posts, and see what others are sharing in the feed!
      </p>
      
      <div className="flex space-x-4">
        <Link to="/create-post">
          <button className="bg-white text-pink-600 px-6 py-3 rounded-xl shadow-md hover:bg-pink-100 transition duration-300 font-semibold">
            ✍️ Create Post
          </button>
        </Link>
        <Link to="/feed">
          <button className="bg-white text-purple-600 px-6 py-3 rounded-xl shadow-md hover:bg-purple-100 transition duration-300 font-semibold">
            📜 View Feed
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;
