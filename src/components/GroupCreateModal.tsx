import React, { useState } from 'react';
import { Character, AppLanguage } from '../types';
import { X, Users, Check } from 'lucide-react';

interface GroupCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  characters: Character[];
  onCreate: (name: string, characterIds: string[]) => void;
  language: AppLanguage;
}

export const GroupCreateModal: React.FC<GroupCreateModalProps> = ({
  isOpen,
  onClose,
  characters,
  onCreate,
  language,
}) => {
  const [groupName, setGroupName] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  if (!isOpen) return null;

  const toggleCharacter = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleCreate = () => {
    if (!groupName.trim() || selectedIds.length < 2) return;
    onCreate(groupName.trim(), selectedIds);
    setGroupName('');
    setSelectedIds([]);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-md bg-[#241b22] border border-[#3d2b38] rounded-3xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#3d2b38]">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-[#ff85a2]" />
            <h3 className="text-white font-bold">
              {language === 'my' ? 'အုပ်စုအသစ်ဖန်တီးရန်' : 'Create New Group'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#c4b5c0] hover:text-white hover:bg-[#2e222c]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Group Name */}
          <div>
            <label className="block text-xs font-bold text-white mb-2">
              {language === 'my' ? 'အုပ်စုအမည်' : 'Group Name'}
            </label>
            <input
              type="text"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              placeholder={language === 'my' ? 'ဥပမာ - သူငယ်ချင်းများ' : 'e.g. Best Friends'}
              className="w-full bg-[#2e222c] border border-[#3d2b38] text-white px-4 py-2.5 rounded-xl text-sm outline-none focus:border-[#ff85a2]"
            />
          </div>

          {/* Character Selection */}
          <div>
            <label className="block text-xs font-bold text-white mb-2">
              {language === 'my'
                ? `ဇာတ်ကောင်ရွေးပါ (${selectedIds.length} ရွေးထား)`
                : `Select Characters (${selectedIds.length} selected)`}
            </label>
            <div className="space-y-2">
              {characters.map((char) => {
                const isSelected = selectedIds.includes(char.id);
                return (
                  <button
                    key={char.id}
                    onClick={() => toggleCharacter(char.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-colors ${
                      isSelected
                        ? 'bg-[#ff85a2]/20 border-[#ff85a2]'
                        : 'bg-[#2e222c] border-[#3d2b38] hover:border-[#ff85a2]/50'
                    }`}
                  >
                    <img
                      src={char.avatar}
                      alt={char.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1 text-left min-w-0">
                      <div className="text-white text-sm font-semibold truncate">
                        {char.name}
                      </div>
                      <div className="text-[#c4b5c0] text-[11px] truncate">
                        {char.relationship}
                      </div>
                    </div>
                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-[#ff85a2] flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#3d2b38]">
          <button
            onClick={handleCreate}
            disabled={!groupName.trim() || selectedIds.length < 2}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#ff85a2] to-[#ff5a8a] text-white font-bold disabled:opacity-40"
          >
            {language === 'my' ? 'အုပ်စုဖန်တီးမည်' : 'Create Group'}
          </button>
          {selectedIds.length < 2 && (
            <p className="text-[#c4b5c0] text-[11px] text-center mt-2">
              {language === 'my'
                ? 'ဇာတ်ကောင် အနည်းဆုံး ၂ ကောင် ရွေးပါ'
                : 'Select at least 2 characters'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
