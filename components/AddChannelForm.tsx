
import React, { useState, useEffect } from 'react';
import { X, Plus, Save } from 'lucide-react';
import { Channel, Category } from '../types';
import { CATEGORIES } from '../constants';

interface AddChannelFormProps {
  onAdd: (channel: Omit<Channel, 'id' | 'createdAt'>) => void;
  onUpdate: (channel: Channel) => void;
  onClose: () => void;
  editChannel?: Channel | null;
}

const AddChannelForm: React.FC<AddChannelFormProps> = ({ onAdd, onUpdate, onClose, editChannel }) => {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState<Category>('Other');

  useEffect(() => {
    if (editChannel) {
      setName(editChannel.name);
      setUrl(editChannel.url);
      setCategory(editChannel.category);
    }
  }, [editChannel]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !url) return;

    if (editChannel) {
      onUpdate({
        ...editChannel,
        name,
        url,
        category,
      });
    } else {
      onAdd({ name, url, category });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="glass w-full max-w-md rounded-2xl p-6 shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-zinc-100">
            {editChannel ? 'Edit Channel' : 'Add New Channel'}
          </h2>
          <button onClick={onClose} className="p-2 text-zinc-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1.5">Channel Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Fireship"
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-700 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1.5">URL</label>
            <input
              type="url"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://youtube.com/@username"
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-700 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1.5">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-700 transition-all appearance-none cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full mt-2 flex items-center justify-center gap-2 bg-zinc-100 hover:bg-white text-zinc-950 font-bold py-3 rounded-xl transition-all active:scale-95"
          >
            {editChannel ? <Save size={18} /> : <Plus size={18} />}
            {editChannel ? 'Save Changes' : 'Add Channel'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddChannelForm;
