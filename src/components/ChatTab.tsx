import React, { useState } from 'react';
import { Character, AppMode, AppLanguage } from '../types';
import {
  Plus,
  Search,
  X,
  Trash2,
  MessageSquare,
  Settings,
  ChevronRight,
  User,
  ShieldCheck,
  Globe,
} from 'lucide-react';
import { getTranslation, localizeCharacter } from '../utils/i18n';

interface ChatTabProps {
  characters: Character[];
  activeCharacterId: string;
  onOpenConversation: (character: Character, mode: AppMode) => void;
  onOpenCreateCharacter: () => void;
  onOpenEditCharacter: (character: Character) => void;
  onDeleteCharacter: (characterId: string) => void;
  onOpenSettings: () => void;
  onGoToHome: () => void;
  language: AppLanguage;
  onLanguageChange: (lang: AppLanguage) => void;
}

export const ChatTab: React.FC<ChatTabProps> = ({
  characters,
  activeCharacterId,
  onOpenConversation,
  onOpenCreateCharacter,
  onOpenEditCharacter,
  onDeleteCharacter,
  onOpenSettings,
  onGoToHome,
  language,
  onLanguageChange,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const t = getTranslation(language);

  const getLatestActivity = (c: Character): number => {
    let maxTime = c.lastActivityTimestamp || c.createdAt || 0;
    for (const sess of c.sessions || []) {
      for (const msg of sess.messages || []) {
        if (msg.timestamp && msg.timestamp > maxTime) {
          maxTime = msg.timestamp;
        }
      }
    }
    return maxTime;
  };

  const chatCharacters = characters.filter((c) => {
    const hasMessages = (c.sessions || []).some((s) => (s.messages || []).length > 0);
    return c.hasChatted || hasMessages || !c.isDefault;
  });

  const sortedChatCharacters = [...chatCharacters].sort(
    (a, b) => getLatestActivity(b) - getLatestActivity(a)
  );

  const filtered = sortedChatCharacters.filter((c) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      (c.relationship || '').toLowerCase().includes(q) ||
      (c.personality || '').toLowerCase().includes(q)
    );
  });

  const handleDeleteConfirm = (id: string) => {
    onDeleteCharacter(id);
    setConfirmDeleteId(null);
  };

  const formatChatTime = (timestamp?: number) => {
    if (!timestamp) return '';
    const now = new Date();
    const date = new Date(timestamp);
    const isToday = now.toDateString() === date.toDateString();
    if (isToday) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    if (yesterday.toDateString() === date.toDateString()) {
      return language === 'my' ? 'မနေ့က' : 'Yesterday';
    }
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  return (
    <div className="relative flex-1 flex flex-col h-full bg-[#1a1218] overflow-hidden">
      <div className="px-4 py-3.5 bg-[#241b22]/95 backdrop-blur-md border-b border-[#3d2b38] shrink-0">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 shrink-0">
            <h1 className="text-base sm:text-lg font-bold text-white tracking-tight">
              {t.chatsTitle}
            </h1>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#ff85a2]/20 text-[#ff85a2] border border-[#ff85a2]/30">
              {chatCharacters.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onLanguageChange(language === 'en' ? 'my' : 'en')}
              className="tap-target p-2.5 sm:px-3 sm:py-1 rounded-xl bg-[#2e222c] border border-[#3d2b38] hover:border-[#ff85a2] transition-colors"
              title={t.switchLanguage}
            >
              <Globe className="w-3.5 h-3.5 text-[#ff85a2]" />
              <span className="hidden sm:inline text-[11px]">
                {language === 'en' ? 'မြန်မာ' : 'EN'}
              </span>
            </button>
            <button
              onClick={onOpenSettings}
              className="tap-target p-2.5 rounded-xl bg-[#2e222c] border border-[#3d2b38] text-[#c4b5c0] hover:text-white hover:border-[#ff85a2] transition-colors"
              title={t.settings}
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto mt-3 relative">
          <Search className="w-4 h-4 text-[#c4b5c0] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchChatsPlaceholder}
            className="w-full bg-[#2e222c] border border-[#3d2b38] rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-[#c4b5c0] focus:outline-none focus:border-[#ff85a2]"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2.5 pb-24">
        <div className="max-w-4xl mx-auto space-y-2.5">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-[#c4b5c0]">
              <MessageSquare className="w-10 h-10 mx-auto mb-3 opacity-40" />
              <p className="text-sm">{t.noChatsFound}</p>
            </div>
          ) : (
            filtered.map((character) => {
              const lc = localizeCharacter(character, language);
              const latestSession =
                character.sessions?.find((s) => s.id === character.activeSessionId) ||
                character.sessions?.[0];
              const msgs = latestSession?.messages || [];
              const lastMsg = msgs[msgs.length - 1];
              const lastText = lastMsg
                ? lastMsg.content.slice(0, 60) + (lastMsg.content.length > 60 ? '...' : '')
                : lc.initialChatGreeting || '';
              const lastTime = formatChatTime(lastMsg?.timestamp);

              return (
                <div
                  key={character.id}
                  onClick={() => onOpenConversation(character, 'chat')}
                  className={`group flex items-center gap-3 p-3 rounded-2xl border transition-all cursor-pointer ${
                    character.id === activeCharacterId
                      ? 'bg-[#2e222c] border-[#ff85a2]/60'
                      : 'bg-[#241b22] border-[#3d2b38] hover:border-[#ff85a2]/40'
                  }`}
                >
                  <div className="relative shrink-0">
                    <img
                      src={character.avatar}
                      alt={character.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-[#3d2b38]"
                    />
                    <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-[#241b22]" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="font-semibold text-sm text-white truncate">
                          {character.name}
                        </span>
                        {character.isDefault ? (
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-[#ff85a2]/20 text-[#ff85a2] border border-[#ff85a2]/30">
                            {t.official}
                          </span>
                        ) : (
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-[#2e222c] text-[#c4b5c0]">
                            {t.custom}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-[#c4b5c0] shrink-0">
                        {lastTime}
                      </span>
                    </div>
                    <p className="text-xs text-[#c4b5c0] truncate mt-0.5">
                      {lastText}
                    </p>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setConfirmDeleteId(character.id);
                    }}
                    className="tap-target w-8 h-8 rounded-xl text-[#c4b5c0] hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>

      <button
        onClick={onOpenCreateCharacter}
        className="absolute right-4 bottom-4 sm:right-6 sm:bottom-6 z-30 w-14 h-14 rounded-full bg-gradient-to-br from-[#ff85a2] to-[#ff5a8a] text-white shadow-lg flex items-center justify-center active:scale-95 transition-transform"
      >
        <Plus className="w-6 h-6" strokeWidth={2.5} />
      </button>

      {confirmDeleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
          <div className="w-full max-w-sm bg-[#241b22] border border-[#3d2b38] rounded-3xl p-5 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/15 text-rose-400 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-base font-bold text-white">
                {t.deleteChatConfirmTitle}
              </h3>
              <p className="text-xs text-[#c4b5c0] leading-relaxed">
                {t.deleteChatConfirmDesc}
              </p>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setConfirmDeleteId(null)}
                className="flex-1 py-2.5 rounded-xl bg-[#2e222c] hover:bg-[#3d2b38] text-white text-xs font-semibold"
              >
                {t.cancel}
              </button>
              <button
                onClick={() => handleDeleteConfirm(confirmDeleteId)}
                className="flex-1 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-semibold"
              >
                {t.delete}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
