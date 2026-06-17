import React, { useEffect } from 'react';
import { Info, CheckCircle, AlertTriangle, X } from 'lucide-react';

export default function Toast({ toasts, onRemoveToast }) {
  return (
    <div className="toast-container" id="toast-notifications-container">
      {toasts.map((toast) => (
        <ToastItem 
          key={toast.id} 
          toast={toast} 
          onRemove={onRemoveToast} 
        />
      ))}
    </div>
  );
}

function ToastItem({ toast, onRemove }) {
  const { id, message, type = 'success' } = toast;

  // Auto-dismiss after 4 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(id);
    }, 4000);

    return () => clearTimeout(timer);
  }, [id, onRemove]);

  return (
    <div className={`toast ${type === 'error' ? 'toast-error' : ''}`} id={`toast-${id}`}>
      {type === 'error' ? (
        <AlertTriangle className="toast-icon-error" size={18} />
      ) : (
        <CheckCircle className="toast-icon" size={18} />
      )}
      <span style={{ fontSize: '0.9rem' }}>{message}</span>
      <button
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--text-light)',
          cursor: 'pointer',
          marginLeft: 'auto',
          display: 'flex',
          alignItems: 'center'
        }}
        onClick={() => onRemove(id)}
        aria-label="Close Notification"
      >
        <X size={14} />
      </button>
    </div>
  );
}
