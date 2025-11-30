import React from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Bell, User } from 'lucide-react';

// Map des routes vers les titres (dynamique selon la page)
const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/': { 
    title: 'Tableau de bord', 
    subtitle: 'Bienvenue, voici votre résumé financier' 
  },
  '/dashboard': { 
    title: 'Tableau de bord', 
    subtitle: 'Bienvenue, voici votre résumé financier' 
  },
  '/accounts': { 
    title: 'Mes Comptes', 
    subtitle: 'Gérez vos comptes bancaires' 
  },
  '/creditanalysis': { 
    title: 'Analyse de Crédit', 
    subtitle: 'Évaluation de votre solvabilité' 
  },
  '/chatbotia': { 
    title: 'Chatbot IA', 
    subtitle: 'Assistant financier intelligent' 
  },
  '/settings': { 
    title: 'Paramètres', 
    subtitle: 'Configuration de votre compte' 
  },
};

const Topbar: React.FC = () => {
  const location = useLocation();
  
  // Récupérer le titre basé sur la route actuelle
  const pageInfo = pageTitles[location.pathname] || { 
    title: 'Page', 
    subtitle: '' 
  };

  return (
    <header className="bg-white border-b border-gray-200 px-8 py-4 flex-shrink-0 shadow-sm">
      <div className="flex items-center justify-between">
        {/* Titre de la page (change automatiquement selon la route) */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {pageInfo.title}
          </h1>
          {pageInfo.subtitle && (
            <p className="text-gray-500 text-sm mt-1">
              {pageInfo.subtitle}
            </p>
          )}
        </div>

        {/* Actions à droite (Search + Notifications + Profil) */}
        <div className="flex items-center space-x-4">
          {/* Barre de recherche */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64 transition-all"
            />
          </div>
          {/* Bouton profil utilisateur */}
          <button className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div className="text-left hidden md:block">
              <p className="text-sm font-medium text-gray-900">Benjmain Allou</p>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Topbar;