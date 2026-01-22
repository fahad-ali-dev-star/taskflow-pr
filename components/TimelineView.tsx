
import React from 'react';
import { Task } from '../types';

interface TimelineViewProps {
  tasks: Task[];
}

export const TimelineView: React.FC<TimelineViewProps> = ({ tasks }) => {
  const sortedTasks = [...tasks].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

  return (
    <div className="p-4 lg:p-8">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom duration-500">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Project Roadmap</h2>
            <p className="text-sm text-slate-500">Chronological view of all task deadlines.</p>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-xl border border-slate-100">
            <div className="w-3 h-3 rounded-full bg-indigo-600"></div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Schedule</span>
          </div>
        </div>
        
        <div className="relative p-6">
          {/* Vertical Line */}
          <div className="absolute left-[31px] sm:left-[39px] top-6 bottom-6 w-0.5 bg-slate-100"></div>
          
          <div className="space-y-6 lg:space-y-8">
            {sortedTasks.map((task) => (
              <div key={task.id} className="relative flex gap-4 sm:gap-6 items-start group">
                {/* Bullet */}
                <div className="z-10 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white border-4 border-indigo-600 mt-1.5 shadow-sm group-hover:scale-125 transition-transform duration-300 ring-4 ring-indigo-50 sm:ml-[-2px]"></div>
                
                <div className="flex-1 flex flex-col sm:flex-row gap-3 sm:gap-4 sm:items-center bg-slate-50/50 p-4 rounded-2xl border border-transparent group-hover:border-indigo-100 group-hover:bg-white transition-all duration-300 shadow-sm group-hover:shadow-md">
                  <div className="w-full sm:w-28 shrink-0">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5 sm:mb-0">Due Date</p>
                    <p className="text-sm font-black text-slate-700">{new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors leading-tight mb-1">{task.title}</h4>
                    <p className="text-xs text-slate-500 line-clamp-1">{task.description}</p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                    <div className="flex items-center gap-2">
                       <img src={task.assignee.avatar} className="w-8 h-8 rounded-full border-2 border-white shadow-sm object-cover" />
                       <span className="sm:hidden text-xs font-medium text-slate-600">{task.assignee.name}</span>
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                      task.status === 'Done' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                      task.status === 'In Progress' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : 
                      'bg-slate-50 text-slate-500 border-slate-200'
                    }`}>
                      {task.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {sortedTasks.length === 0 && (
              <div className="text-center py-20 text-slate-400">
                <p className="text-sm font-medium italic">No milestones set for this project.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
