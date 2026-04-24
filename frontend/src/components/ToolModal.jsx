import React from 'react';
import { X, ExternalLink, Calendar, GitBranch, Play, Image as ImageIcon } from 'lucide-react';

const ToolModal = ({ tool, isOpen, onClose }) => {
  if (!isOpen || !tool) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center p-6 border-b border-zinc-800">
          <h2 className="text-2xl font-bold text-zinc-100">{tool.name}</h2>
          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-zinc-100 transition-colors"
            aria-label="Close modal"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          <div>
            <h3 className="text-sm font-medium text-zinc-500 uppercase tracking-wider mb-2">Description</h3>
            <p className="text-zinc-300 leading-relaxed">{tool.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-zinc-500 uppercase tracking-wider mb-3">Specifications</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-zinc-300">
                  <Calendar size={18} className="text-zinc-500" />
                  <span className="text-sm">Added: {tool.date}</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-300">
                  <span className={`px-2 py-0.5 text-xs rounded border ${tool.license === 'Open Source' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-blue-500/10 text-blue-400 border-blue-500/20'}`}>
                    {tool.license}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-zinc-500 uppercase tracking-wider mb-3">Links & Resources</h3>
              <div className="flex flex-col gap-2">
                <a href={tool.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm">
                  <ExternalLink size={16} /> Official Website
                </a>
                {tool.commit_url && (
                  <a href={tool.commit_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-400 hover:text-zinc-300 transition-colors text-sm">
                    <GitBranch size={16} /> Initial Commit
                  </a>
                )}
                {tool.preview_url && (
                  <a href={tool.preview_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-400 hover:text-zinc-300 transition-colors text-sm">
                    {tool.preview_type === 'Video' ? <Play size={16} /> : <ImageIcon size={16} />}
                    {tool.preview_type}
                  </a>
                )}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-zinc-500 uppercase tracking-wider mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {tool.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-zinc-800 text-zinc-300 text-xs rounded-full border border-zinc-700">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-zinc-800 bg-zinc-950/50">
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20"
          >
            Launch Tool <ExternalLink size={20} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ToolModal;
