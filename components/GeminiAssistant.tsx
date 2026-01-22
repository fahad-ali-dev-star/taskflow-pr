
import React, { useState } from 'react';
import { generateSuggestedTasks, getProjectHealthReport } from '../services/geminiService';
import { Task } from '../types';

interface GeminiAssistantProps {
  currentTasks: Task[];
  onAddTasks: (newTasks: Partial<Task>[]) => void;
}

export const GeminiAssistant: React.FC<GeminiAssistantProps> = ({ currentTasks, onAddTasks }) => {
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<string | null>(null);
  const [suggestionInput, setSuggestionInput] = useState('');

  const handleGenerateReport = async () => {
    setLoading(true);
    try {
      const res = await getProjectHealthReport(currentTasks);
      setReport(res || 'No report generated.');
    } finally {
      setLoading(false);
    }
  };

  const handleBrainstorm = async () => {
    if (!suggestionInput.trim()) return;
    setLoading(true);
    try {
      const suggestions = await generateSuggestedTasks("Quick Brainstorm", suggestionInput);
      onAddTasks(suggestions);
      setSuggestionInput('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h2 className="text-lg font-bold text-slate-800 tracking-tight">AI Insights</h2>
      </div>

      <div className="space-y-6">
        <section>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Health Snapshot</h3>
            {report && <button onClick={() => setReport(null)} className="text-[10px] text-indigo-600 font-bold hover:underline">Clear</button>}
          </div>
          <button
            onClick={handleGenerateReport}
            disabled={loading}
            className="w-full bg-white border-2 border-slate-100 text-slate-700 font-bold text-sm py-2.5 px-4 rounded-xl shadow-sm hover:border-indigo-100 hover:bg-slate-50 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-indigo-600 border-t-transparent" />
            ) : 'Analyze Project Health'}
          </button>
          {report && (
            <div className="mt-4 p-4 bg-indigo-600 text-white rounded-2xl text-xs leading-relaxed shadow-lg shadow-indigo-100 animate-in slide-in-from-top duration-300">
              {report}
            </div>
          )}
        </section>

        <section>
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Task Generator</h3>
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <textarea
              value={suggestionInput}
              onChange={(e) => setSuggestionInput(e.target.value)}
              placeholder="e.g. Break down the onboarding flow..."
              className="w-full p-2 text-sm bg-transparent outline-none h-20 resize-none mb-2"
            />
            <button
              onClick={handleBrainstorm}
              disabled={loading || !suggestionInput.trim()}
              className="w-full bg-slate-900 text-white font-bold py-2 rounded-xl hover:bg-slate-800 transition-colors disabled:opacity-50 text-xs"
            >
              {loading ? 'Processing...' : 'Ask Gemini'}
            </button>
          </div>
        </section>
        
        <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100">
          <div className="flex gap-3">
            <svg className="w-5 h-5 text-amber-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            <div>
              <p className="text-[11px] font-bold text-amber-800 mb-0.5">Capacity Warning</p>
              <p className="text-[10px] text-amber-700 leading-tight">Gemini detected high workload for Sarah Chen. Consider redistributing tasks.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
