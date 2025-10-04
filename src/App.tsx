import { useState } from 'react';
import { Coffee, Sparkles, ArrowLeft } from 'lucide-react';

function App() {
  const [showMessage, setShowMessage] = useState(false);
  const [forgiven, setForgiven] = useState(false);

  const handleForgive = () => {
    setForgiven(true);
  };

  const handleDontForgive = () => {
    window.location.href = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';
  };

  const handleBack = () => {
    setShowMessage(false);
    setForgiven(false);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-32 h-32 bg-pink-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-purple-500 rounded-full blur-3xl animate-pulse delay-100"></div>
        <div className="absolute top-1/2 left-1/4 w-36 h-36 bg-yellow-500 rounded-full blur-3xl animate-pulse delay-200"></div>
        <div className="absolute bottom-1/3 right-1/3 w-32 h-32 bg-blue-500 rounded-full blur-3xl animate-pulse delay-300"></div>
      </div>

      {forgiven && (
        <button
          onClick={handleBack}
          className="absolute top-6 left-6 z-20 p-3 bg-white/10 backdrop-blur-sm text-white rounded-full hover:bg-white/20 transition-all duration-300 transform hover:scale-110"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
      )}

      <div className="relative z-10 text-center max-w-2xl">
        {!showMessage ? (
          <div className="space-y-8 animate-fade-in">
            <div className="flex justify-center mb-6">
              <Coffee className="w-20 h-20 text-amber-500 animate-bounce" />
            </div>
            <button
              onClick={() => setShowMessage(true)}
              className="group relative px-12 py-6 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white text-2xl font-bold rounded-full shadow-2xl hover:shadow-pink-500/50 transform hover:scale-110 transition-all duration-300 animate-pulse"
            >
              <span className="relative z-10 flex items-center gap-3">
                <Sparkles className="w-6 h-6" />
                Click Me
                <Sparkles className="w-6 h-6" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-red-500 to-pink-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur"></div>
            </button>
          </div>
        ) : (
          <div className="space-y-8 animate-slide-up">
            <h1 className="text-7xl font-extrabold mb-6 bg-gradient-to-r from-pink-500 via-yellow-500 to-red-500 bg-clip-text text-transparent animate-gradient">
              Sorry Sammy
            </h1>

            {!forgiven ? (
              <div className="space-y-6">
                <p className="text-white text-xl mb-8 opacity-90">
                  Please forgive me...
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <button
                    onClick={handleForgive}
                    className="group relative px-8 py-4 bg-gradient-to-r from-green-400 to-emerald-500 text-white text-xl font-bold rounded-lg shadow-xl hover:shadow-green-500/50 transform hover:scale-105 transition-all duration-300"
                  >
                    <span className="flex items-center gap-2">
                      <Coffee className="w-5 h-5" />
                      I Forgive You
                    </span>
                  </button>
                  <button
                    onClick={handleDontForgive}
                    disabled
                    className="group relative px-8 py-4 bg-gradient-to-r from-gray-600 to-gray-700 text-white text-xl font-bold rounded-lg shadow-xl opacity-50 cursor-not-allowed"
                  >
                    I Don't Forgive You
                  </button>
                </div>
              </div>
            ) : (
              <div className="animate-fade-in space-y-4">
                <div className="flex justify-center mb-4">
                  <Sparkles className="w-16 h-16 text-yellow-400 animate-spin" />
                </div>
                <p className="text-5xl font-bold bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
                  Thank You Cutuu! 💕
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.6s ease-out;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }

        .delay-100 {
          animation-delay: 0.1s;
        }

        .delay-200 {
          animation-delay: 0.2s;
        }

        .delay-300 {
          animation-delay: 0.3s;
        }
      `}</style>
    </div>
  );
}

export default App;
