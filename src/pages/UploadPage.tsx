import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader, CheckCircle } from 'lucide-react';

const UploadPage: React.FC = () => {
  const navigate = useNavigate();
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => navigate('/analysis'), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 100);
    
    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-blue-50 rounded-2xl mb-4">
              <Loader className="w-12 h-12 text-blue-600 animate-spin" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Analyse en cours...</h2>
            <p className="text-slate-600">Extraction des critères du DAO</p>
          </div>
          
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-600 font-medium">Fichier : DAO_Projet_Route_2024.pdf</span>
              <span className="text-blue-600 font-bold font-mono">{uploadProgress}%</span>
            </div>
            <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 ease-out"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
          
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3 text-slate-700">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>Téléversement réussi</span>
            </div>
            <div className="flex items-center gap-3 text-slate-700">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>Extraction du texte</span>
            </div>
            <div className="flex items-center gap-3 text-slate-700">
              {uploadProgress >= 70 ? (
                <CheckCircle className="w-5 h-5 text-green-500" />
              ) : (
                <Loader className="w-5 h-5 text-blue-500 animate-spin" />
              )}
              <span>Analyse IA des critères</span>
            </div>
            <div className="flex items-center gap-3 text-slate-400">
              <div className="w-5 h-5 border-2 border-slate-300 rounded-full" />
              <span>Génération de la checklist</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadPage;