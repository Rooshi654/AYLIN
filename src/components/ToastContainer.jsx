import React from 'react';
import { useStore } from '../context/StoreContext';

export default function ToastContainer() {
  const { toasts } = useStore();
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className="toast">{t.message}</div>
      ))}
    </div>
  );
}
