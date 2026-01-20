import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { PaymentHistory } from './components/PaymentHistory';
import { Profile } from './components/Profile';
import { AdminDashboard } from './components/AdminDashboard';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { Button } from './components/ui/button';
import { Home, History, User, Settings, Menu, LogOut } from 'lucide-react';
import { Toaster } from './components/ui/sonner';
import { motion } from 'motion/react';
import { toast } from 'sonner';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState<'login' | 'register'>('login');
  const [userRole, setUserRole] = useState<'user' | 'admin'>('user');
  const [activeView, setActiveView] = useState<'home' | 'history' | 'profile'>('home');

  const handleLogin = (role: 'user' | 'admin') => {
    setUserRole(role);
    setIsAuthenticated(true);
  };

  const handleRegister = () => {
    setAuthView('login');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveView('home');
    toast.info('Anda telah logout');
  };

  // Show login/register screen if not authenticated
  if (!isAuthenticated) {
    if (authView === 'login') {
      return (
        <>
          <Login
            onLogin={handleLogin}
            onSwitchToRegister={() => setAuthView('register')}
          />
          <Toaster />
        </>
      );
    } else {
      return (
        <>
          <Register
            onRegister={handleRegister}
            onSwitchToLogin={() => setAuthView('login')}
          />
          <Toaster />
        </>
      );
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg sticky top-0 z-40"
      >
        <div className="max-w-screen-sm mx-auto px-4 py-5">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                Iuran Sampah Desa
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-green-100 mt-1"
              >
                Desa Pacul Kec.Talang Kab.Tegal
              </motion.p>
            </div>
            
            {/* Logout Button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-white hover:bg-green-800"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-screen-sm mx-auto px-4 py-5 pb-24">
        {userRole === 'admin' ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <AdminDashboard />
          </motion.div>
        ) : (
          <>
            {activeView === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Dashboard />
              </motion.div>
            )}
            
            {activeView === 'history' && (
              <motion.div
                key="history"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <PaymentHistory />
              </motion.div>
            )}
            
            {activeView === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Profile />
              </motion.div>
            )}
          </>
        )}
      </main>

      {/* Bottom Navigation - iOS Style */}
      {userRole === 'user' && (
        <motion.nav
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.5 }}
          className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-200 shadow-lg z-50 pb-safe"
          style={{
            paddingBottom: 'max(env(safe-area-inset-bottom), 1rem)',
          }}
        >
          <div className="max-w-screen-sm mx-auto grid grid-cols-3 px-4 pt-2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setActiveView('home')}
              className={`flex flex-col items-center justify-center gap-1 py-2 transition-all ${
                activeView === 'home' 
                  ? 'text-green-600' 
                  : 'text-slate-500'
              }`}
            >
              <motion.div
                animate={activeView === 'home' ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 0.3 }}
              >
                <Home className={`w-6 h-6 ${activeView === 'home' ? 'fill-green-600' : ''}`} />
              </motion.div>
              <span className={`text-xs ${activeView === 'home' ? 'font-semibold' : ''}`}>Beranda</span>
              {activeView === 'home' && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-green-600 rounded-full"
                />
              )}
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setActiveView('history')}
              className={`flex flex-col items-center justify-center gap-1 py-2 transition-all relative ${
                activeView === 'history' 
                  ? 'text-green-600' 
                  : 'text-slate-500'
              }`}
            >
              <motion.div
                animate={activeView === 'history' ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 0.3 }}
              >
                <History className={`w-6 h-6 ${activeView === 'history' ? 'fill-green-600' : ''}`} />
              </motion.div>
              <span className={`text-xs ${activeView === 'history' ? 'font-semibold' : ''}`}>Riwayat</span>
              {activeView === 'history' && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-green-600 rounded-full"
                />
              )}
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setActiveView('profile')}
              className={`flex flex-col items-center justify-center gap-1 py-2 transition-all relative ${
                activeView === 'profile' 
                  ? 'text-green-600' 
                  : 'text-slate-500'
              }`}
            >
              <motion.div
                animate={activeView === 'profile' ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 0.3 }}
              >
                <User className={`w-6 h-6 ${activeView === 'profile' ? 'fill-green-600' : ''}`} />
              </motion.div>
              <span className={`text-xs ${activeView === 'profile' ? 'font-semibold' : ''}`}>Profil</span>
              {activeView === 'profile' && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-green-600 rounded-full"
                />
              )}
            </motion.button>
          </div>
        </motion.nav>
      )}
      
      <Toaster />
    </div>
  );
}