import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';


import App from './App';

import './styles/globals.css';

// Loader component pour PersistGate
const LoadingScreen: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
    <div className="text-center">
      <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mb-4" />
      <h2 className="text-xl font-semibold text-gray-800">Chargement...</h2>
      <p className="text-gray-600 mt-2">Initialisation de votre espace bancaire</p>
    </div>
  </div>
);

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Failed to find the root element');
}
ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
 
        <App />
   
  </React.StrictMode>
);