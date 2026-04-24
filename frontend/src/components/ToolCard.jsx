import React from 'react';
import { ExternalLink, Star, Info } from 'lucide-react';

const ToolCard = ({ tool, isFavorite, onToggleFavorite, onClick }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-600 transition-all group flex flex-col h-full shadow-lg">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-zinc-100 group-hover:text-blue-400 transition-colors">
          {tool.name}
        </h3>
        <button
          onClick={(e) => { e.stopPropagation(); onToggleFavorite(tool.name); }}
          className={`p-2 rounded-full transition-colors ${isFavorite ? 'text-yellow-400 bg-yellow-400/10' : 'text-zinc-500 hover:text-yellow-400 hover:bg-zinc-800'}`}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Star size={18} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>

      <p className="text-zinc-400 text-sm mb-6 flex-grow line-clamp-3">
        {tool.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {tool.tags.map(tag => (
          <span key={tag} className="px-2.5 py-1 bg-zinc-800 text-zinc-300 text-xs rounded-md border border-zinc-700">
            {tag}
          </span>
        ))}
        <span className={`px-2.5 py-1 text-xs rounded-md border ${tool.license === 'Open Source' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-blue-500/10 text-blue-400 border-blue-500/20'}`}>
          {tool.license}
        </span>
      </div>

      <div className="flex gap-3 mt-auto">
        <button
          onClick={() => onClick(tool)}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-sm font-medium rounded-lg transition-colors border border-zinc-700"
        >
          <Info size={16} /> Details
        </button>
        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors"
        >
          <ExternalLink size={18} />
        </a>
      </div>
    </div>
  );
};

export default ToolCard;
