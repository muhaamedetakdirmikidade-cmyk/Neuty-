
import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { AIStylist } from './components/AIStylist';
import { PRODUCTS } from './constants';
import { View, Product, CartItem } from './types';
// Fixed: Added missing Sparkles import from lucide-react
import { ShoppingBag, ArrowRight, Trash2, CheckCircle2, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setView] = useState<View>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1, selectedSize: product.sizes[0], selectedColor: product.colors[0] }];
    });
    // Visual feedback could be added here
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0), [cart]);

  const filteredProducts = useMemo(() => {
    if (currentView === 'men') return PRODUCTS.filter(p => p.category === 'Men');
    if (currentView === 'women') return PRODUCTS.filter(p => p.category === 'Women');
    return PRODUCTS;
  }, [currentView]);

  const handleCheckout = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      setOrderPlaced(false);
      setCart([]);
      setView('home');
    }, 3000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar currentView={currentView} setView={setView} cartCount={cart.reduce((a, b) => a + b.quantity, 0)} />

      <main className="flex-1">
        {currentView === 'home' && (
          <div>
            {/* Hero Section */}
            <div className="relative h-[85vh] bg-black">
              <img 
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000" 
                className="w-full h-full object-cover opacity-60"
                alt="B-S32 Fashion"
              />
              <div className="absolute inset-0 flex items-center justify-center text-center px-4">
                <div className="max-w-3xl">
                  <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter uppercase italic">
                    Defina Seu Próprio <span className="text-blue-500">Estilo</span>
                  </h1>
                  <p className="text-xl text-gray-200 mb-10 font-light tracking-wide">
                    Descubra a coleção que combina elegância urbana com o conforto premium da B-S32.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button 
                      onClick={() => setView('men')}
                      className="bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-blue-600 hover:text-white transition-all transform hover:scale-105"
                    >
                      Masculino
                    </button>
                    <button 
                      onClick={() => setView('women')}
                      className="bg-transparent border-2 border-white text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-black transition-all transform hover:scale-105"
                    >
                      Feminino
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="py-20 bg-gray-50">
              <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                <div>
                  <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-600">
                    <ShoppingBag size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Qualidade Premium</h3>
                  <p className="text-gray-500">Tecidos selecionados e acabamento impecável em cada peça.</p>
                </div>
                <div>
                  <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-600">
                    <Sparkles size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Estilo Exclusivo</h3>
                  <p className="text-gray-500">Designs que acompanham as tendências globais da moda.</p>
                </div>
                <div onClick={() => setView('ai-stylist')} className="cursor-pointer">
                  <div className="bg-indigo-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-indigo-600">
                    <BotIcon />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Stylist com IA</h3>
                  <p className="text-gray-500">Receba dicas personalizadas da nossa inteligência artificial.</p>
                </div>
              </div>
            </div>

            {/* Featured Section */}
            <div className="py-20 max-w-7xl mx-auto px-4">
              <div className="flex justify-between items-end mb-12">
                <div>
                  <h2 className="text-4xl font-black uppercase tracking-tighter">Tendências</h2>
                  <p className="text-gray-500 mt-2">O que há de novo na B-S32 Store</p>
                </div>
                <button 
                  onClick={() => setView('men')}
                  className="flex items-center space-x-2 text-blue-600 font-bold hover:translate-x-1 transition-transform"
                >
                  <span>Ver Todos</span>
                  <ArrowRight size={20} />
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {PRODUCTS.slice(0, 4).map(product => (
                  <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
                ))}
              </div>
            </div>
          </div>
        )}

        {(currentView === 'men' || currentView === 'women') && (
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="mb-12">
              <h2 className="text-4xl font-black uppercase italic tracking-tighter">
                Coleção {currentView === 'men' ? 'Masculina' : 'Feminina'}
              </h2>
              <div className="h-1 w-24 bg-blue-600 mt-2 rounded-full" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
              ))}
            </div>
          </div>
        )}

        {currentView === 'ai-stylist' && <AIStylist />}

        {currentView === 'cart' && (
          <div className="max-w-4xl mx-auto px-4 py-20">
            {orderPlaced ? (
              <div className="text-center py-20 bg-green-50 rounded-3xl border border-green-100">
                <div className="flex justify-center mb-6 text-green-600">
                  <CheckCircle2 size={80} />
                </div>
                <h2 className="text-3xl font-bold text-gray-800">Pedido Realizado!</h2>
                <p className="text-gray-600 mt-2">Sua moda premium B-S32 chegará em breve.</p>
              </div>
            ) : cart.length === 0 ? (
              <div className="text-center py-20 bg-gray-50 rounded-3xl border border-gray-100">
                <ShoppingBag size={64} className="mx-auto text-gray-300 mb-6" />
                <h2 className="text-2xl font-bold text-gray-500">Sua sacola está vazia</h2>
                <button 
                  onClick={() => setView('home')}
                  className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-black transition-colors"
                >
                  Começar a Comprar
                </button>
              </div>
            ) : (
              <div>
                <h2 className="text-3xl font-black uppercase tracking-tighter mb-10 italic">Minha Sacola</h2>
                <div className="space-y-6">
                  {cart.map(item => (
                    <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center bg-white p-6 rounded-2xl border border-gray-100 shadow-sm gap-6">
                      <img src={item.image} className="w-24 h-32 object-cover rounded-lg" alt={item.name} />
                      <div className="flex-1">
                        <h3 className="text-lg font-bold">{item.name}</h3>
                        <p className="text-sm text-gray-500">Tamanho: {item.selectedSize} | Cor: {item.selectedColor}</p>
                        <p className="text-blue-600 font-bold mt-1">Mzn {item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center border rounded-full px-2 py-1">
                          <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-blue-600">-</button>
                          <span className="w-8 text-center font-bold">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-blue-600">+</button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 bg-gray-50 rounded-3xl p-8 border border-gray-100">
                  <div className="flex justify-between items-center text-xl font-bold mb-8">
                    <span>Total do Pedido</span>
                    <span className="text-blue-600">Mzn {cartTotal.toFixed(2)}</span>
                  </div>
                  <button 
                    onClick={handleCheckout}
                    className="w-full bg-black text-white py-5 rounded-2xl font-bold text-lg hover:bg-blue-600 transition-all shadow-xl"
                  >
                    Finalizar Compra
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-black italic tracking-tighter mb-6">B-S32 <span className="text-blue-500">STORE</span></h2>
            <p className="text-gray-400 max-w-sm mb-6">
              Inovação em cada detalhe. Vista-se com o futuro, sinta a qualidade da moda premium urbana.
            </p>
            <div className="flex space-x-4">
              <SocialIcon color="bg-blue-600" />
              <SocialIcon color="bg-pink-600" />
              <SocialIcon color="bg-blue-400" />
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase text-sm tracking-widest text-blue-500">Navegação</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="hover:text-white cursor-pointer" onClick={() => setView('men')}>Masculino</li>
              <li className="hover:text-white cursor-pointer" onClick={() => setView('women')}>Feminino</li>
              <li className="hover:text-white cursor-pointer" onClick={() => setView('ai-stylist')}>AI Stylist</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase text-sm tracking-widest text-blue-500">Ajuda</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="hover:text-white cursor-pointer">Envio e Entrega</li>
              <li className="hover:text-white cursor-pointer">Trocas e Devoluções</li>
              <li className="hover:text-white cursor-pointer">Política de Privacidade</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 pt-16 mt-16 border-t border-white/10 text-center text-gray-500 text-sm">
          © 2024 B-S32 Store. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
};

// Helper Components
const SocialIcon = ({ color }: { color: string }) => (
  <div className={`${color} w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer shadow-lg`} />
);

const BotIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
);

export default App;
