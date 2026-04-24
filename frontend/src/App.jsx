import React, { useState, useEffect } from 'react';
import { Search, Sparkles, Filter, Star, Loader2, Compass, GitBranch as GitIcon } from 'lucide-react';
import ToolCard from './components/ToolCard';
import ToolModal from './components/ToolModal';

const App = () => {
  const [tools, setTools] = useState([]);
  const [filteredTools, setFilteredTools] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [recommendQuery, setRecommendQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLicense, setSelectedLicense] = useState('All');
  const [favorites, setFavorites] = useState([]);
  const [selectedTool, setSelectedTool] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRecommending, setIsRecommending] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);

  const categories = ['All', 'Search', 'Chat', 'Agent', 'Local', 'General'];
  const licenses = ['All', 'Open Source', 'Closed Source'];

  useEffect(() => {
    fetchTools();
    const storedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    setFavorites(storedFavorites);
  }, []);

  useEffect(() => {
    filterTools();
  }, [searchQuery, selectedCategory, selectedLicense, tools, showFavorites, favorites]);

  const fetchTools = async () => {
    try {
      const response = await fetch('http://127.0.0.1:5000/api/tools');
      const data = await response.json();
      setTools(data);
      setFilteredTools(data);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching tools:', error);
      setIsLoading(false);
    }
  };

  const handleRecommend = async (e) => {
    e.preventDefault();
    if (!recommendQuery.trim()) return;

    setIsRecommending(true);
    try {
      const response = await fetch(`http://127.0.0.1:5000/api/recommend?q=${encodeURIComponent(recommendQuery)}`);
      const data = await response.json();
      setRecommendations(data);
    } catch (error) {
      console.error('Error getting recommendations:', error);
    } finally {
      setIsRecommending(false);
    }
  };

  const filterTools = () => {
    let result = tools;

    if (showFavorites) {
      result = result.filter(tool => favorites.includes(tool.name));
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(tool =>
        tool.name.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query) ||
        tool.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    if (selectedCategory !== 'All') {
      result = result.filter(tool => tool.tags.includes(selectedCategory));
    }

    if (selectedLicense !== 'All') {
      result = result.filter(tool => tool.license === selectedLicense);
    }

    setFilteredTools(result);
  };

  const toggleFavorite = (name) => {
    const newFavorites = favorites.includes(name)
      ? favorites.filter(f => f !== name)
      : [...favorites, name];

    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  const handleToggleFavorites = () => {
    if (!showFavorites) {
      setSearchQuery('');
      setRecommendations([]);
    }
    setShowFavorites(!showFavorites);
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-black/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Compass size={20} className="text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
              AI Tool Navigator
            </h1>
          </div>

          <button
            onClick={handleToggleFavorites}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${showFavorites ? 'bg-yellow-400/10 text-yellow-400' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'}`}
          >
            <Star size={18} fill={showFavorites ? "currentColor" : "none"} />
            <span className="text-sm font-medium">Favorites ({favorites.length})</span>
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero & Recommendation */}
        <div className="text-center mb-16 space-y-8">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Discover the Future of <span className="text-blue-500">AI Search</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Navigate the rapidly evolving landscape of AI-powered web search tools. Find the perfect assistant for your research needs.
          </p>

          <form onSubmit={handleRecommend} className="max-w-2xl mx-auto relative group">
            <div className="absolute inset-0 bg-blue-600/20 blur-3xl group-focus-within:bg-blue-600/30 transition-all"></div>
            <div className="relative flex items-center gap-2 p-2 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl focus-within:border-blue-500/50 transition-all">
              <Sparkles className="ml-4 text-blue-500" size={20} />
              <input
                type="text"
                placeholder="Ask for a recommendation (e.g. 'I want a local research agent')"
                value={recommendQuery}
                onChange={(e) => setRecommendQuery(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none text-zinc-100 px-2 py-3 text-base placeholder:text-zinc-600"
              />
              <button
                type="submit"
                disabled={isRecommending}
                className="bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2"
              >
                {isRecommending ? <Loader2 className="animate-spin" size={18} /> : 'AI Suggest'}
              </button>
            </div>
          </form>

          {recommendations.length > 0 && !showFavorites && (
            <div className="animate-in fade-in slide-in-from-top-4 duration-500">
              <div className="flex items-center justify-center gap-2 text-blue-400 mb-6">
                <Sparkles size={18} />
                <span className="text-sm font-bold uppercase tracking-wider">Top AI Recommendations</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendations.map(tool => (
                  <ToolCard
                    key={`rec-${tool.name}`}
                    tool={tool}
                    isFavorite={favorites.includes(tool.name)}
                    onToggleFavorite={toggleFavorite}
                    onClick={setSelectedTool}
                  />
                ))}
              </div>
              <button
                onClick={() => setRecommendations([])}
                className="mt-8 text-zinc-500 hover:text-zinc-300 text-sm font-medium transition-colors"
              >
                Clear recommendations
              </button>
            </div>
          )}
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 items-end">
          <div className="flex-1 w-full space-y-4">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Search Tools</label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
              <input
                type="text"
                placeholder="Filter by name, tag, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-12 pr-4 py-4 focus:border-blue-500/50 outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-4 w-full md:w-auto">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Category</label>
            <div className="flex bg-zinc-900 border border-zinc-800 rounded-xl p-1">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${selectedCategory === cat ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 w-full md:w-auto">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">License</label>
            <div className="flex bg-zinc-900 border border-zinc-800 rounded-xl p-1">
              {licenses.map(lic => (
                <button
                  key={lic}
                  onClick={() => setSelectedLicense(lic)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${selectedLicense === lic ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
                >
                  {lic}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-zinc-500">
            Showing <span className="text-zinc-200 font-bold">{filteredTools.length}</span> {filteredTools.length === 1 ? 'tool' : 'tools'}
            {showFavorites && ' in your favorites'}
          </p>
          {showFavorites && (
            <button onClick={() => setShowFavorites(false)} className="text-blue-500 hover:text-blue-400 text-sm font-medium">
              View all tools
            </button>
          )}
        </div>

        {/* Tool Grid */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <Loader2 className="animate-spin text-blue-500" size={40} />
            <p className="text-zinc-400">Loading AI tools landscape...</p>
          </div>
        ) : filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTools.map(tool => (
              <ToolCard
                key={tool.name}
                tool={tool}
                isFavorite={favorites.includes(tool.name)}
                onToggleFavorite={toggleFavorite}
                onClick={setSelectedTool}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-zinc-900/30 border border-zinc-800 border-dashed rounded-3xl">
            <div className="w-16 h-16 bg-zinc-800 rounded-2xl flex items-center justify-center mx-auto mb-4 text-zinc-600">
              <Filter size={32} />
            </div>
            <h3 className="text-xl font-bold text-zinc-300">No tools found</h3>
            <p className="text-zinc-500 mt-2">Try adjusting your filters or search query.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setSelectedLicense('All'); setShowFavorites(false); }}
              className="mt-6 text-blue-500 font-medium hover:underline"
            >
              Reset all filters
            </button>
          </div>
        )}
      </main>

      <footer className="border-t border-zinc-800 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-zinc-800 rounded flex items-center justify-center">
              <Compass size={14} className="text-zinc-400" />
            </div>
            <span className="text-zinc-500 font-bold">AI Tool Navigator</span>
          </div>
          <p className="text-zinc-500 text-sm">
            Built with React, Flask & Tailwind. © 2025
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-zinc-500 hover:text-zinc-300 transition-colors"><GitIcon size={20} /></a>
          </div>
        </div>
      </footer>

      <ToolModal
        tool={selectedTool}
        isOpen={!!selectedTool}
        onClose={() => setSelectedTool(null)}
      />
    </div>
  );
};

export default App;
