import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileText, CheckCircle, TrendingUp } from 'lucide-react';
import Button from '@/components/Button';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Tableau de bord</h1>
          <p className="text-slate-600">Gérez vos appels d'offres en toute simplicité</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-blue-500">
            <div className="flex items-center justify-between mb-4">
              <FileText className="w-8 h-8 text-blue-600" />
              <span className="text-3xl font-bold text-slate-800">12</span>
            </div>
            <h3 className="font-semibold text-slate-700">Dossiers actifs</h3>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-green-500">
            <div className="flex items-center justify-between mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
              <span className="text-3xl font-bold text-slate-800">8</span>
            </div>
            <h3 className="font-semibold text-slate-700">Offres générées</h3>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-purple-500">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-8 h-8 text-purple-600" />
              <span className="text-3xl font-bold text-slate-800">85%</span>
            </div>
            <h3 className="font-semibold text-slate-700">Taux de succès</h3>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Importer un nouveau DAO</h2>
          
          <div 
            onClick={() => navigate('/upload')}
            className="border-4 border-dashed border-slate-300 rounded-2xl p-12 text-center hover:border-blue-400 transition-all duration-300 group cursor-pointer"
          >
            <div className="inline-block p-4 bg-blue-50 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
              <Upload className="w-12 h-12 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">
              Glissez-déposez votre DAO ici
            </h3>
            <p className="text-slate-600 mb-4">ou cliquez pour parcourir vos fichiers</p>
            <p className="text-sm text-slate-500">Formats acceptés : PDF, Word, ZIP (max 50 Mo)</p>
            
            <Button className="mt-6">
              Parcourir les fichiers
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;