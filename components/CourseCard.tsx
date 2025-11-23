
import React from 'react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  isEnrolled?: boolean;
  onEnroll?: (courseId: string) => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, isEnrolled, onEnroll }) => {
  return (
    <div className="bg-white dark:bg-dark-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 dark:border-gray-800 group h-full flex flex-col">
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={course.image} 
          alt={course.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" 
        />
        <div className="absolute top-2 right-2 bg-white/90 dark:bg-black/80 backdrop-blur px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1">
          <i className="fa-solid fa-star text-yellow-400"></i>
          {course.rating}
        </div>
        <div className="absolute bottom-2 left-2 flex gap-1">
           {course.tags.map(tag => (
             <span key={tag} className="bg-primary-600 text-white text-[10px] px-2 py-1 rounded shadow-sm">
               {tag}
             </span>
           ))}
        </div>
      </div>
      
      <div className="p-4 flex-1 flex flex-col">
        <div className="text-xs text-gray-500 dark:text-gray-400 font-medium mb-1 uppercase tracking-wide">
          {course.subject}
        </div>
        <h3 className="font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {course.title}
        </h3>
        <div className="flex items-center gap-2 mb-3 text-sm text-gray-600 dark:text-gray-300">
          <div className="w-5 h-5 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
            <i className="fa-solid fa-chalkboard-user text-xs"></i>
          </div>
          {course.teacher}
        </div>
        
        <div className="mt-auto flex items-end justify-between border-t border-gray-100 dark:border-gray-700 pt-3">
          <div className="flex flex-col">
             <span className="text-xs text-gray-400 line-through">₹{course.originalPrice}</span>
             <span className="text-lg font-bold text-primary-600 dark:text-primary-400">₹{course.price}</span>
          </div>
          <button 
            onClick={() => !isEnrolled && onEnroll?.(course.id)}
            disabled={isEnrolled}
            className={`text-sm font-medium px-4 py-2 rounded-lg transition-colors ${
              isEnrolled 
              ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 cursor-default'
              : 'bg-gray-900 dark:bg-white text-white dark:text-black hover:bg-primary-600 dark:hover:bg-primary-200 hover:text-white dark:hover:text-primary-900'
            }`}
          >
            {isEnrolled ? 'Enrolled' : 'Enroll Now'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
