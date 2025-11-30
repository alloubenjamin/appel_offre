import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Check } from 'lucide-react';
import Button from '@/components/Button';

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const [profileStep, setProfileStep] = useState(1);

interface StepType {
  title: string;
  fields: string[];
}

const steps: StepType[] = [
  {
    title: 'Documents administratifs',
    fields: ['RCCM', 'DFE', 'CNPS', 'Quitus fiscal/CNPS']
  },
  {
    title: 'Documents légaux',
    fields: ['Casier judiciaire', 'Attestation de non-faillite']
  },
  {
    title: 'Capacités financières',
    fields: ['ABE (Attestations + Montants)', 'Ligne de crédit / Attestation bancaire']
  },
  {
    title: 'Capacités techniques',
    fields: ['Références de projets réalisés', 'CV du personnel clé', 'Parc matériel', 'Agréments']
  }
];


  const currentStepData = steps[profileStep - 1];

  const handleNext = () => {
    if (profileStep < steps.length) {
      setProfileStep(profileStep + 1);
    } else {
      navigate('/dashboard');
    }
  };

  const handlePrevious = () => {
    if (profileStep > 1) {
      setProfileStep(profileStep - 1);
    }
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto animate-slide-up">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Profil entreprise</h1>
          <p className="text-slate-600">Complétez votre dossier pour participer aux appels d'offres</p>
        </div>
        
        {/* Stepper */}
        <div className="mb-8 bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            {steps.map((step, index) => (
              <React.Fragment key={index}>
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                    profileStep > index + 1
                      ? 'bg-green-500 text-white'
                      : profileStep === index + 1
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-200 text-slate-500'
                  }`}>
                    {profileStep > index + 1 ? <Check className="w-5 h-5" /> : index + 1}
                  </div>
                  <span className="text-xs mt-2 text-center max-w-[100px] text-slate-600 font-medium">
                    Étape {index + 1}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-1 mx-2 transition-all duration-300 ${
                    profileStep > index + 1 ? 'bg-green-500' : 'bg-slate-200'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
        
        {/* Formulaire de l'étape actuelle */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">{currentStepData.title}</h2>
          
          <div className="space-y-6">
            {currentStepData.fields.map((field, index) => (
              <div key={index} className="border-2 border-dashed border-slate-300 rounded-xl p-6 hover:border-blue-400 transition-all duration-300 group">
                <div className="flex items-center justify-between mb-3">
                  <label className="font-semibold text-slate-700">{field}</label>
                  <span className="text-xs text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                    PDF, JPG, PNG
                  </span>
                </div>
                
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors group-hover:scale-105 duration-300">
                    <Upload className="w-4 h-4" />
                    <span className="font-medium">Téléverser</span>
                  </button>
                  
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 w-0 group-hover:w-full transition-all duration-1000" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex gap-4 mt-8">
            {profileStep > 1 && (
              <Button variant="outline" onClick={handlePrevious}>
                Précédent
              </Button>
            )}
            
            <Button onClick={handleNext} fullWidth>
              {profileStep < steps.length ? 'Suivant' : 'Terminer'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;