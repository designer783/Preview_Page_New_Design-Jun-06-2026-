import { CAR_SPECS } from '../data';

export default function SpecsGrid() {
  return (
    <div id="car-specs-grid" className="bg-slate-50/50 border border-gray-150 rounded-2xl p-6">
      <div className="grid grid-cols-2 gap-x-8 gap-y-4">
        {CAR_SPECS.map((spec) => (
          <div key={spec.label} className="flex flex-col border-b border-gray-100 pb-2">
            <span className="text-xs text-gray-400 font-sans tracking-wide uppercase">
              {spec.label}
            </span>
            <span className="text-base text-gray-800 font-mono font-semibold mt-0.5">
              {spec.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
