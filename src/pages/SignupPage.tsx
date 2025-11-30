import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2 } from 'lucide-react';
import PageHeader from '@/components/Pageheader';
import Card from '@/components/Card';
import Input from '@/components/Input';
import Button from '@/components/Button';

const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    companyName: '',
    email: '',
    phone: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/otp');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md animate-slide-up">
        <PageHeader 
          icon={Building2}
          title="OffresPro"
          subtitle="Gagnez vos appels d'offres avec l'IA"
        />
        
        <Card gradient>
          <h2 className="text-2xl font-semibold text-slate-800 mb-6">Créer un compte</h2>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input 
              label="Nom de l'entreprise"
              type="text"
              placeholder="Votre entreprise SARL"
              value={formData.companyName}
              onChange={(e) => setFormData({...formData, companyName: e.target.value})}
              required
            />
            
            <Input 
              label="Email professionnel"
              type="email"
              placeholder="contact@entreprise.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
            
            <Input 
              label="Numéro WhatsApp / SMS"
              type="tel"
              placeholder="+225 XX XX XX XX XX"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              required
            />
            
            <Button type="submit" fullWidth>
              Continuer
            </Button>
          </form>
          
          <div className="mt-6 text-center">
            <p className="text-slate-600 text-sm">
              Déjà inscrit ?{' '}
              <button 
                onClick={() => navigate('/login')}
                className="text-blue-600 font-semibold hover:underline"
              >
                Se connecter
              </button>
            </p>
          </div>
        </Card>
        
        <div className="mt-6 text-center text-xs text-slate-500">
          En vous inscrivant, vous acceptez nos conditions d'utilisation
        </div>
      </div>
    </div>
  );
};

export default SignupPage;