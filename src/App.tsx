/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  BookOpen, 
  Users, 
  Sparkles, 
  ChevronRight, 
  Library, 
  Globe,
  Menu,
  X,
  LogIn,
  ArrowRight
} from 'lucide-react';
import { auth, signInWithGoogle, logout } from './firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { subscribeToIncomingRequests, respondToFriendRequest } from './services/friendService';
import Logo from './components/Logo';
import RegisterForm from './components/RegisterForm';

const COLORS = {
  primary: 'text-yellow-500',
  primaryBg: 'bg-yellow-500',
  secondary: 'text-red-600',
  secondaryBg: 'bg-red-600',
  accent: 'text-white',
  surface: 'bg-stone-50',
  ink: 'text-stone-900'
};

export default function App() {
  const [user, loading] = useAuthState(auth);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [pendingRequests, setPendingRequests] = useState<any[]>([]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (user) {
      const unsubscribe = subscribeToIncomingRequests((requests) => {
        setPendingRequests(requests);
      });
      return () => unsubscribe();
    }
  }, [user]);

  return (
    <div className={`min-h-screen ${COLORS.surface} ${COLORS.ink} font-sans selection:bg-yellow-500/30`}>
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md border-b border-stone-200 py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Logo className="w-10 h-10" />
            <h1 className="text-2xl font-black tracking-tighter">
              KIMBO <span className="text-red-600">ACADÉMICO</span>
            </h1>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#explorar" className="text-sm font-bold hover:text-yellow-500 transition-colors uppercase tracking-widest text-stone-600">Explorar</a>
            <a href="#biblioteca" className="text-sm font-bold hover:text-yellow-500 transition-colors uppercase tracking-widest text-stone-600">Biblioteca</a>
            {user ? (
              <div className="flex items-center gap-4">
                {pendingRequests.length > 0 && (
                  <div className="relative cursor-pointer">
                    <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-600 text-white text-[10px] flex items-center justify-center rounded-full animate-pulse font-bold">
                      {pendingRequests.length}
                    </span>
                    <Users className="w-5 h-5 text-yellow-500" />
                  </div>
                )}
                <img src={user.photoURL || ''} alt="Profile" className="w-8 h-8 rounded-full border-2 border-red-600" referrerPolicy="no-referrer" />
                <button onClick={logout} className="text-sm font-bold text-stone-400 hover:text-stone-900 uppercase tracking-widest">Sair</button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setShowRegister(true)}
                  className="text-sm font-bold text-stone-600 hover:text-yellow-500 uppercase tracking-widest"
                >
                  Registar
                </button>
                <button 
                  onClick={signInWithGoogle}
                  className={`flex items-center gap-2 px-6 py-2.5 ${COLORS.secondaryBg} text-white rounded-xl text-sm font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 uppercase tracking-widest`}
                >
                  Entrar
                </button>
              </div>
            )}
          </div>

          <button className="md:hidden text-stone-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[100] bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8 text-center">
              <a href="#explorar" onClick={() => setIsMenuOpen(false)} className="text-3xl font-black uppercase tracking-tighter text-stone-900">Explorar</a>
              <a href="#biblioteca" onClick={() => setIsMenuOpen(false)} className="text-3xl font-black uppercase tracking-tighter text-stone-900">Biblioteca</a>
              {!user && (
                <div className="flex flex-col gap-4">
                  <button 
                    onClick={() => { setShowRegister(true); setIsMenuOpen(false); }}
                    className={`w-full py-4 bg-stone-900 text-white rounded-2xl text-xl font-black uppercase`}
                  >
                    Criar Conta
                  </button>
                  <button 
                    onClick={() => { signInWithGoogle(); setIsMenuOpen(false); }}
                    className={`w-full py-4 ${COLORS.secondaryBg} text-white rounded-2xl text-xl font-black uppercase`}
                  >
                    Entrar
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Register Modal */}
      {showRegister && (
        <RegisterForm 
          onClose={() => setShowRegister(false)} 
          onSuccess={() => {
            setShowRegister(false);
          }}
        />
      )}

      {/* Hero Section */}
      <header className="relative pt-40 pb-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-600 text-xs font-black uppercase tracking-[0.2em] mb-8">
              <Sparkles className="w-3 h-3" />
              Unidos pelo Conhecimento
            </div>
            
            <h2 className="text-6xl md:text-8xl font-black leading-[0.85] mb-8 tracking-tighter text-stone-900">
              A tua <span className="text-yellow-500">Muxila</span> Académica Digital.
            </h2>
            
            <p className="text-xl text-stone-600 max-w-2xl mb-12 leading-relaxed">
              Conecta-te com colegas da tua instituição, encontra mentores de classes acima e acede a bibliotecas em toda Angola.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <button 
                onClick={() => setShowRegister(true)}
                className="bg-yellow-500 text-black px-10 py-4 rounded-2xl font-black text-lg hover:bg-yellow-400 transition-all shadow-xl shadow-yellow-500/20 flex items-center justify-center gap-2 uppercase tracking-tight"
              >
                Criar Grupo de Estudo
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="border-2 border-stone-200 px-10 py-4 rounded-2xl font-black text-lg hover:bg-stone-900 hover:text-white transition-all uppercase tracking-tight text-stone-900">
                Procurar Alunos
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] md:aspect-square rounded-[40px] overflow-hidden shadow-2xl border-8 border-white rotate-2">
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000" 
                alt="Estudantes Negros em Angola" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-red-600 rounded-full -z-10 blur-2xl opacity-20" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-yellow-500 rounded-full -z-10 blur-2xl opacity-20" />
          </motion.div>
        </div>
      </header>

      {/* Features Grid */}
      <section id="explorar" className="py-24 bg-stone-100/50 px-6 border-y border-stone-200">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Comunidade Local",
              desc: "Encontra 'Muxilas' da tua faculdade ou instituto médio em Luanda, Benguela, Huambo e mais.",
              border: "border-yellow-500",
              icon: <Globe className="w-6 h-6 text-yellow-500" />
            },
            {
              title: "Mentoria de Elite",
              desc: "Recebe ajuda direta de alunos de anos avançados que já dominaram as cadeiras que estás a fazer.",
              border: "border-red-600",
              icon: <Users className="w-6 h-6 text-red-600" />
            },
            {
              title: "IA Angolana",
              desc: "Uma inteligência que entende o currículo do teu curso e sugere os melhores temas para estudar.",
              border: "border-stone-900",
              icon: <Sparkles className="w-6 h-6 text-stone-900" />
            }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-10 bg-white rounded-[32px] border-t-4 ${feature.border} border-x border-b border-stone-200 hover:shadow-xl transition-all`}
            >
              <div className="mb-6">{feature.icon}</div>
              <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter text-stone-900">{feature.title}</h3>
              <p className="text-stone-500 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pending Requests Notification (Demo) */}
      {user && pendingRequests.length > 0 && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-[32px] shadow-2xl border border-yellow-500/30 backdrop-blur-xl"
          >
            <h4 className="text-lg font-black mb-4 flex items-center gap-2 text-yellow-600">
              <Users className="w-5 h-5" />
              Novas Solicitações
            </h4>
            <div className="space-y-4">
              {pendingRequests.map((req) => (
                <div key={req.id} className="flex items-center justify-between gap-4 p-4 bg-stone-50 rounded-2xl border border-stone-200">
                  <span className="text-sm font-bold truncate text-stone-900">Muxila ID: {req.fromId.slice(0, 6)}...</span>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => respondToFriendRequest(req.id, 'accepted')}
                      className="px-3 py-2 bg-red-600 text-white text-xs font-black rounded-xl hover:bg-red-700 uppercase"
                    >
                      Aceitar
                    </button>
                    <button 
                      onClick={() => respondToFriendRequest(req.id, 'declined')}
                      className="px-3 py-2 bg-stone-200 text-stone-600 text-xs font-black rounded-xl hover:bg-stone-300 uppercase"
                    >
                      Recusar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-stone-900 py-16 px-6 text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <Logo className="w-8 h-8" />
            <span className="text-xl font-black tracking-tighter">KIMBO ACADÉMICO</span>
          </div>
          <p className="text-stone-500 text-sm font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} — Feito para Angola.
          </p>
          <div className="flex gap-6">
            <Globe className="w-5 h-5 text-stone-500 hover:text-yellow-500 cursor-pointer" />
            <Users className="w-5 h-5 text-stone-500 hover:text-red-600 cursor-pointer" />
          </div>
        </div>
      </footer>
    </div>
  );
}
