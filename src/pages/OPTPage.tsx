import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import PageHeader from '@/components/Pageheader';
import Card from '@/components/Card';
import Button from '@/components/Button';

const OTPPage: React.FC = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      
      // Auto-focus next input
      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/sector');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md animate-slide-up">
        <PageHeader 
          icon={ShieldCheck}
          iconColor="from-green-500 to-emerald-600"
          title="Vérification"
          subtitle="Code envoyé au +225 XX XX XX XX XX"
        />
        
        <Card gradient>
          <h2 className="text-xl font-semibold text-slate-800 mb-6 text-center">
            Entrez le code OTP
          </h2>
          
          <form onSubmit={handleSubmit}>
            <div className="flex gap-3 justify-center mb-6">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  className="w-14 h-14 text-center text-2xl font-bold border-2 border-slate-300 rounded-xl focus:border-blue-500 focus:outline-none transition-all duration-300 font-mono"
                />
              ))}
            </div>
            
            <Button type="submit" fullWidth>
              Valider
            </Button>
          </form>
          
          <div className="mt-4 text-center">
            <button className="text-slate-600 text-sm hover:text-blue-600 transition-colors">
              Renvoyer le code
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default OTPPage;