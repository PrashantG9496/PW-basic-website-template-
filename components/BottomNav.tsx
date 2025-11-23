import React from 'react';
import { Tab } from '../types';

interface BottomNavProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: Tab.HOME, icon: 'fa-house', label: 'Home' },
    { id: Tab.BATCHES, icon: 'fa-layer-group', label: 'Batches' },
    { id: Tab.DOUBTS, icon: 'fa-robot', label: 'Doubts' },
    { id: Tab.PROFILE, icon: 'fa-user', label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 w-full bg-white dark:bg-dark-card border-t border-gray-200 dark:border-gray-800 pb-safe pt-2 px-2 z-40 md:hidden">
      <div className="flex justify-around items-center h-14">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-all duration-200 ${
                isActive 
                  ? 'text-primary-600 dark:text-primary-400 transform -translate-y-1' 
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              <i className={`fa-solid ${item.icon} ${isActive ? 'text-xl' : 'text-lg'}`}></i>
              <span className="text-[10px] font-medium">{item.label}</span>
              {isActive && (
                <span className="absolute -bottom-1 w-1 h-1 rounded-full bg-primary-600 dark:bg-primary-400"></span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;
