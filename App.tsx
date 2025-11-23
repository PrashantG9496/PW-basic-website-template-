
import React, { useState, useEffect } from 'react';
import { HashRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import CourseCard from './components/CourseCard';
import Stats from './components/Stats';
import AISearch from './components/AISearch';
import Planner from './components/Planner';
import { Tab, Todo } from './types';
import { BANNERS, COURSES, USER_STATS } from './constants';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.HOME);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [enrolledCourses, setEnrolledCourses] = useState<Set<string>>(new Set());
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  // Planner State
  const [todos, setTodos] = useState<Todo[]>([
    { id: '1', text: 'Complete Physics Chapter 1', completed: false, subject: 'Physics' },
    { id: '2', text: 'Revise Organic Chemistry Notes', completed: true, subject: 'Chemistry' }
  ]);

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

  const handleEnroll = (courseId: string) => {
    setEnrolledCourses(prev => new Set(prev).add(courseId));
    setToastMessage("Successfully enrolled in the batch! 🎓");
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Planner Handlers
  const handleToggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };
  
  const handleDeleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const handleAddTodo = (text: string, subject: Todo['subject']) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      subject
    };
    setTodos([...todos, newTodo]);
    setToastMessage("Goal added to your planner! 🎯");
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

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

      {/* Quick Actions (Replacing Categories with something more functional) */}
      <div className="px-4 mb-6">
        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">Quick Access</h3>
        <div className="grid grid-cols-4 gap-4">
          <div onClick={() => setActiveTab(Tab.BATCHES)} className="flex flex-col items-center gap-2 group cursor-pointer">
             <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform">
               <i className="fa-solid fa-layer-group"></i>
             </div>
             <span className="text-xs font-medium text-gray-600 dark:text-gray-300">Batches</span>
          </div>
          <div onClick={() => setIsSearchOpen(true)} className="flex flex-col items-center gap-2 group cursor-pointer">
             <div className="w-16 h-16 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform">
               <i className="fa-solid fa-robot"></i>
             </div>
             <span className="text-xs font-medium text-gray-600 dark:text-gray-300">AI Doubt</span>
          </div>
          <div onClick={() => setActiveTab(Tab.HOME)} className="flex flex-col items-center gap-2 group cursor-pointer">
             <div className="w-16 h-16 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform">
               <i className="fa-solid fa-clipboard-list"></i>
             </div>
             <span className="text-xs font-medium text-gray-600 dark:text-gray-300">Planner</span>
          </div>
          <div className="flex flex-col items-center gap-2 group cursor-pointer">
             <div className="w-16 h-16 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform">
               <i className="fa-solid fa-download"></i>
             </div>
             <span className="text-xs font-medium text-gray-600 dark:text-gray-300">Library</span>
          </div>
        </div>
      </div>

      {/* Planner Preview Widget */}
      <div className="px-4 mb-6">
         <div className="bg-gradient-to-br from-gray-900 to-gray-800 dark:from-gray-800 dark:to-black rounded-2xl p-5 text-white shadow-lg">
           <div className="flex justify-between items-center mb-4">
             <h3 className="font-bold flex items-center gap-2">
               <i className="fa-solid fa-calendar-day text-primary-400"></i>
               Daily Goals
             </h3>
             <span className="text-xs bg-white/10 px-2 py-1 rounded">{todos.filter(t => t.completed).length}/{todos.length} Done</span>
           </div>
           {todos.slice(0, 3).map(todo => (
             <div key={todo.id} className="flex items-center gap-3 mb-2 last:mb-0">
               <div className={`w-2 h-2 rounded-full ${todo.completed ? 'bg-green-400' : 'bg-primary-500'}`}></div>
               <span className={`text-sm truncate ${todo.completed ? 'line-through text-gray-400' : 'text-gray-200'}`}>{todo.text}</span>
             </div>
           ))}
           <button 
             onClick={() => { /* Switch to full planner view logic could go here, for now just stays on home */ }}
             className="w-full mt-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors"
           >
             Manage Schedule
           </button>
         </div>
      </div>

      {/* Popular Courses */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg text-gray-900 dark:text-white">Trending Batches</h3>
          <button onClick={() => setActiveTab(Tab.BATCHES)} className="text-primary-600 text-sm font-medium">See All</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {COURSES.slice(0, 2).map(course => (
             <CourseCard 
               key={course.id} 
               course={course} 
               isEnrolled={enrolledCourses.has(course.id)}
               onEnroll={handleEnroll}
             />
           ))}
        </div>
      </div>
      
      {/* Planner Component integrated into Home for simplicity or separate tab */}
      <div className="mt-8 border-t border-gray-200 dark:border-gray-800 pt-6">
         <Planner todos={todos} onToggle={handleToggleTodo} onDelete={handleDeleteTodo} onAdd={handleAddTodo} />
      </div>
    </div>
  );

  // Batches Component
  const Batches = () => (
    <div className="p-4 pb-24 animate-in slide-in-from-bottom-4 duration-500">
       <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">All Batches</h2>
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COURSES.map(course => (
            <CourseCard 
              key={course.id} 
              course={course}
              isEnrolled={enrolledCourses.has(course.id)}
              onEnroll={handleEnroll}
            />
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
               <i className="fa-solid fa-graduation-cap text-gray-500"></i>
             </div>
             <span className="font-medium dark:text-white">My Batches ({enrolledCourses.size})</span>
           </div>
           <i className="fa-solid fa-chevron-right text-gray-400 text-sm"></i>
        </div>
        <div className="bg-white dark:bg-dark-card p-4 rounded-xl flex items-center justify-between border border-gray-100 dark:border-gray-800 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50">
           <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
               <i className="fa-solid fa-gear text-gray-500"></i>
             </div>
             <span className="font-medium dark:text-white">Settings</span>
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
         // If Doubts tab is clicked, we show the specialized AI landing page
         return (
           <div className="flex flex-col items-center justify-center h-[70vh] p-6 text-center animate-in zoom-in duration-300">
             <div className="w-32 h-32 bg-primary-50 dark:bg-primary-900/20 rounded-full flex items-center justify-center mb-6 animate-bounce">
               <i className="fa-solid fa-robot text-5xl text-primary-600"></i>
             </div>
             <h2 className="text-2xl font-bold mb-2 dark:text-white">AI Doubt Engine</h2>
             <p className="text-gray-500 mb-6 max-w-xs">Stuck on a problem? Our AI tutor is here to help 24/7 with instant solutions.</p>
             <button 
               onClick={() => setIsSearchOpen(true)}
               className="bg-primary-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-primary-500/30 hover:bg-primary-700 transition-all active:scale-95 flex items-center gap-2"
             >
               <i className="fa-solid fa-comment-dots"></i>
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
       <div className="min-h-screen bg-gray-50 dark:bg-dark-bg font-sans transition-colors duration-300">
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

          {/* Toast Notification */}
          {showToast && (
            <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-3 rounded-full shadow-xl z-[70] animate-in slide-in-from-bottom-5 fade-in duration-300 flex items-center gap-3 font-medium">
               {toastMessage}
            </div>
          )}
       </div>
    </Router>
  );
}

export default App;
