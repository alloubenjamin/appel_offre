import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import Button from '@/components/Button';

const SectorPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedSector, setSelectedSector] = useState<string>('');

  const sectors = [
    { id: 'btp', name: 'BTP', icon: '🏗️', desc: 'Bâtiment & Travaux Publics' },
    { id: 'fournitures', name: 'Fournitures', icon: '📦', desc: 'Fournitures & Équipements' },
    { id: 'services', name: 'Services', icon: '⚙️', desc: 'Prestations de services' }
  ];

  const handleContinue = () => {
    if (selectedSector) {
      navigate('/profile');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-2xl animate-slide-up">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Votre secteur d'activité</h1>
          <p className="text-slate-600">Sélectionnez votre filière principale</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {sectors.map((sector) => (
            <button
              key={sector.id}
              onClick={() => setSelectedSector(sector.id)}
              className={`p-6 rounded-2xl border-2 transition-all duration-300 ${
                selectedSector === sector.id
                  ? 'border-blue-500 bg-blue-50 shadow-lg scale-105'
                  : 'border-slate-200 bg-white hover:border-blue-300 hover:shadow-md'
              }`}
            >
              <div className="text-5xl mb-3">{sector.icon}</div>
              <h3 className="font-bold text-slate-800 text-lg mb-1">{sector.name}</h3>
              <p className="text-slate-600 text-sm">{sector.desc}</p>
              {selectedSector === sector.id && (
                <div className="mt-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 mx-auto" />
                </div>
              )}
            </button>
          ))}
        </div>
        
        <Button 
          onClick={handleContinue}
          disabled={!selectedSector}
          fullWidth
        >
          Continuer
        </Button>
      </div>
    </div>
  );
};

export default SectorPage;