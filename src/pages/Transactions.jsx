import { useState } from 'react';
import { Search, Plus, ArrowUpDown, ArrowUp, ArrowDown, Filter, Download, Edit2, Trash2, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import useStore from '../context/useStore';
import { CATEGORIES } from '../data/mockData';
import { formatCurrency, formatDate, exportToCSV } from '../utils/helpers';
import TransactionModal from '../components/modals/TransactionModal';
import DeleteModal from '../components/modals/DeleteModal';

export default function Transactions() {
  const { filters, setFilter, resetFilters, getFilteredTransactions, deleteTransaction, role } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editTx, setEditTx] = useState(null);
  const [deleteTx, setDeleteTx] = useState(null);
  const transactions = getFilteredTransactions();

  const openAdd = () => { setEditTx(null); setModalOpen(true); };
  const openEdit = (tx) => { setEditTx(tx); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditTx(null); };

  const handleSort = (col) => {
    if (filters.sortBy === col) setFilter('sortDir', filters.sortDir === 'asc' ? 'desc' : 'asc');
    else { setFilter('sortBy', col); setFilter('sortDir', 'desc'); }
  };

  const SortIcon = ({ col }) => {
    if (filters.sortBy !== col) return <ArrowUpDown size={13} className="opacity-40" />;
    return filters.sortDir === 'asc' ? <ArrowUp size={13} className="text-primary-500" /> : <ArrowDown size={13} className="text-primary-500" />;
  };

  const activeFilters = filters.search || filters.type !== 'all' || filters.category !== 'all';

  return (
    <div className="space-y-5 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Transactions</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{transactions.length} record{transactions.length !== 1 ? 's' : ''} found</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary flex items-center gap-2" onClick={() => exportToCSV(transactions)}>
            <Download size={15} /> Export CSV
          </button>
          {role === 'admin' && (
            <button className="btn-primary flex items-center gap-2" onClick={openAdd}>
              <Plus size={15} /> Add Transaction
            </button>
          )}
        </div>
      </div>

      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input className="input pl-9" placeholder="Search transactions..." value={filters.search} onChange={(e) => setFilter('search', e.target.value)} />
          </div>
          <select className="input sm:w-36" value={filters.type} onChange={(e) => setFilter('type', e.target.value)}>
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select className="input sm:w-44" value={filters.category} onChange={(e) => setFilter('category', e.target.value)}>
            <option value="all">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {activeFilters && (
            <button className="btn-secondary flex items-center gap-1.5 whitespace-nowrap" onClick={resetFilters}>
              <Filter size={13} /> Clear
            </button>
          )}
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="hidden sm:grid grid-cols-12 gap-2 px-5 py-3 bg-slate-50 dark:bg-slate-700/50 border-b border-slate-100 dark:border-slate-700 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
          <div className="col-span-1" />
          <div className="col-span-3">Description</div>
          <div className="col-span-2">Category</div>
          <div className="col-span-2 flex items-center gap-1 cursor-pointer hover:text-slate-700 dark:hover:text-slate-200 select-none" onClick={() => handleSort('date')}>
            Date <SortIcon col="date" />
          </div>
          <div className="col-span-2 flex items-center gap-1 cursor-pointer hover:text-slate-700 dark:hover:text-slate-200 select-none" onClick={() => handleSort('amount')}>
            Amount <SortIcon col="amount" />
          </div>
          <div className="col-span-1">Type</div>
          <div className="col-span-1 text-right">Actions</div>
        </div>

        {transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center mb-3">
              <ArrowUpDown size={24} className="text-slate-400" />
            </div>
            <p className="font-medium text-slate-700 dark:text-slate-200">No transactions found</p>
            <p className="text-sm text-slate-400 mt-1">{activeFilters ? 'Try adjusting your filters.' : 'Add your first transaction to get started.'}</p>
            {!activeFilters && role === 'admin' && <button className="btn-primary mt-4" onClick={openAdd}>Add Transaction</button>}
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-700">
            {transactions.map((tx) => (
              <div key={tx.id} className="flex sm:grid sm:grid-cols-12 sm:gap-2 items-center px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors group">
                <div className="col-span-1 mr-3 sm:mr-0">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${tx.type === 'income' ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'}`}>
                    {tx.type === 'income' ? <ArrowUpRight size={14} className="text-green-600 dark:text-green-400" /> : <ArrowDownLeft size={14} className="text-red-500 dark:text-red-400" />}
                  </div>
                </div>
                <div className="col-span-3 flex-1 sm:flex-none min-w-0 mr-3 sm:mr-0">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">{tx.description}</p>
                  <p className="text-xs text-slate-400 sm:hidden">{formatDate(tx.date)} · {tx.category}</p>
                </div>
                <div className="col-span-2 hidden sm:block">
                  <span className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-1 rounded-lg">{tx.category}</span>
                </div>
                <div className="col-span-2 hidden sm:block text-sm text-slate-500 dark:text-slate-400">{formatDate(tx.date)}</div>
                <div className="col-span-2 hidden sm:block">
                  <span className={`text-sm font-semibold font-mono ${tx.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400'}`}>
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </span>
                </div>
                <div className="col-span-1 hidden sm:flex">
                  <span className={tx.type === 'income' ? 'badge-income' : 'badge-expense'}>{tx.type}</span>
                </div>
                <div className="col-span-1 flex items-center justify-end gap-1">
                  <span className={`sm:hidden text-sm font-semibold font-mono mr-2 ${tx.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400'}`}>
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </span>
                  {role === 'admin' && (
                    <>
                      <button onClick={() => openEdit(tx)} className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors opacity-0 group-hover:opacity-100">
                        <Edit2 size={13} />
                      </button>
                      <button onClick={() => setDeleteTx(tx)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors opacity-0 group-hover:opacity-100">
                        <Trash2 size={13} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <TransactionModal isOpen={modalOpen} onClose={closeModal} editTx={editTx} />
      <DeleteModal
        isOpen={!!deleteTx}
        onClose={() => setDeleteTx(null)}
        description={deleteTx?.description}
        onConfirm={() => { deleteTransaction(deleteTx.id); setDeleteTx(null); }}
      />
    </div>
  );
}
