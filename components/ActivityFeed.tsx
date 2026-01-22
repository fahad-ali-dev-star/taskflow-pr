
import React from 'react';
import { Activity } from '../types';

interface ActivityFeedProps {
  activities: Activity[];
}

export const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities }) => {
  return (
    <div className="mt-8">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Project Activity</h3>
      <div className="space-y-4">
        {activities.map(activity => (
          <div key={activity.id} className="flex gap-3">
            <div className="w-1 h-auto bg-indigo-200 rounded-full shrink-0"></div>
            <div>
              <p className="text-xs text-slate-600 leading-snug">
                <span className="font-bold text-slate-800">{activity.userName}</span> {activity.action} <span className="text-indigo-600 font-medium">"{activity.taskTitle}"</span>
              </p>
              <p className="text-[10px] text-slate-400 mt-0.5">{activity.timestamp}</p>
            </div>
          </div>
        ))}
        {activities.length === 0 && (
          <p className="text-xs text-slate-400 italic">No recent activity.</p>
        )}
      </div>
    </div>
  );
};
