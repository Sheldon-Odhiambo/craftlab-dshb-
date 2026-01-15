
import React from 'react';
import { Check, X, Sparkles, Plus } from 'lucide-react';
import { SkillAlignment } from '../types';

interface Props {
  alignment: SkillAlignment;
  score: number;
  compact?: boolean;
}

export const SkillAlignmentMeter: React.FC<Props> = ({ alignment, score, compact = false }) => {
  const getScoreColor = (s: number) => {
    if (s >= 90) return 'text-green-600';
    if (s >= 70) return 'text-blue-600';
    return 'text-amber-600';
  };

  if (compact) {
    return (
      <div className="flex items-center space-x-2">
        <div className={`text-lg font-black ${getScoreColor(score)}`}>{score}%</div>
        <div className="h-4 w-px bg-slate-200" />
        <div className="flex -space-x-1">
          {alignment.matching.slice(0, 3).map((s, i) => (
            <div key={i} className="w-5 h-5 rounded-full bg-green-100 border-2 border-white flex items-center justify-center">
              <Check className="w-2.5 h-2.5 text-green-600" />
            </div>
          ))}
          {alignment.missingRequired.length > 0 && (
            <div className="w-5 h-5 rounded-full bg-red-100 border-2 border-white flex items-center justify-center">
              <X className="w-2.5 h-2.5 text-red-600" />
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Match Strength</span>
          <div className={`text-3xl font-black ${getScoreColor(score)}`}>{score}%</div>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Growth Gap</span>
          <div className="text-xl font-bold text-slate-700">{100 - score}%</div>
        </div>
      </div>

      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden flex">
        <div style={{ width: `${score}%` }} className="h-full bg-green-500" />
        <div style={{ width: `${(alignment.missingRequired.length / (alignment.matching.length + alignment.missingRequired.length)) * 100}%` }} className="h-full bg-red-400" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <h4 className="text-[10px] font-bold text-slate-400 uppercase">Matching Skills</h4>
          <div className="flex flex-wrap gap-1">
            {alignment.matching.map(s => (
              <span key={s} className="px-2 py-0.5 bg-green-50 text-green-700 text-[10px] font-bold rounded flex items-center">
                <Check className="w-2 h-2 mr-1" /> {s}
              </span>
            ))}
            {alignment.bonus.map(s => (
              <span key={s} className="px-2 py-0.5 bg-purple-50 text-purple-700 text-[10px] font-bold rounded flex items-center">
                <Sparkles className="w-2 h-2 mr-1" /> {s}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-[10px] font-bold text-slate-400 uppercase">Skill Gaps</h4>
          <div className="flex flex-wrap gap-1">
            {alignment.missingRequired.map(s => (
              <span key={s} className="px-2 py-0.5 bg-red-50 text-red-700 text-[10px] font-bold rounded flex items-center">
                <X className="w-2 h-2 mr-1" /> {s}
              </span>
            ))}
            {alignment.missingPreferred.map(s => (
              <span key={s} className="px-2 py-0.5 bg-amber-50 text-amber-700 text-[10px] font-bold rounded flex items-center">
                <Plus className="w-2 h-2 mr-1" /> {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
