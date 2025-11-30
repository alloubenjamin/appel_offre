import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Download, Eye, FileText, ChevronRight, AlertCircle } from 'lucide-react';
import Button from '@/components/Button';

const GenerationPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <div className="inline-block p-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl mb-4">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Offres générées avec succès</h1>
          <p className="text-slate-600">Vos documents sont prêts à être téléchargés</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-blue-50 rounded-xl">
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">Offre technique</h3>
                <p className="text-slate-600 text-sm">32 pages • Dernière mise à jour</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <button className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300">
                <Download className="w-5 h-5" />
                Télécharger PDF
              </button>
              <button className="w-full flex items-center justify-center gap-2 py-3 border-2 border-blue-600 text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-300">
                <Download className="w-5 h-5" />
                Télécharger Word
              </button>
              <button className="w-full flex items-center justify-center gap-2 py-3 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-all duration-300">
                <Eye className="w-5 h-5" />
                Aperçu
              </button>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-green-50 rounded-xl">
                <FileText className="w-8 h-8 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">Offre financière</h3>
                <p className="text-slate-600 text-sm">18 pages • Dernière mise à jour</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <button className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300">
                <Download className="w-5 h-5" />
                Télécharger PDF
              </button>
              <button className="w-full flex items-center justify-center gap-2 py-3 border-2 border-green-600 text-green-600 rounded-xl font-semibold hover:bg-green-50 transition-all duration-300">
                <Download className="w-5 h-5" />
                Télécharger Word
              </button>
              <button className="w-full flex items-center justify-center gap-2 py-3 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-all duration-300">
                <Eye className="w-5 h-5" />
                Aperçu
              </button>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-200 mb-6">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-slate-800 mb-2">Prochaines étapes</h4>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-blue-600" />
                  Vérifiez attentivement les documents générés
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-blue-600" />
                  Ajoutez vos signatures et tampons officiels
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-blue-600" />
                  Déposez votre dossier avant la date limite
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <Button onClick={() => navigate('/dashboard')}>
            Retour au tableau de bord
          </Button>
        </div>
      </div>
    </div>
  );
};

export default GenerationPage;