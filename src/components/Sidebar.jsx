import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Home, 
  Car, 
  UserCheck, 
  Wrench, 
  BarChart3, 
  Settings, 
  Truck, 
  LogOut,
  X,
  Menu,
  Search,
  Bell,
  CreditCard,
  MapPin,
  History,
  AlertTriangle,
  Radio
} from 'lucide-react';
import ConfirmationModal from './ConfirmationModal';
import ThemeToggle from './ThemeToggle';

const Sidebar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Véhicules', href: '/vehicles', icon: Car },
    { name: 'Chauffeurs', href: '/drivers', icon: UserCheck },
    { name: 'Suivi Temps Réel', href: '/tracking', icon: MapPin },
    { name: 'Historique Trajets', href: '/history', icon: History },
    { name: 'Alertes', href: '/alerts', icon: AlertTriangle },
    { name: 'Commandes à Distance', href: '/remote-control', icon: Radio },
    { name: 'Abonnements', href: '/subscriptions', icon: CreditCard },
    { name: 'Maintenance', href: '/maintenance', icon: Wrench },
    { name: 'Rapports', href: '/reports', icon: BarChart3 },
    { name: 'Paramètres', href: '/settings', icon: Settings },
  ];

  const teams = [
    { id: 1, name: 'Flotte A', initial: 'A', href: '/fleet-a' },
    { id: 2, name: 'Flotte B', initial: 'B', href: '/fleet-b' },
    { id: 3, name: 'Flotte C', initial: 'C', href: '/fleet-c' },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  const handleLogout = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = () => {
    logout();
    setShowLogoutModal(false);
  };

  const cancelLogout = () => {
    setShowLogoutModal(false);
  };

  return (
    <div>
      {/* Mobile sidebar */}
      <div className={`relative z-50 lg:hidden ${sidebarOpen ? '' : 'hidden'}`} role="dialog" aria-modal="true">
        <div className="fixed inset-0 bg-gray-900/80 dark:bg-black/80" aria-hidden="true" onClick={() => setSidebarOpen(false)}></div>
        <div className="fixed inset-0 flex">
          <div className="relative mr-16 flex w-full max-w-xs flex-1">
            <div className="absolute top-0 left-full flex w-16 justify-center pt-5">
              <button type="button" className="-m-2.5 p-2.5" onClick={() => setSidebarOpen(false)}>
                <span className="sr-only">Fermer</span>
                <X className="h-6 w-6 text-white" />
              </button>
            </div>
            <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white dark:bg-gray-800 px-6 pb-4">
              <div className="flex h-20 shrink-0 items-center py-4">
                <img 
                  src="/keblink-logo.png" 
                  alt="KebLink" 
                  className="h-12 w-auto object-contain"
                />
              </div>
              <nav className="flex flex-1 flex-col">
                <ul role="list" className="flex flex-1 flex-col gap-y-7">
                  <li>
                    <ul role="list" className="-mx-2 space-y-1">
                      {navigation.map((item) => {
                        const IconComponent = item.icon;
                        return (
                          <li key={item.name}>
                            <Link
                              to={item.href}
                              className={`group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold ${
                                isActive(item.href)
                                  ? 'bg-gray-50 text-indigo-600 dark:bg-gray-700 dark:text-indigo-400'
                                  : 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50 dark:text-gray-200 dark:hover:text-indigo-400 dark:hover:bg-gray-700'
                              }`}
                              onClick={() => setSidebarOpen(false)}
                            >
                              <IconComponent className="h-5 w-5" />
                              {item.name}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                  <li className="mt-auto space-y-1">
                    <div className="flex items-center justify-between -mx-2 p-2">
                      <ThemeToggle />
                    </div>
                    <button
                      onClick={handleLogout}
                      className="group -mx-2 flex w-full gap-x-3 rounded-md p-2 text-sm/6 font-semibold text-gray-700 hover:bg-gray-50 hover:text-red-600 dark:text-gray-200 dark:hover:bg-gray-700 dark:hover:text-red-400"
                    >
                      <LogOut className="h-5 w-5" />
                      Déconnexion
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800 px-6 pb-4">
          <div className="flex h-20 shrink-0 items-center py-4">
            <img 
              src="/keblink-logo.png" 
              alt="KebLink" 
              className="h-12 w-auto object-contain"
            />
          </div>
          <nav className="flex flex-1 flex-col">
            <ul role="list" className="flex flex-1 flex-col gap-y-7">
              <li>
                <ul role="list" className="-mx-2 space-y-1">
                  {navigation.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <li key={item.name}>
                        <Link
                          to={item.href}
                          className={`group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold ${
                            isActive(item.href)
                              ? 'bg-gray-50 text-indigo-600 dark:bg-gray-700 dark:text-indigo-400'
                              : 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50 dark:text-gray-200 dark:hover:text-indigo-400 dark:hover:bg-gray-700'
                          }`}
                        >
                          <IconComponent className="h-5 w-5" />
                          {item.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </li>
             
              <li className="mt-auto space-y-1">
                <div className="flex items-center justify-between -mx-2 p-2">
                  <ThemeToggle />
                </div>
                <button
                  onClick={handleLogout}
                  className="group -mx-2 flex w-full gap-x-3 rounded-md p-2 text-sm/6 font-semibold text-gray-700 hover:bg-gray-50 hover:text-red-600 dark:text-gray-200 dark:hover:bg-gray-700 dark:hover:text-red-400"
                >
                  <LogOut className="h-5 w-5" />
                  Déconnexion
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* Top bar */}
      <div className="lg:pl-72 bg-white dark:bg-gray-800">
        <div className="sticky top-0 z-40 lg:mx-auto lg:max-w-7xl lg:px-8 bg-white dark:bg-gray-800">
          <div className="flex h-16 items-center gap-x-4 border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800 px-4 shadow-xs sm:gap-x-6 sm:px-6 lg:px-0 lg:shadow-none">
            <button 
              type="button" 
              className="-m-2.5 p-2.5 text-gray-700 dark:text-gray-200 lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <span className="sr-only">Ouvrir la sidebar</span>
              <Menu className="h-6 w-6" />
            </button>

            <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 lg:hidden" aria-hidden="true"></div>

                          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
                <form className="grid flex-1 grid-cols-1" action="#" method="GET">
                  <input 
                    type="search" 
                    name="search" 
                    aria-label="Rechercher" 
                    className="col-start-1 row-start-1 block size-full bg-white dark:bg-gray-700 border-0 pl-8 text-base text-gray-900 dark:text-gray-100 outline-hidden placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-blue-500 focus:ring-inset rounded-md sm:text-sm/6" 
                    placeholder="Rechercher..." 
                  />
                  <Search className="pointer-events-none col-start-1 row-start-1 h-5 w-5 self-center text-gray-400 dark:text-gray-500 ml-3" />
                </form>
                <div className="flex items-center gap-x-4 lg:gap-x-6">
                  <button type="button" className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:text-gray-500 dark:hover:text-gray-300 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <span className="sr-only">Notifications</span>
                    <Bell className="h-6 w-6" />
                  </button>

                  <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200 dark:lg:bg-gray-600" aria-hidden="true"></div>

                <div className="relative">
                  <button type="button" className="relative flex items-center hover:opacity-80 transition-opacity rounded-lg p-1 -m-1 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <span className="absolute -inset-1.5 dark:bg-transparent"></span>
                    <span className="sr-only">Menu utilisateur</span>
                    <div className="size-8 rounded-full bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center shadow-sm">
                      <span className="text-sm font-medium text-white">
                        {user?.nom?.charAt(0)?.toUpperCase()}
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={showLogoutModal}
        onClose={cancelLogout}
        onConfirm={confirmLogout}
        title="Confirmer la déconnexion"
        message="Êtes-vous sûr de vouloir vous déconnecter ? Vous devrez vous reconnecter pour accéder à votre compte."
        type="warning"
        confirmText="Déconnexion"
        cancelText="Annuler"
        showCancel={true}
        icon={LogOut}
      />
    </div>
  );
};

export default Sidebar; 