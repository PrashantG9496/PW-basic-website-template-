import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { UserStats } from '../types';

const data = [
  { name: 'Mon', hours: 4 },
  { name: 'Tue', hours: 3 },
  { name: 'Wed', hours: 6 },
  { name: 'Thu', hours: 5 },
  { name: 'Fri', hours: 4 },
  { name: 'Sat', hours: 8 },
  { name: 'Sun', hours: 2 },
];

interface StatsProps {
  stats: UserStats;
}

const Stats: React.FC<StatsProps> = ({ stats }) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800">
          <div className="text-blue-600 dark:text-blue-400 text-2xl font-bold mb-1">{stats.hoursStudied}h</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Total Hours</div>
        </div>
        <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-xl border border-purple-100 dark:border-purple-800">
          <div className="text-purple-600 dark:text-purple-400 text-2xl font-bold mb-1">{stats.doubtsAsked}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Doubts Solved</div>
        </div>
        <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-xl border border-orange-100 dark:border-orange-800">
          <div className="text-orange-600 dark:text-orange-400 text-2xl font-bold mb-1">{stats.streak} <span className="text-lg">🔥</span></div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Day Streak</div>
        </div>
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl border border-green-100 dark:border-green-800">
          <div className="text-green-600 dark:text-green-400 text-2xl font-bold mb-1">{stats.testsTaken}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Tests Taken</div>
        </div>
      </div>

      <div className="bg-white dark:bg-dark-card p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
        <h3 className="font-bold text-gray-800 dark:text-white mb-4">Weekly Activity</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 12, fill: '#9ca3af' }} 
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                cursor={{ fill: 'transparent' }}
              />
              <Bar 
                dataKey="hours" 
                fill="#e11d48" 
                radius={[4, 4, 0, 0]} 
                barSize={20}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Stats;
