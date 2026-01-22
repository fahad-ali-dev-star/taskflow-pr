
import React from 'react';
import { Task, Priority } from '../types';

interface TaskCardProps {
  task: Task;
  onMove?: (taskId: string, direction: 'prev' | 'next') => void;
  onDelete?: (taskId: string) => void;
}

const getPriorityColor = (p: Priority) => {
  switch (p) {
    case 'High': return 'bg-red-50 text-red-600 border-red-100';
    case 'Medium': return 'bg-amber-50 text-amber-600 border-amber-100';
    case 'Low': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
  }
};

export const TaskCard: React.FC<TaskCardProps> = ({ task, onMove, onDelete }) => {
  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-indigo-200 transition-all duration-300 group cursor-default active:scale-[0.98]">
      <div className="flex justify-between items-start mb-2.5">
        <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full border ${getPriorityColor(task.priority)}`}>
          {task.priority}
        </span>
        <button 
          onClick={(e) => { e.stopPropagation(); onDelete?.(task.id); }}
          className="text-slate-300 hover:text-red-500 opacity-0 lg:group-hover:opacity-100 transition-all p-1 hover:bg-red-50 rounded-lg shrink-0"
          title="Delete task"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
        </button>
      </div>
      
      <h4 className="font-bold text-slate-800 mb-1 leading-tight group-hover:text-indigo-600 transition-colors">{task.title}</h4>
      <p className="text-[13px] text-slate-500 line-clamp-2 mb-3 leading-relaxed">{task.description}</p>
      
      <div className="flex flex-wrap gap-1.5 mb-4">
        {task.tags.map(tag => (
          <span key={tag} className="text-[10px] font-bold bg-slate-50 text-slate-400 px-2 py-0.5 rounded-lg border border-slate-100 lowercase">
            #{tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-slate-50 pt-3 mt-1">
        <div className="flex items-center gap-2 group/user">
          <img src={task.assignee.avatar} alt={task.assignee.name} className="w-7 h-7 rounded-full border-2 border-white shadow-sm ring-1 ring-slate-100 object-cover" />
          <span className="text-xs text-slate-600 font-bold group-hover/user:text-indigo-600 transition-colors">{task.assignee.name.split(' ')[0]}</span>
        </div>
        
        <div className="flex gap-1">
          {onMove && (
            <>
              <button 
                onClick={(e) => { e.stopPropagation(); onMove(task.id, 'prev'); }}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-indigo-600 active:scale-90 transition-all"
                title="Move left"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onMove(task.id, 'next'); }}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-indigo-600 active:scale-90 transition-all"
                title="Move right"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
