import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  CreditCard, 
  MessageSquare, 
  TrendingUp, 
  Settings, 
  DollarSign,
  User,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  path: string;
  badge?: string;
}

// Liste des items du menu
const menuItems: MenuItem[] = [
 
//  { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/dashboard' },
  { id: 'signup', label: 'Créer un compte', icon: Settings, path: '/signup' },
  { id: 'login', label: 'connexion', icon: CreditCard, path: '/login' },
  { id: 'otp', label: 'Vérification OTP', icon: TrendingUp, path: '/otp' },
  { id: 'profil', label: 'Profil entreprise', icon: Settings, path: '/profile' },
  { id: 'secteur', label: 'Secteur activité', icon: MessageSquare, path: '/sector' },
  { id: 'import', label: 'Charger DAO', icon: Settings, path: '/dashboard' },
  //{ id: 'import', label: 'Charger DAO', icon: Settings, path: '/upload' },
  { id: 'analysis', label: 'Tester éligibilité', icon: Settings, path: '/analysis' },
  { id: 'generation', label: 'Générer dossier AO', icon: Settings, path: '/generation' },
];

const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside 
      className={`${
        isCollapsed ? 'w-20' : 'w-64'
      } h-screen bg-gradient-to-b from-blue-600 to-indigo-700 text-white transition-all duration-300 flex flex-col relative`}
    >
      {/* Logo et nom de l'app */}
      <div className="p-6 border-b border-blue-500">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
            <DollarSign className="w-6 h-6 text-blue-600" />
          </div>
          {!isCollapsed && (
            <div>
              <h2 className="font-bold text-lg">Appel Offre</h2>
              <p className="text-xs text-blue-200">24H</p>
            </div>
          )}
        </div>
      </div>

      {/* Bouton pour réduire/agrandir le sidebar */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors shadow-lg border-2 border-white z-10"
        aria-label={isCollapsed ? 'Agrandir le menu' : 'Réduire le menu'}
      >
        {isCollapsed ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <ChevronLeft className="w-4 h-4" />
        )}
      </button>

      {/* Liste des items du menu */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive ? 'bg-white/20' : 'hover:bg-white/10'
              }`
            }
            title={isCollapsed ? item.label : undefined}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {!isCollapsed && (
                <span className="flex-1">{item.label}</span>
            )}
          </NavLink>
        ))}
      </nav>

    </aside>
  );
};

export default Sidebar;