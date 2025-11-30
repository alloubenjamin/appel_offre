import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2 } from 'lucide-react';
import PageHeader from '@/components/Pageheader';
import Card from '@/components/Card';
import Input from '@/components/Input';
import Button from '@/components/Button';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md animate-slide-up">
        <PageHeader 
          icon={Building2}
          title="OffresPro"
          subtitle="Bon retour parmi nous"
        />
        
        <Card gradient>
          <h2 className="text-2xl font-semibold text-slate-800 mb-6">Connexion</h2>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input 
              label="Email"
              type="email"
              placeholder="contact@entreprise.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
            
            <Input 
              label="Mot de passe"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
            
            <Button type="submit" fullWidth>
              Se connecter
            </Button>
          </form>
          
          <div className="mt-6 text-center">
            <button className="text-blue-600 text-sm font-semibold hover:underline mb-4">
              Mot de passe oublié ?
            </button>
            <p className="text-slate-600 text-sm">
              Pas encore de compte ?{' '}
              <button 
                onClick={() => navigate('/signup')}
                className="text-blue-600 font-semibold hover:underline"
              >
                S'inscrire
              </button>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;