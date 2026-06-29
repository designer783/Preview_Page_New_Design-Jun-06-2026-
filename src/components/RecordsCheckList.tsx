import { RECORD_CATEGORIES } from '../data';
import { AlertTriangle, Eye, ShieldCheck } from 'lucide-react';

interface RecordsCheckListProps {
  isUnlocked: boolean;
  onRevealClick: () => void;
  onCategoryClick: (catId: string) => void;
}

export default function RecordsCheckList({
  isUnlocked,
  onRevealClick,
  onCategoryClick,
}: RecordsCheckListProps) {
  return (
    <div id="records-checklist-section" className="border border-gray-150 rounded-2xl p-6 bg-white shadow-xs relative">
      <h3 className="text-lg font-display font-semibold text-gray-900 mb-4">
        Records found for
      </h3>

      {/* Grid of Records items */}
      <div className="grid grid-cols-2 gap-x-6 gap-y-4">
        {RECORD_CATEGORIES.map((cat, idx) => {
          // Bottom 2 elements (Lien/Loan and MSRP) are blurred and locked unless isUnlocked is true
          const isLockedItem = !isUnlocked && (cat.id === 'lien' || cat.id === 'msrp');

          return (
            <div
              key={cat.id}
              onClick={() => isUnlocked && onCategoryClick(cat.id)}
              className={`flex flex-col relative transition-all ${
                isLockedItem ? 'blur-[2px] opacity-40 select-none pointer-events-none' : ''
              } ${isUnlocked ? 'cursor-pointer hover:bg-gray-50 p-2 -m-2 rounded-lg transition-colors' : ''}`}
            >
              {/* Heading with Alert symbol */}
              <div className="flex items-center gap-1.5 text-red-500 font-sans font-medium text-xs sm:text-sm">
                <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 text-red-500 fill-red-50" />
                <span>{cat.title}</span>
              </div>

              {/* Reveal records action */}
              <button
                id={`reveal-link-${cat.id}`}
                disabled={isLockedItem && !isUnlocked}
                onClick={(e) => {
                  if (isLockedItem && !isUnlocked) return;
                  if (!isUnlocked) {
                    e.stopPropagation();
                    onRevealClick();
                  }
                }}
                className={`text-left text-xs sm:text-sm font-sans font-semibold text-blue-600 underline mt-1 hover:text-blue-800 transition-colors ${
                  isUnlocked ? 'text-emerald-600 hover:text-emerald-800' : ''
                }`}
              >
                {isUnlocked ? 'View Verified Logs' : 'Reveal records'}
              </button>
            </div>
          );
        })}
      </div>

      {/* Absolute overlay for "Reveal records" button at the bottom of the grid if locked */}
      {!isUnlocked && (
        <div className="absolute bottom-2 left-0 right-0 h-28 bg-gradient-to-t from-white via-white/95 to-transparent flex items-end justify-center pb-4 rounded-b-2xl">
          <button
            id="main-reveal-records-overlay-btn"
            onClick={onRevealClick}
            className="flex items-center gap-2 bg-white hover:bg-blue-50 border-2 border-blue-600 text-blue-600 hover:text-blue-700 font-sans font-bold py-2.5 px-6 rounded-lg shadow-sm transition-all transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            <span>Reveal records</span>
          </button>
        </div>
      )}

      {/* Info Warning notice text */}
      <p className="text-gray-400 text-[11px] text-center mt-6 leading-relaxed">
        Information availability differs by vehicle. Not all reports may include every record.
      </p>
    </div>
  );
}
