import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import CourseCard from './components/CourseCard';
import Stats from './components/Stats';
import AISearch from './components/AISearch';
import { Tab, Course } from './types';
import { BANNERS, COURSES, USER_STATS } from './constants';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.HOME);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Initialize theme
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }
  }, []);

  // Apply theme class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Simple Home Component
  const Home = () => (
    <div className="pb-24 animate-in slide-in-from-bottom-4 duration-500">
      {/* Hero Slider */}
      <div className="relative overflow-x-auto whitespace-nowrap p-4 gap-4 flex custom-scrollbar snap-x snap-mandatory">
        {BANNERS.map(banner => (
          <div 
            key={banner.id} 
            className={`inline-block min-w-[85vw] md:min-w-[600px] h-48 md:h-64 rounded-2xl p-6 md:p-10 ${banner.color} text-white relative shadow-lg snap-center transform transition-transform hover:scale-[1.02]`}
          >
            <div className="h-full flex flex-col justify-center items-start whitespace-normal">
               <span className="bg-white/20 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold mb-2">NEW</span>
               <h2 className="text-2xl md:text-4xl font-bold mb-2">{banner.title}</h2>
               <p className="text-white/90 mb-4 text-sm md:text-lg">{banner.subtitle}</p>
               <button className="bg-white text-gray-900 px-6 py-2 rounded-lg font-bold text-sm hover:bg-gray-50 transition-colors shadow-md">
                 {banner.cta}
               </button>
            </div>
            <div className="absolute right-0 bottom-0 h-full w-1/3 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          </div>
        ))}
      </div>

      {/* Categories */}
      <div className="px-4 mb-6">
        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">Categories</h3>
        <div className="grid grid-cols-4 gap-4">
          {[
             { name: 'Physics', icon: 'fa-atom', color: 'bg-blue-100 text-blue-600' },
             { name: 'Chemistry', icon: 'fa-flask', color: 'bg-green-100 text-green-600' },
             { name: 'Maths', icon: 'fa-calculator', color: 'bg-purple-100 text-purple-600' },
             { name: 'Biology', icon: 'fa-dna', color: 'bg-pink-100 text-pink-600' }
          ].map((cat, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2 group cursor-pointer">
              <div className={`w-16 h-16 rounded-2xl ${cat.color} flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform`}>
                <i className={`fa-solid ${cat.icon}`}></i>
              </div>
              <span className="text-xs font-medium text-gray-600 dark:text-gray-300">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Courses */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg text-gray-900 dark:text-white">Recommended Batches</h3>
          <button className="text-primary-600 text-sm font-medium">See All</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {COURSES.slice(0, 2).map(course => (
             <CourseCard key={course.id} course={course} />
           ))}
        </div>
      </div>
    </div>
  );

  // Batches Component
  const Batches = () => (
    <div className="p-4 pb-24 animate-in slide-in-from-bottom-4 duration-500">
       <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">All Batches</h2>
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COURSES.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
       </div>
    </div>
  );

  // Profile Component
  const Profile = () => (
    <div className="p-4 pb-24 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-8">
         <div className="w-20 h-20 rounded-full bg-gray-200 overflow-hidden ring-4 ring-white dark:ring-dark-card shadow-lg">
           <img src="https://picsum.photos/id/64/200/200" alt="Profile" className="w-full h-full object-cover" />
         </div>
         <div>
           <h2 className="text-xl font-bold text-gray-900 dark:text-white">Student Name</h2>
           <p className="text-gray-500 text-sm">Class 12 • JEE Aspirant</p>
         </div>
      </div>
      
      <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">Performance Analytics</h3>
      <Stats stats={USER_STATS} />

      <div className="mt-8 space-y-2">
        <div className="bg-white dark:bg-dark-card p-4 rounded-xl flex items-center justify-between border border-gray-100 dark:border-gray-800 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50">
           <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
               <i className="fa-solid fa-gear text-gray-500"></i>
             </div>
             <span className="font-medium dark:text-white">Settings</span>
           </div>
           <i className="fa-solid fa-chevron-right text-gray-400 text-sm"></i>
        </div>
        <div className="bg-white dark:bg-dark-card p-4 rounded-xl flex items-center justify-between border border-gray-100 dark:border-gray-800 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50">
           <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
               <i className="fa-solid fa-circle-info text-gray-500"></i>
             </div>
             <span className="font-medium dark:text-white">About App</span>
           </div>
           <i className="fa-solid fa-chevron-right text-gray-400 text-sm"></i>
        </div>
      </div>
    </div>
  );

  // Render View Switcher
  const renderView = () => {
    switch (activeTab) {
      case Tab.HOME: return <Home />;
      case Tab.BATCHES: return <Batches />;
      case Tab.DOUBTS: 
         // If Doubts tab is clicked, we can just open the AI modal or show a specific page.
         // Let's show a placeholder page that triggers the AI.
         return (
           <div className="flex flex-col items-center justify-center h-[80vh] p-6 text-center animate-in zoom-in duration-300">
             <div className="w-32 h-32 bg-primary-50 dark:bg-primary-900/20 rounded-full flex items-center justify-center mb-6 animate-bounce">
               <i className="fa-solid fa-robot text-5xl text-primary-600"></i>
             </div>
             <h2 className="text-2xl font-bold mb-2 dark:text-white">AI Doubt Engine</h2>
             <p className="text-gray-500 mb-6 max-w-xs">Stuck on a problem? Our AI tutor is here to help 24/7.</p>
             <button 
               onClick={() => setIsSearchOpen(true)}
               className="bg-primary-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-primary-500/30 hover:bg-primary-700 transition-all active:scale-95"
             >
               Ask a Doubt
             </button>
           </div>
         );
      case Tab.PROFILE: return <Profile />;
      default: return <Home />;
    }
  };

  return (
    <Router>
       <div className="min-h-screen bg-gray-50 dark:bg-dark-bg font-sans">
          <Navbar 
            toggleTheme={toggleTheme} 
            isDarkMode={isDarkMode} 
            onOpenSearch={() => setIsSearchOpen(true)}
          />

          <main className="max-w-7xl mx-auto pt-4">
            {renderView()}
          </main>

          <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
          
          <AISearch isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
       </div>
    </Router>
  );
}

export default App;