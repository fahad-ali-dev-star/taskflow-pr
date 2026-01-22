
import React, { useState, useMemo } from 'react';
import { Task, Status, User, Activity } from './types';
import { INITIAL_TASKS, INITIAL_USERS } from './constants';
import { TaskCard } from './components/TaskCard';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { GeminiAssistant } from './components/GeminiAssistant';
import { TaskModal } from './components/TaskModal';
import { TimelineView } from './components/TimelineView';
import { ActivityFeed } from './components/ActivityFeed';

const STATUS_COLUMNS: Status[] = ['Todo', 'In Progress', 'Review', 'Done'];

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [view, setView] = useState<'board' | 'analytics' | 'timeline'>('board');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  const filteredTasks = useMemo(() => {
    return tasks.filter(t => 
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [tasks, searchQuery]);

  const addActivity = (action: string, userName: string, taskTitle: string) => {
    const newActivity: Activity = {
      id: Math.random().toString(36).substr(2, 9),
      userId: 'u1',
      userName,
      action,
      taskTitle,
      timestamp: 'Just now'
    };
    setActivities(prev => [newActivity, ...prev].slice(0, 10));
  };

  const moveTask = (taskId: string, direction: 'prev' | 'next') => {
    setTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const currentIndex = STATUS_COLUMNS.indexOf(task.status);
        const newIndex = direction === 'next' 
          ? Math.min(currentIndex + 1, STATUS_COLUMNS.length - 1)
          : Math.max(currentIndex - 1, 0);
        
        if (task.status !== STATUS_COLUMNS[newIndex]) {
          addActivity(`moved to ${STATUS_COLUMNS[newIndex]}`, 'You', task.title);
        }
        
        return { ...task, status: STATUS_COLUMNS[newIndex] };
      }
      return task;
    }));
  };

  const deleteTask = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      addActivity('deleted', 'You', task.title);
      setTasks(prev => prev.filter(t => t.id !== taskId));
    }
  };

  const handleCreateTask = (newTaskData: Partial<Task>) => {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      title: newTaskData.title || 'Untitled',
      description: newTaskData.description || '',
      status: newTaskData.status || 'Todo',
      priority: newTaskData.priority || 'Medium',
      assignee: newTaskData.assignee || INITIAL_USERS[0],
      dueDate: newTaskData.dueDate || new Date().toISOString().split('T')[0],
      tags: newTaskData.tags || ['New']
    };
    setTasks(prev => [newTask, ...prev]);
    addActivity('created', 'You', newTask.title);
  };

  const addAiTasks = (newTasks: any[]) => {
    const formatted: Task[] = newTasks.map((t, idx) => ({
      id: `ai-${Date.now()}-${idx}`,
      title: t.title,
      description: t.description,
      status: 'Todo',
      priority: t.priority || 'Medium',
      assignee: INITIAL_USERS[Math.floor(Math.random() * INITIAL_USERS.length)],
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      tags: t.tags || ['AI-Generated']
    }));
    setTasks(prev => [...formatted, ...prev]);
    addActivity('generated AI tasks for', 'Gemini AI', 'Project Brainstorm');
    if (window.innerWidth < 1024) setIsAssistantOpen(false);
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden relative selection:bg-indigo-100 selection:text-indigo-900">
      <TaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleCreateTask} 
      />

      {/* Mobile Sidebar Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden transition-opacity animate-in fade-in"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col shrink-0 transition-all duration-300 ease-in-out transform shadow-2xl lg:shadow-none
        lg:translate-x-0 lg:static lg:inset-auto
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 border-b border-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100 ring-4 ring-indigo-50">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h1 className="text-xl font-black text-slate-800 tracking-tight">TaskFlow</h1>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto custom-scrollbar">
          {[
            { id: 'board', label: 'Board', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /> },
            { id: 'timeline', label: 'Timeline', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /> },
            { id: 'analytics', label: 'Analytics', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /> }
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => { setView(item.id as any); setIsSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${view === item.id ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">{item.icon}</svg>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-900 text-white p-5 rounded-2xl overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:scale-110 transition-transform">
              <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13.536 14.95a1 1 0 011.414 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.414zM15 11h1a1 1 0 110 2h-1a1 1 0 110-2z" /></svg>
            </div>
            <h4 className="text-sm font-bold mb-1 relative z-10">Pro Insights</h4>
            <p className="text-[11px] text-slate-400 mb-3 leading-relaxed relative z-10">AI-powered workload distribution & risk assessment.</p>
            <button className="w-full bg-white text-slate-900 py-2 rounded-xl text-xs font-bold transition-all hover:bg-slate-100 relative z-10">Upgrade</button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-full relative">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shrink-0 shadow-sm z-30">
          <div className="flex items-center gap-2 lg:gap-4 flex-1">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-500 hover:bg-slate-50 rounded-lg active:scale-95 transition-transform"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <div className="relative w-full max-w-[140px] sm:max-w-xs lg:max-w-md">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center gap-2 lg:gap-4 ml-2">
            <div className="hidden sm:flex -space-x-2 mr-2">
              {INITIAL_USERS.slice(0, 3).map(user => (
                <img key={user.id} src={user.avatar} className="w-8 h-8 rounded-full border-2 border-white ring-1 ring-slate-100 object-cover" title={user.name} />
              ))}
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-indigo-600 text-white p-2 sm:px-4 sm:py-2 rounded-xl text-sm font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all flex items-center gap-2"
            >
              <svg className="w-5 h-5 lg:w-4 lg:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
              <span className="hidden sm:inline">New Task</span>
            </button>
            <button 
              onClick={() => setIsAssistantOpen(true)}
              className="lg:hidden p-2 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 active:scale-95 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-auto custom-scrollbar bg-slate-50/50">
          {view === 'board' && (
            <div className="p-4 lg:p-8 h-full">
              <div className="flex gap-4 lg:gap-6 h-full min-w-max pb-4">
                {STATUS_COLUMNS.map(status => (
                  <div key={status} className="w-72 lg:w-80 flex flex-col bg-slate-200/20 backdrop-blur-sm rounded-3xl border border-slate-200/60">
                    <div className="p-4 flex items-center justify-between sticky top-0 z-10 bg-transparent">
                      <div className="flex items-center gap-2.5">
                        <span className="font-bold text-slate-700 text-sm tracking-wide uppercase">{status}</span>
                        <span className="bg-white/80 text-slate-500 px-2 py-0.5 rounded-full text-[10px] font-black border border-slate-100 shadow-sm">
                          {filteredTasks.filter(t => t.status === status).length}
                        </span>
                      </div>
                      <button className="p-1.5 hover:bg-white/60 rounded-lg text-slate-400 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" /></svg>
                      </button>
                    </div>
                    
                    <div className="flex-1 p-2 lg:p-3 space-y-3 overflow-y-auto custom-scrollbar">
                      {filteredTasks.filter(t => t.status === status).map(task => (
                        <TaskCard 
                          key={task.id} 
                          task={task} 
                          onMove={moveTask} 
                          onDelete={deleteTask}
                        />
                      ))}
                      {filteredTasks.filter(t => t.status === status).length === 0 && (
                        <div className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-slate-200 rounded-3xl text-slate-400 p-6 text-center animate-in fade-in duration-500">
                          <svg className="w-12 h-12 mb-2 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                          <p className="text-xs font-semibold uppercase tracking-widest text-slate-300">Clean Slate</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {view === 'timeline' && <TimelineView tasks={tasks} />}
          {view === 'analytics' && <AnalyticsDashboard tasks={tasks} />}
        </div>
      </main>

      {/* AI Assistant Mobile Backdrop */}
      {isAssistantOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden transition-opacity animate-in fade-in"
          onClick={() => setIsAssistantOpen(false)}
        />
      )}

      {/* AI Assistant Panel */}
      <div className={`
        fixed inset-y-0 right-0 z-50 w-80 bg-white border-l border-slate-200 flex flex-col shrink-0 transition-all duration-300 ease-in-out transform shadow-2xl lg:shadow-none
        lg:translate-x-0 lg:static lg:inset-auto
        ${isAssistantOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="lg:hidden p-4 border-b border-slate-100 flex justify-between items-center bg-white">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            <span className="font-bold text-slate-800">AI Assistant</span>
          </div>
          <button onClick={() => setIsAssistantOpen(false)} className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <div className="flex-1 overflow-hidden flex flex-col">
          <GeminiAssistant currentTasks={tasks} onAddTasks={addAiTasks} />
          <div className="p-6 border-t border-slate-100 bg-white hidden lg:block shrink-0">
            <ActivityFeed activities={activities} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
