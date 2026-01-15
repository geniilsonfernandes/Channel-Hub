
import React from 'react';
import { ExternalLink, Trash2, Edit2, Youtube } from 'lucide-react';
import { Channel } from '../types';
import { CATEGORY_THEMES } from '../constants';

interface ChannelCardProps {
  channel: Channel;
  onDelete: (id: string) => void;
  onEdit: (channel: Channel) => void;
}

const ChannelCard: React.FC<ChannelCardProps> = ({ channel, onDelete, onEdit }) => {
  const theme = CATEGORY_THEMES[channel.category] || CATEGORY_THEMES.Other;

  const getYoutubeHandle = (url: string) => {
    try {
      const urlObj = new URL(url);
      return urlObj.pathname.split('/').filter(Boolean).pop() || 'channel';
    } catch {
      return 'channel';
    }
  };

  return (
    <div className="glass group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-700/50 hover:shadow-2xl hover:shadow-zinc-950/50">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl ${theme.bg} ${theme.text} transition-colors`}>
          <Youtube size={24} />
        </div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => onEdit(channel)}
            className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
          >
            <Edit2 size={16} />
          </button>
          <button 
            onClick={() => onDelete(channel.id)}
            className="p-2 rounded-lg hover:bg-red-500/10 text-zinc-400 hover:text-red-400 transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-semibold text-zinc-100 mb-1 truncate leading-tight">
          {channel.name}
        </h3>
        <p className="text-xs text-zinc-500 font-mono">
          @{getYoutubeHandle(channel.url)}
        </p>
      </div>

      <div className="flex items-center justify-between mt-auto">
        <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full border ${theme.bg} ${theme.text} ${theme.border}`}>
          {channel.category}
        </span>
        
        <a 
          href={channel.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
        >
          Visit
          <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
};

export default ChannelCard;
