import React from 'react';
import { 
  CheckCircle, 
  X, 
  AlertTriangle, 
  Info, 
  XCircle,
  Clock,
  Wrench,
  Car,
  User
} from 'lucide-react';

const ConfirmationModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title, 
  message, 
  type = 'success', 
  confirmText = 'Confirmer',
  cancelText = 'Annuler',
  showCancel = false,
  icon: CustomIcon = null 
}) => {
  
  const getIconConfig = () => {
    if (CustomIcon) {
      return {
        icon: CustomIcon,
        bgColor: 'bg-blue-100',
        iconColor: 'text-blue-600',
        buttonColor: 'bg-blue-600 hover:bg-blue-500 focus-visible:outline-blue-600'
      };
    }
    
    switch (type) {
      case 'success':
        return {
          icon: CheckCircle,
          bgColor: 'bg-green-100',
          iconColor: 'text-green-600',
          buttonColor: 'bg-green-600 hover:bg-green-500 focus-visible:outline-green-600'
        };
      case 'warning':
        return {
          icon: AlertTriangle,
          bgColor: 'bg-yellow-100',
          iconColor: 'text-yellow-600',
          buttonColor: 'bg-yellow-600 hover:bg-yellow-500 focus-visible:outline-yellow-600'
        };
      case 'error':
        return {
          icon: XCircle,
          bgColor: 'bg-red-100',
          iconColor: 'text-red-600',
          buttonColor: 'bg-red-600 hover:bg-red-500 focus-visible:outline-red-600'
        };
      case 'info':
        return {
          icon: Info,
          bgColor: 'bg-blue-100',
          iconColor: 'text-blue-600',
          buttonColor: 'bg-blue-600 hover:bg-blue-500 focus-visible:outline-blue-600'
        };
      default:
        return {
          icon: CheckCircle,
          bgColor: 'bg-green-100',
          iconColor: 'text-green-600',
          buttonColor: 'bg-green-600 hover:bg-green-500 focus-visible:outline-green-600'
        };
    }
  };

  if (!isOpen) return null;

  const { icon: IconComponent, bgColor, iconColor, buttonColor } = getIconConfig();

  return (
    <div className="relative z-50" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      {/* Background backdrop */}
      <div 
        className="fixed inset-0 bg-gray-500/75 transition-opacity ease-out duration-300"
        onClick={onClose}
        aria-hidden="true"
      ></div>

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          {/* Modal panel */}
          <div className="relative transform overflow-hidden rounded-lg bg-white dark:bg-gray-800 px-4 pt-5 pb-4 text-left shadow-xl transition-all ease-out duration-300 sm:my-8 sm:w-full sm:max-w-lg sm:p-6">
            
            {/* Close button (top right) */}
            {showCancel && (
              <div className="absolute top-0 right-0 hidden pt-4 pr-4 sm:block">
                <button 
                  type="button" 
                  onClick={onClose}
                  className="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-hidden"
                >
                  <span className="sr-only">Fermer</span>
                  <X className="h-6 w-6" />
                </button>
              </div>
            )}

            {/* Content */}
            <div className="sm:flex sm:items-start">
              {/* Icon */}
              <div className={`mx-auto flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${bgColor} sm:mx-0 sm:h-10 sm:w-10`}>
                <IconComponent className={`h-6 w-6 ${iconColor}`} />
              </div>
              
              {/* Text content */}
              <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                <h3 className="text-base font-semibold text-gray-900 dark:text-white" id="modal-title">
                  {title}
                </h3>
                {message && (
                  <div className="mt-2">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {message}
                    </p>
                  </div>
                )}
              </div>
            </div>
            
            {/* Actions */}
            <div className={`mt-5 sm:mt-4 ${showCancel ? 'sm:flex sm:flex-row-reverse' : ''}`}>
              <button
                type="button"
                onClick={onConfirm}
                className={`inline-flex w-full justify-center rounded-md px-3 py-2 text-sm font-semibold text-white shadow-sm ${buttonColor} ${showCancel ? 'sm:ml-3 sm:w-auto' : ''}`}
              >
                {confirmText}
              </button>
              
              {showCancel && (
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-3 inline-flex w-full justify-center rounded-md bg-white dark:bg-gray-700 px-3 py-2 text-sm font-semibold text-gray-900 dark:text-white shadow-sm ring-1 ring-gray-300 dark:ring-gray-600 ring-inset hover:bg-gray-50 dark:hover:bg-gray-600 sm:mt-0 sm:w-auto"
                >
                  {cancelText}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal; 