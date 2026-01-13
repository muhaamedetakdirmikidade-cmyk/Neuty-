
import React, { useState } from 'react';
import { Sparkles, Send, Loader2, Bot } from 'lucide-react';
import { getFashionAdvice } from '../services/geminiService';
import { PRODUCTS } from '../constants';

export const AIStylist: React.FC = () => {
  const [input, setInput] = useState('');
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleConsult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    // Atualizado para usar Mzn na string de informações de produtos
    const productsInfo = PRODUCTS.map(p => `${p.name} (Mzn ${p.price.toFixed(2)}) - ${p.category}`).join(', ');
    const res = await getFashionAdvice(input, productsInfo);
    setAdvice(res);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Bot size={120} />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-white/20 p-2 rounded-lg">
              <Sparkles className="text-yellow-300" />
            </div>
            <h2 className="text-3xl font-bold">B-S32 AI Stylist</h2>
          </div>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl">
            Sua consultoria de moda personalizada. Diga-nos para qual ocasião você precisa de um look ou peça dicas de estilo baseadas em nosso catálogo.
          </p>

          <form onSubmit={handleConsult} className="flex gap-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ex: 'Sugira um look elegante para um casamento na praia' ou 'Como combinar o Blazer Navy?'"
              className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/40 transition-all"
            />
            <button
              disabled={loading}
              className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold hover:bg-blue-50 transition-colors flex items-center space-x-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Send size={20} />}
              <span>Consultar</span>
            </button>
          </form>
        </div>
      </div>

      {advice && (
        <div className="mt-8 bg-white rounded-3xl p-8 border border-gray-100 shadow-xl animate-in fade-in slide-in-from-bottom-4">
          <div className="flex items-start space-x-4">
            <div className="bg-blue-100 p-3 rounded-full text-blue-600">
              <Bot size={24} />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-4 text-gray-800 uppercase tracking-tight">Recomendação do Stylist</h3>
              <div className="prose prose-blue max-w-none text-gray-600 leading-relaxed whitespace-pre-wrap">
                {advice}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Look para Jantar", prompt: "O que vestir em um jantar romântico?" },
          { title: "Estilo Casual", prompt: "Como montar um look casual estiloso?" },
          { title: "Dicas de Cor", prompt: "Quais cores combinam com verde oliva?" }
        ].map((item, idx) => (
          <button
            key={idx}
            onClick={() => setInput(item.prompt)}
            className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50/50 transition-all text-left group"
          >
            <h4 className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors">{item.title}</h4>
            <p className="text-sm text-gray-500 mt-1">{item.prompt}</p>
          </button>
        ))}
      </div>
    </div>
  );
};
