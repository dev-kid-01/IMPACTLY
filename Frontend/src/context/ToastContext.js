import React, { createContext, useContext, useState, useCallback } from 'react';
import { FiCheckCircle, FiAlertCircle, FiInfo, FiX } from 'react-icons/fi';

const ToastContext = createContext({});

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'info', title = '', duration = 4000) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    const newToast = { id, message, type, title };

    setToasts((prev) => [...prev, newToast]);

    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}
      <div className="toast-container">
        {toasts.map((toast) => {
          let Icon = FiInfo;
          let defaultTitle = 'Notification';
          if (toast.type === 'success') {
            Icon = FiCheckCircle;
            defaultTitle = 'Success';
          } else if (toast.type === 'error') {
            Icon = FiAlertCircle;
            defaultTitle = 'Error';
          }

          return (
            <div key={toast.id} className={`toast toast-${toast.type}`}>
              <Icon
                size={22}
                style={{
                  color:
                    toast.type === 'success'
                      ? '#10B981'
                      : toast.type === 'error'
                      ? '#DC2626'
                      : '#3B82F6',
                  flexShrink: 0,
                  marginTop: '2px'
                }}
              />
              <div className="toast-content">
                <div className="toast-title">{toast.title || defaultTitle}</div>
                <div className="toast-message">{toast.message}</div>
              </div>
              <button
                className="toast-close"
                onClick={() => removeToast(toast.id)}
                aria-label="Close notification"
              >
                <FiX size={18} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
