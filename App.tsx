
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  Plus, 
  Youtube, 
  LayoutGrid, 
  List, 
  Filter, 
  ExternalLink,
  Github,
  Moon
} from 'lucide-react';
import { Channel, Category } from './types';
import ChannelCard from './components/ChannelCard';
import AddChannelForm from './components/AddChannelForm';

const STORAGE_KEY = 'yt_channel_hub_data';

const App: React.FC = () => {
  const [channels, setChannels] = useState<Channel[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingChannel, setEditingChannel] = useState<Channel | null>(null);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setChannels(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load channels", e);
      }
    } else {
      // Sample data
      const initial = [
        { id: '1', name: 'Fireship', url: 'https://www.youtube.com/@Fireship', category: 'Tech' as Category, createdAt: Date.now() },
        { id: '2', name: 'Lofi Girl', url: 'https://www.youtube.com/@LofiGirl', category: 'Music' as Category, createdAt: Date.now() },
        { id: '3', name: 'Veritasium', url: 'https://www.youtube.com/@veritasium', category: 'Education' as Category, createdAt: Date.now() },
      ];
      setChannels(initial);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(channels));
  }, [channels]);

  const filteredChannels = useMemo(() => {
    return channels.filter(channel => {
      const matchesSearch = channel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          channel.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || channel.category === selectedCategory;
      return matchesSearch && matchesCategory;
    }).sort((a, b) => b.createdAt - a.createdAt);
  }, [channels, searchQuery, selectedCategory]);

  const handleAddChannel = (data: Omit<Channel, 'id' | 'createdAt'>) => {
    const newChannel: Channel = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };
    setChannels(prev => [newChannel, ...prev]);
  };

  const handleUpdateChannel = (updatedChannel: Channel) => {
    setChannels(prev => prev.map(ch => ch.id === updatedChannel.id ? updatedChannel : ch));
  };

  const handleDeleteChannel = (id: string) => {
    if (window.confirm('Are you sure you want to remove this channel?')) {
      setChannels(prev => prev.filter(ch => ch.id !== id));
    }
  };

  const handleEditClick = (channel: Channel) => {
    setEditingChannel(channel);
    setIsFormOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="glass sticky top-0 z-40 border-b border-zinc-800/50 h-16 flex items-center px-6 md:px-12 justify-between">
        <div className="flex items-center gap-2.5">
          <div className="bg-red-600 p-1.5 rounded-lg shadow-lg shadow-red-900/20">
            <Youtube size={22} className="text-white fill-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white hidden sm:block">
            Channel<span className="text-zinc-500">Hub</span>
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <a 
            href="https://github.com" 
            target="_blank" 
            className="text-zinc-500 hover:text-zinc-300 transition-colors hidden sm:block"
          >
            <Github size={20} />
          </a>
          <div className="h-4 w-[1px] bg-zinc-800 hidden sm:block"></div>
          <button 
            onClick={() => { setEditingChannel(null); setIsFormOpen(true); }}
            className="flex items-center gap-2 bg-zinc-100 hover:bg-white text-zinc-950 px-4 py-2 rounded-xl text-sm font-bold transition-all hover:scale-[1.02] active:scale-95"
          >
            <Plus size={18} />
            <span className="hidden xs:inline">Add Channel</span>
          </button>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 md:px-12 py-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <h2 className="text-4xl font-extrabold tracking-tight text-white">Your Collection</h2>
            <p className="text-zinc-500 max-w-lg">Manage and organize your favorite YouTube content creators in one beautiful dashboard.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative group">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-zinc-300 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search channels..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-zinc-900/50 border border-zinc-800 rounded-xl pl-11 pr-4 py-2.5 w-full sm:w-64 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-700 transition-all"
              />
            </div>

            {/* Category Filter */}
            <div className="relative group">
              <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as Category | 'All')}
                className="bg-zinc-900/50 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-700 transition-all cursor-pointer appearance-none w-full sm:w-40"
              >
                <option value="All">All Categories</option>
                <option value="Tech">Tech</option>
                <option value="Music">Music</option>
                <option value="Education">Education</option>
                <option value="Gaming">Gaming</option>
                <option value="Lifestyle">Lifestyle</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        </div>

        {/* Channels Grid */}
        {filteredChannels.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredChannels.map(channel => (
              <ChannelCard 
                key={channel.id} 
                channel={channel} 
                onDelete={handleDeleteChannel}
                onEdit={handleEditClick}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center glass rounded-3xl border-dashed border-2 border-zinc-800">
            <div className="bg-zinc-900 p-4 rounded-2xl mb-4">
              <Youtube size={48} className="text-zinc-700" />
            </div>
            <h3 className="text-xl font-bold text-zinc-200">No channels found</h3>
            <p className="text-zinc-500 mt-2">Try adjusting your search or add a new channel to get started.</p>
            <button 
              onClick={() => { setEditingChannel(null); setIsFormOpen(true); }}
              className="mt-6 flex items-center gap-2 text-zinc-300 hover:text-white transition-colors"
            >
              <Plus size={18} />
              Add your first channel
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-10 border-t border-zinc-900 mt-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-zinc-600 text-sm flex items-center justify-center gap-2">
            Built with React & Tailwind CSS
            <span className="w-1 h-1 rounded-full bg-zinc-800"></span>
            Manage your favorites locally
          </p>
        </div>
      </footer>

      {/* Form Modal */}
      {isFormOpen && (
        <AddChannelForm 
          onAdd={handleAddChannel}
          onUpdate={handleUpdateChannel}
          onClose={() => { setIsFormOpen(false); setEditingChannel(null); }}
          editChannel={editingChannel}
        />
      )}
    </div>
  );
};

export default App;
