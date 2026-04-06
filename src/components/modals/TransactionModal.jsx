// src/components/modals/TransactionModal.jsx
import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import useStore from '../../context/useStore';
import { CATEGORIES } from '../../data/mockData';

const EMPTY = { description: '', amount: '', category: CATEGORIES[0], type: 'expense', date: '' };

export default function TransactionModal({ isOpen, onClose, editTx }) {
  const { addTransaction, updateTransaction } = useStore();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editTx) {
      setForm({ ...editTx, amount: String(editTx.amount) });
    } else {
      setForm({ ...EMPTY, date: new Date().toISOString().split('T')[0] });
    }
    setErrors({});
  }, [editTx, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Description is required';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
      e.amount = 'Enter a valid positive amount';
    if (!form.date) e.date = 'Date is required';
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    const tx = { ...form, amount: parseFloat(form.amount) };
    if (editTx) {
      updateTransaction(editTx.id, tx);
    } else {
      addTransaction(tx);
    }
    onClose();
  };

  const field = (key) => ({
    value: form[key],
    onChange: (ev) => {
      setForm(f => ({ ...f, [key]: ev.target.value }));
      setErrors(e => ({ ...e, [key]: undefined }));
    },
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-md animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-700">
          <h2 className="font-semibold text-lg text-slate-800 dark:text-slate-100">
            {editTx ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {/* Type toggle */}
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">Type</label>
            <div className="flex gap-2">
              {['income', 'expense'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setForm(f => ({ ...f, type: t }))}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all
                    ${form.type === t
                      ? t === 'income' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">Description</label>
            <input className="input" placeholder="e.g. Grocery Store" {...field('description')} />
            {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">Amount ($)</label>
            <input className="input" type="number" min="0" step="0.01" placeholder="0.00" {...field('amount')} />
            {errors.amount && <p className="text-xs text-red-500 mt-1">{errors.amount}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">Category</label>
              <select className="input" {...field('category')}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            {/* Date */}
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">Date</label>
              <input className="input" type="date" {...field('date')} />
              {errors.date && <p className="text-xs text-red-500 mt-1">{errors.date}</p>}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-5 border-t border-slate-100 dark:border-slate-700">
          <button className="btn-secondary flex-1" onClick={onClose}>Cancel</button>
          <button className="btn-primary flex-1" onClick={handleSubmit}>
            {editTx ? 'Update' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </div>
  );
}
