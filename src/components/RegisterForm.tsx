import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { PROVINCES_ANGOLA, UNIVERSITIES_ANGOLA } from '../constants';
import { X, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

interface RegisterFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function RegisterForm({ onClose, onSuccess }: RegisterFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    province: '',
    institution: '',
    customInstitution: '',
    course: '',
    year: '1',
    password: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // 1. Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        formData.email, 
        formData.password
      );
      const user = userCredential.user;

      // 2. Save additional data to Firestore
      const finalInstitution = formData.institution === 'Outra' ? formData.customInstitution : formData.institution;

      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        displayName: formData.fullName,
        email: formData.email,
        province: formData.province,
        university: finalInstitution,
        course: formData.course,
        year: parseInt(formData.year),
        createdAt: serverTimestamp()
      });

      onSuccess();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Erro ao criar conta. Tenta novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-[32px] border border-stone-200 overflow-hidden shadow-2xl">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-black text-stone-900">
              Criar <span className="text-red-600">Conta</span>
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full text-stone-400">
              <X className="w-6 h-6" />
            </button>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-widest">Nome Completo</label>
                <input 
                  required
                  type="text"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-stone-900 focus:border-yellow-500 outline-none transition-colors"
                  placeholder="Ex: Manuel dos Santos"
                  value={formData.fullName}
                  onChange={e => setFormData({...formData, fullName: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-widest">E-mail</label>
                <input 
                  required
                  type="email"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-stone-900 focus:border-yellow-500 outline-none transition-colors"
                  placeholder="teu@email.com"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-widest">Província</label>
                <select 
                  required
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-stone-900 focus:border-yellow-500 outline-none transition-colors appearance-none"
                  value={formData.province}
                  onChange={e => setFormData({...formData, province: e.target.value})}
                >
                  <option value="">Seleciona...</option>
                  {PROVINCES_ANGOLA.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-widest">Instituição</label>
                <select 
                  required
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-stone-900 focus:border-yellow-500 outline-none transition-colors appearance-none"
                  value={formData.institution}
                  onChange={e => setFormData({...formData, institution: e.target.value})}
                >
                  <option value="">Seleciona...</option>
                  {UNIVERSITIES_ANGOLA.map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
            </div>

            {formData.institution === 'Outra' && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-2"
              >
                <label className="text-xs font-bold text-stone-500 uppercase tracking-widest">Nome da Instituição</label>
                <input 
                  required
                  type="text"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-stone-900 focus:border-yellow-500 outline-none transition-colors"
                  placeholder="Escreve o nome da tua instituição"
                  value={formData.customInstitution}
                  onChange={e => setFormData({...formData, customInstitution: e.target.value})}
                />
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-widest">Curso</label>
                <input 
                  required
                  type="text"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-stone-900 focus:border-yellow-500 outline-none transition-colors"
                  placeholder="Ex: Engenharia Informática"
                  value={formData.course}
                  onChange={e => setFormData({...formData, course: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-widest">Ano Curricular</label>
                <select 
                  required
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-stone-900 focus:border-yellow-500 outline-none transition-colors appearance-none"
                  value={formData.year}
                  onChange={e => setFormData({...formData, year: e.target.value})}
                >
                  {[1,2,3,4,5].map(y => <option key={y} value={y}>{y}º Ano</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-stone-500 uppercase tracking-widest">Senha Segura</label>
              <input 
                required
                type="password"
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-stone-900 focus:border-yellow-500 outline-none transition-colors"
                placeholder="Mínimo 6 caracteres"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
              />
            </div>

            <button 
              disabled={loading}
              type="submit"
              className="w-full py-4 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-bold text-lg shadow-xl shadow-red-600/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Criar Conta'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
