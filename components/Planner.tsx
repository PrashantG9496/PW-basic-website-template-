
import React, { useState } from 'react';
import { Todo } from '../types';

interface PlannerProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onAdd: (text: string, subject: Todo['subject']) => void;
}

const Planner: React.FC<PlannerProps> = ({ todos, onToggle, onDelete, onAdd }) => {
  const [newTodo, setNewTodo] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<Todo['subject']>('Physics');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodo.trim()) {
      onAdd(newTodo, selectedSubject);
      setNewTodo('');
    }
  };

  const getSubjectColor = (subject: string) => {
    switch (subject) {
      case 'Physics': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300';
      case 'Chemistry': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
      case 'Maths': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300';
      case 'Biology': return 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  return (
    <div className="p-4 pb-24 animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Study Planner</h2>
        <p className="text-gray-500 text-sm">Track your daily goals and crush your exams!</p>
      </div>

      {/* Add Todo Form */}
      <form onSubmit={handleSubmit} className="mb-8 bg-white dark:bg-dark-card p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
        <div className="flex gap-2 mb-3 overflow-x-auto pb-2 scrollbar-hide">
          {['Physics', 'Chemistry', 'Maths', 'Biology', 'General'].map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setSelectedSubject(sub as Todo['subject'])}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                selectedSubject === sub
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
          />
          <button
            type="submit"
            disabled={!newTodo.trim()}
            className="bg-primary-600 text-white w-10 h-10 rounded-lg flex items-center justify-center hover:bg-primary-700 disabled:opacity-50 transition-colors"
          >
            <i className="fa-solid fa-plus"></i>
          </button>
        </div>
      </form>

      {/* Todo List */}
      <div className="space-y-3">
        {todos.length === 0 && (
          <div className="text-center py-10 text-gray-400">
            <i className="fa-solid fa-clipboard-check text-4xl mb-3 opacity-30"></i>
            <p>No tasks yet. Plan your victory!</p>
          </div>
        )}
        
        {todos.map((todo) => (
          <div
            key={todo.id}
            className={`group flex items-center gap-3 p-3 rounded-xl border transition-all duration-300 ${
              todo.completed
                ? 'bg-gray-50 dark:bg-dark-bg/50 border-gray-100 dark:border-gray-800 opacity-75'
                : 'bg-white dark:bg-dark-card border-gray-100 dark:border-gray-800 shadow-sm'
            }`}
          >
            <button
              onClick={() => onToggle(todo.id)}
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                todo.completed
                  ? 'bg-green-500 border-green-500 text-white'
                  : 'border-gray-300 dark:border-gray-600 hover:border-primary-500'
              }`}
            >
              {todo.completed && <i className="fa-solid fa-check text-xs"></i>}
            </button>
            
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium truncate transition-all ${
                todo.completed ? 'text-gray-400 line-through' : 'text-gray-900 dark:text-white'
              }`}>
                {todo.text}
              </p>
              <span className={`text-[10px] px-2 py-0.5 rounded-full ${getSubjectColor(todo.subject)}`}>
                {todo.subject}
              </span>
            </div>

            <button
              onClick={() => onDelete(todo.id)}
              className="text-gray-400 hover:text-red-500 p-2 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <i className="fa-solid fa-trash-can"></i>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Planner;
