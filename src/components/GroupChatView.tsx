import React, { useState, useRef, useEffect } from 'react';
import { Character, GroupChat, ChatMessage, AppLanguage } from '../types';
import { getTranslation } from '../utils/i18n';
import { Send, Users, X } from 'lucide-react';

interface GroupChatViewProps {
  group: GroupChat;
  characters: Character[];
  isLoading: boolean;
  onSendMessage: (groupId: string, text: string) => void;
  onBack: () => void;
  language: AppLanguage;
}

export const GroupChatView: React.FC<GroupChatViewProps> = ({
  group,
  characters,
  isLoading,
  onSendMessage,
  onBack,
  language,
}) => {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const t = getTranslation(language);

  const groupChars = group.characterIds
    .map((id) => characters.find((c) => c.id === id))
    .filter((c): c is Character => !!c);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [group.messages, isLoading]);

  const handleSend = () => {
    const text = inputText.trim();
    if (!text || isLoading) return;
    onSendMessage(group.id, text);
    setInputText('');
  };

  return (
    <div className="flex flex-col h-full bg-[#1a1218]">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-[#3d2b38] bg-[#241b22]/95">
        <button
          onClick={onBack}
          className="p-2 rounded-xl text-[#c4b5c0] hover:text-white hover:bg-[#2e222c]"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="w-10 h-10 rounded-full bg-[#2e222c] flex items-center justify-center">
          <Users className="w-5 h-5 text-[#ff85a2]" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-white font-bold text-sm truncate">{group.name}</h2>
          <p className="text-[#c4b5c0] text-[11px]">
            {groupChars.length} members
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {group.messages.length === 0 && (
          <div className="text-center text-[#c4b5c0] text-sm mt-10">
            စကားစတင်ပြောဆိုပါ 💬
          </div>
        )}
        {group.messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                  isUser
                    ? 'bg-gradient-to-r from-[#ff85a2] to-[#ff5a8a] text-white rounded-br-md'
                    : 'bg-[#2e222c] text-white rounded-bl-md border border-[#3d2b38]'
                }`}
              >
                {msg.content}
                <div className="text-[10px] opacity-60 mt-1 text-right">
                  {msg.time || ''}
                </div>
              </div>
            </div>
          );
        })}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-[#2e222c] text-[#c4b5c0] px-4 py-2.5 rounded-2xl text-sm italic">
              စဉ်းစားနေသည်...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-[#3d2b38] bg-[#241b22]">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="စာရိုက်ပါ..."
            className="flex-1 bg-[#2e222c] border border-[#3d2b38] text-white px-4 py-2.5 rounded-xl text-sm outline-none focus:border-[#ff85a2]"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !inputText.trim()}
            className="p-2.5 rounded-xl bg-gradient-to-r from-[#ff85a2] to-[#ff5a8a] text-white disabled:opacity-40"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
