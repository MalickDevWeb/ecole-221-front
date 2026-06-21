import React, { useState } from 'react';
import { useLogin } from '../../hooks/useLogin';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const { executer, etat, erreur } = useLogin();
  const loading = etat === 'CHARGEMENT';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    executer({ email, motDePasse: password });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {erreur && (
        <div className="p-3 text-sm text-red-600 bg-red-50 rounded-lg border border-red-200">
          {erreur}
        </div>
      )}

      {/* Email Field */}
      <div className="space-y-2">
        <label className="font-label-md text-label-md text-on-surface block" htmlFor="email">
          Adresse e-mail <span className="text-brand-red-deep">*</span>
        </label>
        <div className="relative group">
          <span translate="no" className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-secondary opacity-60">mail</span>
          <input
            className="w-full h-12 pl-12 pr-4 bg-white border border-neutral-gray-200 rounded-2xl font-body-md text-body-md focus:border-brand-red-deep focus:ring-0 transition-all outline-none"
            id="email"
            name="email"
            placeholder="prenom.nom@ecole221.sn"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>

      {/* Password Field */}
      <div className="space-y-2">
        <label className="font-label-md text-label-md text-on-surface block" htmlFor="password">
          Mot de passe <span className="text-brand-red-deep">*</span>
        </label>
        <div className="relative group">
          <span translate="no" className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-secondary opacity-60">lock</span>
          <input
            className="w-full h-12 pl-12 pr-12 bg-white border border-neutral-gray-200 rounded-2xl font-body-md text-body-md focus:border-brand-red-deep focus:ring-0 transition-all outline-none"
            id="password"
            name="password"
            placeholder="Votre mot de passe"
            required
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary opacity-60 hover:opacity-100 transition-opacity"
            type="button"
            onClick={() => setShowPassword(!showPassword)}
          >
            <span translate="no" className="material-symbols-outlined text-[20px]">{showPassword ? 'visibility_off' : 'visibility'}</span>
          </button>
        </div>
      </div>

      {/* Submit Button */}
      <button
        className="w-full h-12 mt-4 bg-brand-red-deep text-white font-title-lg text-[16px] rounded-full shadow-sm hover:bg-surface-tint transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        type="submit"
        disabled={loading}
      >
        <span>{loading ? 'Connexion...' : 'Se connecter'}</span>
      </button>

      {/* Form Footer Links */}
      <div className="flex justify-between items-center pt-2">
        <div className="flex items-center gap-1 text-success-green font-body-md text-xs">
          <span translate="no" className="material-symbols-outlined text-[16px]">verified_user</span>
          <span>Connexion sécurisée</span>
        </div>
        <a className="font-body-md text-xs text-secondary hover:text-brand-red-deep hover:underline" href="#">
          Mot de passe oublié ?
        </a>
      </div>
    </form>
  );
}
