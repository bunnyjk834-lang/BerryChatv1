import React, { useState } from 'react';
import { X, MessageCircle, Search, Music, Image as ImageIcon, Camera, Settings } from 'lucide-react';
import { Character } from '../types';

interface PhoneModalProps {
  isOpen: boolean;
  onClose: () => void;
  character: Character;
}

export const PhoneModal: React.FC<PhoneModalProps> = ({ isOpen, onClose, character }) => {
  const [activeApp, setActiveApp] = useState<string | null>(null);

  if (!isOpen) return null;

  const googleQuery = encodeURIComponent(character.name + ' ' + (character.backstory || ''));

  const apps = [
    { id: 'telegram', name: 'Telegram', icon: <MessageCircle className="w-7 h-7 text-white" />, bg: 'bg-[#2AABEE]' },
    { id: 'google', name: 'Google', icon: <Search className="w-7 h-7 text-white" />, bg: 'bg-white' },
    { id: 'tiktok', name: 'TikTok', icon: <Music className="w-7 h-7 text-white" />, bg: 'bg-black' },
    { id: 'gallery', name: 'Gallery', icon: <ImageIcon className="w-7 h-7 text-white" />, bg: 'bg-gradient-to-br from-pink-500 to-purple-600' },
    { id: 'camera', name: 'Camera', icon: <Camera className="w-7 h-7 text-white" />, bg: 'bg-gradient-to-br from-gray-600 to-gray-800' },
    { id: 'settings', name: 'Settings', icon: <Settings className="w-7 h-7 text-white" />, bg: 'bg-gradient-to-br from-slate-500 to-slate-700' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-[340px] h-[680px] max-h-[92vh] rounded-[40px] border-[6px] border-[#1a1a1a] bg-gradient-to-b from-[#1e1b2e] via-[#2a1f3d] to-[#1a1526] overflow-hidden shadow-2xl flex flex-col">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-30 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-b-2xl z-20" />

        <div className="flex justify-between items-center px-6 pt-3 pb-1 text-white text-xs font-semibold z-10">
          <span>9:41</span>
          <span>📶 🔋</span>
        </div>

        {!activeApp ? (
          <div className="flex-1 flex flex-col items-center justify-center px-4">
            <div className="w-full bg-white/10 backdrop-blur-md rounded-3xl p-4 mb-6 border border-white/15">
              <div className="flex items-center gap-3">
                <img
                  src={character.avatar}
                  alt={character.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#ff85a2]"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-bold text-base truncate">{character.name}</h3>
                  <p className="text-white/60 text-[11px] truncate">{character.relationship}</p>
                </div>
                <div className="text-[#ff85a2] text-xs font-bold">Lv.{character.level || 1}</div>
              </div>
              <p className="text-white/50 text-[11px] mt-2 line-clamp-2">{character.backstory}</p>
            </div>

            <div className="grid grid-cols-4 gap-4 w-full">
              {apps.map((app) => (
                <button
                  key={app.id}
                  onClick={() => setActiveApp(app.id)}
                  className="flex flex-col items-center gap-1.5 active:scale-90 transition-transform"
                >
                  <div className={`w-14 h-14 rounded-2xl ${app.bg} flex items-center justify-center shadow-lg`}>
                    {app.icon}
                  </div>
                  <span className="text-white/80 text-[10px] font-medium">{app.name}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col p-4 pt-2 overflow-y-auto">
            <button
              onClick={() => setActiveApp(null)}
              className="self-start mb-3 text-white/80 text-sm flex items-center gap-1"
            >
              ← Back
            </button>

            {activeApp === 'google' && (
              <div className="bg-white rounded-2xl p-4">
                <div className="flex items-center gap-2 bg-gray-100 rounded-full px-3 py-2 mb-3">
                  <Search className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600 text-sm truncate">{character.name}</span>
                </div>
                <p className="text-gray-800 text-sm font-semibold mb-2">🔍 {character.name}</p>
                <p className="text-gray-600 text-xs mb-3">{character.backstory}</p>
                <p className="text-gray-500 text-xs mb-3"><b>Traits:</b> {(character.traits || []).join(', ')}</p>
                <a
                  href={`https://www.google.com/search?q=${googleQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center bg-blue-500 text-white text-sm font-semibold py-2.5 rounded-xl"
                >
                  Search on Google 🔎
                </a>
              </div>
            )}

            {activeApp === 'telegram' && (
              <div className="bg-[#1e2a3a] rounded-2xl p-4 text-white">
                <h3 className="font-bold mb-2">💬 {character.name}</h3>
                <div className="space-y-2 text-xs text-white/80">
                  <p>@{character.name.toLowerCase().replace(/\s/g, '_')}</p>
                  <p>Status: {character.relationship}</p>
                  <p>{character.backstory}</p>
                </div>
                <a
                  href={`https://t.me/${character.name.toLowerCase().replace(/\s/g, '_')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center bg-[#2AABEE] text-white text-sm font-semibold py-2.5 rounded-xl mt-4"
                >
                  Open Telegram
                </a>
              </div>
            )}

            {activeApp === 'tiktok' && (
              <div className="bg-black rounded-2xl p-4 text-white text-center">
                <Music className="w-12 h-12 mx-auto mb-2 text-[#ff0050]" />
                <h3 className="font-bold text-base mb-1">{character.name}</h3>
                <p className="text-white/60 text-xs mb-3">@{character.name.toLowerCase().replace(/\s/g, '')}</p>
                <div className="w-full h-40 bg-gradient-to-br from-[#ff0050]/30 to-[#00f2ea]/30 rounded-xl flex items-center justify-center mb-3">
                  <img src={character.avatar} className="w-16 h-16 rounded-full border-2 border-white" />
                </div>
                <p className="text-white/50 text-[11px]">{character.backstory}</p>
              </div>
            )}

            {activeApp === 'gallery' && (
              <div className="bg-white rounded-2xl p-3">
                <p className="text-gray-700 text-xs font-bold mb-2">📸 {character.name}'s Photos</p>
                <div className="grid grid-cols-2 gap-2">
                  <img src={character.avatar} className="w-full h-32 object-cover rounded-xl" />
                  {character.wallpaper ? (
                    <img src={character.wallpaper} className="w-full h-32 object-cover rounded-xl" />
                  ) : (
                    <div className="w-full h-32 bg-gradient-to-br from-pink-200 to-purple-200 rounded-xl flex items-center justify-center text-xs text-gray-500">No wallpaper</div>
                  )}
                </div>
              </div>
            )}

            {activeApp === 'camera' && (
              <div className="flex-1 bg-black rounded-2xl flex flex-col items-center justify-center text-white">
                <img src={character.avatar} className="w-24 h-24 rounded-full border-4 border-white mb-3" />
                <p className="text-sm text-white/70">{character.name}'s Camera</p>
              </div>
            )}

            {activeApp === 'settings' && (
              <div className="bg-white rounded-2xl p-4">
                <h3 className="font-bold text-gray-800 text-sm mb-3">⚙️ {character.name} Settings</h3>
                <div className="space-y-2 text-xs text-gray-600">
                  <p><b>Name:</b> {character.name}</p>
                  <p><b>Relationship:</b> {character.relationship}</p>
                  <p><b>Speaking Style:</b> {character.speakingStyle}</p>
                  <p><b>Traits:</b> {(character.traits || []).join(', ')}</p>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="h-6 flex items-center justify-center">
          <div className="w-28 h-1 bg-white/40 rounded-full" />
        </div>
      </div>
    </div>
  );
};
