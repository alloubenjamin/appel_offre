import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, AlertCircle, ChevronRight, Clock, FileText } from 'lucide-react';
import Button from '@/components/Button';

const AnalysisPage: React.FC = () => {
  const navigate = useNavigate();

  const eligibilityScores = {
    technique: 8.5,
    financier: 7.0,
    abe: 9.0,
    administratif: 6.5,
    adequation: 8.0
  };

  const averageScore = Object.values(eligibilityScores).reduce((a, b) => a + b, 0) / Object.keys(eligibilityScores).length;
  const isEligible = averageScore >= 7.0;

  const labels = {
    technique: 'Capacité technique',
    financier: 'Capacité financière',
    abe: 'Attestation ABE',
    administratif: 'Documents administratifs',
    adequation: 'Adéquation au lot'
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Test d'éligibilité</h1>
          <p className="text-slate-600">Résultats de l'analyse automatisée</p>
        </div>
        
        {/* Verdict principal */}
        <div className={`mb-8 rounded-2xl p-8 shadow-2xl ${
          isEligible 
            ? 'bg-gradient-to-r from-green-500 to-emerald-600' 
            : 'bg-gradient-to-r from-red-500 to-rose-600'
        }`}>
          <div className="flex items-center justify-between text-white">
            <div className="flex items-center gap-4">
              {isEligible ? (
                <CheckCircle className="w-16 h-16" />
              ) : (
                <XCircle className="w-16 h-16" />
              )}
              <div>
                <h2 className="text-4xl font-bold mb-2">
                  {isEligible ? 'GO ✓' : 'NO GO ✗'}
                </h2>
                <p className="text-lg opacity-90">
                  {isEligible 
                    ? 'Votre entreprise est éligible pour ce marché' 
                    : 'Votre dossier présente des lacunes importantes'}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-6xl font-bold font-mono">{averageScore.toFixed(1)}</div>
              <div className="text-lg opacity-90">/ 10</div>
            </div>
          </div>
        </div>
        
        {/* Tableau de scores */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h3 className="text-2xl font-bold text-slate-800 mb-6">Scores par axe</h3>
          
          <div className="space-y-4">
            {Object.entries(eligibilityScores).map(([key, score]) => (
              <div key={key} className="border-b border-slate-200 pb-4 last:border-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-slate-700">{labels[key as keyof typeof labels]}</span>
                  <span className={`font-bold font-mono text-xl ${
                    score >= 7 ? 'text-green-600' : score >= 5 ? 'text-orange-600' : 'text-red-600'
                  }`}>
                    {score.toFixed(1)} / 10
                  </span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${
                      score >= 7 
                        ? 'bg-gradient-to-r from-green-400 to-green-600' 
                        : score >= 5 
                        ? 'bg-gradient-to-r from-orange-400 to-orange-600' 
                        : 'bg-gradient-to-r from-red-400 to-red-600'
                    }`}
                    style={{ width: `${score * 10}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Recommandations */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h3 className="text-2xl font-bold text-slate-800 mb-6">Recommandations</h3>
          
          <div className="space-y-4">
            <div className="flex gap-4 p-4 bg-orange-50 border-l-4 border-orange-500 rounded-lg">
              <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-slate-800 mb-1">Documents administratifs incomplets</h4>
                <p className="text-slate-600 text-sm">
                  Il manque votre DFE à jour. Vous pouvez utiliser une attestation bancaire comme alternative.
                </p>
                <button className="mt-2 text-blue-600 text-sm font-semibold hover:underline">
                  Plan B : Attestation bancaire →
                </button>
              </div>
            </div>
            
            <div className="flex gap-4 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-lg">
              <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-slate-800 mb-1">Optimisation possible</h4>
                <p className="text-slate-600 text-sm">
                  Ajoutez 2 références supplémentaires pour augmenter votre score technique à 9/10.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Choix du mode */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-slate-200 hover:border-blue-500 transition-all duration-300 cursor-pointer hover:scale-105">
            <div className="text-center">
              <div className="inline-block p-3 bg-blue-50 rounded-xl mb-4">
                <CheckCircle className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="font-bold text-slate-800 text-lg mb-2">Test seul</h4>
              <div className="text-3xl font-bold text-blue-600 mb-2 font-mono">5 000 F</div>
              <p className="text-slate-600 text-sm mb-4">Verdict GO/NO GO uniquement</p>
              <button className="w-full py-2 bg-blue-50 text-blue-600 rounded-lg font-semibold hover:bg-blue-100 transition-colors">
                Choisir
              </button>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-6 shadow-2xl scale-105 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-yellow-400 text-slate-900 px-3 py-1 text-xs font-bold rounded-bl-lg">
              RECOMMANDÉ
            </div>
            <div className="text-center text-white">
              <div className="inline-block p-3 bg-white/20 rounded-xl mb-4">
                <FileText className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-lg mb-2">Montage complet</h4>
              <div className="text-3xl font-bold mb-2 font-mono">50 000 F</div>
              <p className="text-sm mb-4 opacity-90">par lot</p>
              <Button 
                onClick={() => navigate('/generation')}
                variant="secondary"
                fullWidth
              >
                Démarrer
              </Button>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-slate-200 hover:border-purple-500 transition-all duration-300 cursor-pointer hover:scale-105">
            <div className="text-center">
              <div className="inline-block p-3 bg-purple-50 rounded-xl mb-4">
                <Clock className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="font-bold text-slate-800 text-lg mb-2">Express 24h</h4>
              <div className="text-3xl font-bold text-purple-600 mb-2 font-mono">+15 000 F</div>
              <p className="text-slate-600 text-sm mb-4">Livraison garantie en 24h</p>
              <button className="w-full py-2 bg-purple-50 text-purple-600 rounded-lg font-semibold hover:bg-purple-100 transition-colors">
                Ajouter
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisPage;