export const Checkbox = ({ title, state, onChange }) => {
  return (
    <label 
      className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all duration-300 select-none ${
        state 
          ? 'bg-emerald-500/10 border-emerald-500/30 shadow-sm shadow-emerald-500/5' 
          : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700/80'
      }`}
    >
      <span className={`text-sm font-medium transition-colors duration-200 ${state ? 'text-emerald-400' : 'text-slate-400'}`}>
        {title}
      </span>
      <div className="relative flex items-center">
        <input
          type="checkbox"
          id={title}
          checked={state}
          onChange={onChange}
          className="peer sr-only"
        />
        {/* Custom Outer Box */}
        <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all duration-200 ${
          state 
            ? 'bg-emerald-500 border-emerald-400 shadow-md shadow-emerald-500/20' 
            : 'border-slate-600 bg-slate-950 peer-hover:border-slate-500'
        }`}>
          {/* Checkmark Icon */}
          {state && (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-slate-950 font-bold" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
        </div>
      </div>
    </label>
  );
};