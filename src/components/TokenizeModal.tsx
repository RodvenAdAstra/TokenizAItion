import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Shield, Info, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { AssetType } from '../types';
import { cn } from '../lib/utils';

interface TokenizeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TokenizeModal({ isOpen, onClose }: TokenizeModalProps) {
  const [step, setStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: 'Real Estate' as AssetType,
    valuation: '',
    description: '',
    jurisdiction: 'United States'
  });

  const handleNext = () => {
    if (step === 1) {
      setIsAnalyzing(true);
      // Simulate AI Analysis
      setTimeout(() => {
        setIsAnalyzing(false);
        setStep(2);
      }, 2000);
    } else {
      setStep(step + 1);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-[#141414] border border-[#2a2a2a] w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl"
      >
        {/* Progress Bar */}
        <div className="h-1 bg-[#2a2a2a] w-full">
          <motion.div 
            className="h-full bg-emerald-500"
            initial={{ width: '0%' }}
            animate={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        <div className="p-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-2xl font-light text-white">Tokenize New Asset</h2>
              <p className="text-zinc-500 text-sm">Step {step} of 3: {step === 1 ? 'Asset Details' : step === 2 ? 'AI Risk Assessment' : 'Finalize'}</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full text-zinc-400">
              <X size={20} />
            </button>
          </div>

          <div className="min-h-[300px]">
            {step === 1 && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Asset Name</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      placeholder="e.g. Downtown Office Tower"
                      className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl p-3 text-sm text-zinc-300 focus:outline-none focus:border-emerald-500/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Asset Type</label>
                    <select 
                      value={formData.type}
                      onChange={e => setFormData({...formData, type: e.target.value as AssetType})}
                      className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl p-3 text-sm text-zinc-300 focus:outline-none focus:border-emerald-500/50"
                    >
                      <option>Real Estate</option>
                      <option>Fine Art</option>
                      <option>Private Equity</option>
                      <option>Commodities</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Valuation (USD)</label>
                  <input 
                    type="number" 
                    value={formData.valuation}
                    onChange={e => setFormData({...formData, valuation: e.target.value})}
                    placeholder="0.00"
                    className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl p-3 text-sm text-zinc-300 focus:outline-none focus:border-emerald-500/50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Description</label>
                  <textarea 
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    placeholder="Provide details about the asset's location, history, and yield potential..."
                    className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl p-3 text-sm text-zinc-300 focus:outline-none focus:border-emerald-500/50 h-24 resize-none"
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="bg-emerald-500/5 border border-emerald-500/20 p-4 rounded-2xl flex gap-4">
                  <Shield className="text-emerald-500 shrink-0" size={24} />
                  <div>
                    <h4 className="text-sm font-medium text-emerald-500">AI Analysis Complete</h4>
                    <p className="text-xs text-zinc-400 mt-1">Our AI has reviewed your asset details against current market data and legal frameworks.</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#1a1a1a] p-4 rounded-2xl border border-[#2a2a2a]">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="text-emerald-500" size={16} />
                      <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Liquidity Score</span>
                    </div>
                    <div className="text-2xl font-medium text-white">82/100</div>
                    <p className="text-[10px] text-zinc-500 mt-1">High demand for {formData.type} in current market.</p>
                  </div>
                  <div className="bg-[#1a1a1a] p-4 rounded-2xl border border-[#2a2a2a]">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="text-orange-500" size={16} />
                      <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Risk Profile</span>
                    </div>
                    <div className="text-2xl font-medium text-white">Moderate</div>
                    <p className="text-[10px] text-zinc-500 mt-1">Regulatory clarity pending in {formData.jurisdiction}.</p>
                  </div>
                </div>

                <div className="p-4 bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a]">
                  <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">AI Recommendations</h4>
                  <ul className="space-y-2">
                    {[
                      "Structure as a Reg D 506(c) offering for US investors.",
                      "Implement a 12-month lock-up period to stabilize initial liquidity.",
                      "Integrate with Chainlink Proof of Reserve for valuation transparency."
                    ].map((rec, i) => (
                      <li key={i} className="flex gap-2 text-xs text-zinc-400">
                        <div className="w-1 h-1 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-6">
                <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-500">
                  <CheckCircle2 size={48} />
                </div>
                <div>
                  <h3 className="text-xl font-medium text-white">Ready for Tokenization</h3>
                  <p className="text-zinc-500 text-sm mt-2 max-w-sm mx-auto">
                    Your asset has passed preliminary AI screening. Proceed to legal document generation and smart contract deployment.
                  </p>
                </div>
                <div className="w-full max-w-sm p-4 bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] text-left">
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-zinc-500">Estimated Tokens</span>
                    <span className="text-white font-mono">{(Number(formData.valuation) / 100).toLocaleString()} TOKENS</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-zinc-500">Initial Price</span>
                    <span className="text-white font-mono">$100.00 / TOKEN</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 flex justify-between items-center">
            <button 
              onClick={() => step > 1 ? setStep(step - 1) : onClose()}
              className="text-sm text-zinc-500 hover:text-white transition-colors"
            >
              {step === 1 ? 'Cancel' : 'Back'}
            </button>
            <button 
              onClick={handleNext}
              disabled={isAnalyzing || (step === 1 && !formData.name)}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-2.5 rounded-xl text-sm font-medium transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-2 min-w-[140px] justify-center"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Analyzing...
                </>
              ) : (
                step === 3 ? 'Confirm & Deploy' : 'Continue'
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
