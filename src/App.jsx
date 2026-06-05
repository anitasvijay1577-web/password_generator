import { useState, useEffect } from 'react';
import { usePasswordGenerator } from './hooks/usePasswordGenerator';
import { Checkbox } from './components/Checkbox.jsx';

export default function App() {
  const [length, setLength] = useState(12);
  const [copied, setCopied] = useState(false);
  const [strength, setStrength] = useState({ label: '', color: 'bg-slate-800' });
  const [checkboxData, setCheckboxData] = useState([
    { title: 'Include Uppercase Letters', state: true },
    { title: 'Include Lowercase Letters', state: true },
    { title: 'Include Numbers', state: true },
    { title: 'Include Symbols', state: false },
  ]);

  const { password, errorMessage, generatePassword } = usePasswordGenerator();

  // Dynamic strength calculation based on length and options selected
  useEffect(() => {
    const activeCount = checkboxData.filter(c => c.state).length;
    const totalScore = length * activeCount;

    if (activeCount === 0 || length < 6) {
      setStrength({ label: 'Too Weak', color: 'bg-red-500' });
    } else if (totalScore < 24) {
      setStrength({ label: 'Weak', color: 'bg-orange-500' });
    } else if (totalScore < 40) {
      setStrength({ label: 'Medium', color: 'bg-amber-400' });
    } else {
      setStrength({ label: 'Strong', color: 'bg-emerald-400' });
    }
  }, [length, checkboxData]);

  const handleCheckboxChange = (index) => {
    const updated = [...checkboxData];
    updated[index].state = !updated[index].state;
    setCheckboxData(updated);
  };

  const handleCopy = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen bg-[#030712] flex flex-col items-center justify-center font-sans px-4 overflow-hidden">
      
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-60 h-60 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 z-10">
        
        {/* Header */}
        <div className="space-y-1 text-center">
          <h1 className="text-2xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-slate-200 to-slate-400">
            PASSWORD GENERATOR
          </h1>
          <p className="text-xs text-slate-500 font-medium tracking-wider uppercase">Secure Cryptographic Keys</p>
        </div>

        {/* Password Output Box */}
        <div className="relative group">
          <div className="flex items-center justify-between bg-slate-950/60 backdrop-blur-md min-h-[64px] px-4 py-3.5 rounded-2xl border border-slate-800/80 transition-all duration-300 group-hover:border-slate-700/60">
            {password ? (
              <span className="text-xl font-mono text-emerald-400 tracking-wider break-all select-all pr-2 animate-fade-in">
                {password}
              </span>
            ) : (
              <span className="text-slate-600 font-sans tracking-wide text-sm select-none">
                Click generate below...
              </span>
            )}

            {password && (
              <button
                onClick={handleCopy}
                className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 transform active:scale-95 ${
                  copied
                    ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800 hover:border-slate-700'
                }`}
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            )}
          </div>
        </div>

        {/* Error Messaging */}
        {errorMessage && (
          <div className="text-red-400 text-xs font-medium bg-red-500/10 border border-red-500/20 px-4 py-2.5 rounded-xl text-center animate-fade-in">
            ⚠️ {errorMessage}
          </div>
        )}

        {/* Length Controls */}
        <div className="space-y-3 bg-slate-950/30 p-4 rounded-2xl border border-slate-800/40">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Character Length</span>
            <span className="text-xl text-emerald-400 font-mono font-bold bg-emerald-500/10 px-2.5 py-0.5 rounded-lg border border-emerald-500/20">
              {length}
            </span>
          </div>
          <input
            type="range"
            min="6"
            max="32"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400 tracking-wide transition-all"
          />
        </div>

        {/* Custom Checklist Options Container */}
        <div className="space-y-2.5">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">Parameters</span>
          <div className="grid grid-cols-1 gap-2">
            {checkboxData.map((checkbox, index) => (
              <Checkbox
                key={checkbox.title}
                title={checkbox.title}
                state={checkbox.state}
                onChange={() => handleCheckboxChange(index)}
              />
            ))}
          </div>
        </div>

        {/* Live Strength Meter Row */}
        {password && !errorMessage && (
          <div className="flex items-center justify-between bg-slate-950/40 border border-slate-800/40 p-3.5 rounded-xl animate-fade-in">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Estimated Strength</span>
            <div className="flex items-center space-x-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300">{strength.label}</span>
              <div className="flex space-x-1">
                {['Too Weak', 'Weak', 'Medium', 'Strong'].map((step, idx) => {
                  const currentSteps = ['Too Weak', 'Weak', 'Medium', 'Strong'];
                  const targetIdx = currentSteps.indexOf(strength.label);
                  return (
                    <div 
                      key={step} 
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                        idx <= targetIdx ? strength.color : 'bg-slate-800'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Neon Accent Submit Button */}
        <button
          onClick={() => generatePassword(checkboxData, length)}
          className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold py-4 rounded-2xl transition-all duration-300 shadow-xl shadow-emerald-500/10 hover:shadow-emerald-500/20 active:scale-[0.99] uppercase tracking-widest text-sm"
        >
          Generate Password
        </button>

      </div>
    </div>
  );
}