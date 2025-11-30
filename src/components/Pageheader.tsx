import React from 'react';
import { LucideIcon } from 'lucide-react';

interface PageHeaderProps {
  icon: LucideIcon;
  iconColor?: string;
  title: string;
  subtitle: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ 
  icon: Icon, 
  iconColor = 'from-blue-600 to-purple-600',
  title, 
  subtitle 
}) => {
  return (
    <div className="text-center mb-8">
      <div className={`inline-block p-3 bg-gradient-to-br ${iconColor} rounded-2xl mb-4 animate-float`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      <h1 className="text-4xl font-bold text-slate-800 mb-2">{title}</h1>
      <p className="text-slate-600 text-lg">{subtitle}</p>
    </div>
  );
};

export default PageHeader;