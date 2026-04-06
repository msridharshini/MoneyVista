// src/context/useStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { initialTransactions } from '../data/mockData';

let nextId = initialTransactions.length + 1;

const useStore = create(
  persist(
    (set, get) => ({
      // ── State ──────────────────────────────────────────────
      transactions: initialTransactions,
      role: 'viewer',          // 'viewer' | 'admin'
      darkMode: false,
      filters: {
        search: '',
        type: 'all',           // 'all' | 'income' | 'expense'
        category: 'all',
        sortBy: 'date',        // 'date' | 'amount'
        sortDir: 'desc',       // 'asc' | 'desc'
      },

      // ── Role ──────────────────────────────────────────────
      setRole: (role) => set({ role }),

      // ── Dark Mode ─────────────────────────────────────────
      toggleDarkMode: () => {
        const next = !get().darkMode;
        document.documentElement.classList.toggle('dark', next);
        set({ darkMode: next });
      },

      // ── Filters ───────────────────────────────────────────
      setFilter: (key, value) =>
        set((s) => ({ filters: { ...s.filters, [key]: value } })),

      resetFilters: () =>
        set({ filters: { search:'', type:'all', category:'all', sortBy:'date', sortDir:'desc' } }),

      // ── Transactions CRUD ──────────────────────────────────
      addTransaction: (tx) =>
        set((s) => ({
          transactions: [
            { ...tx, id: String(nextId++) },
            ...s.transactions,
          ],
        })),

      updateTransaction: (id, updates) =>
        set((s) => ({
          transactions: s.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),

      deleteTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((t) => t.id !== id),
        })),

      // ── Derived: filtered + sorted list ───────────────────
      getFilteredTransactions: () => {
        const { transactions, filters } = get();
        const { search, type, category, sortBy, sortDir } = filters;

        let result = transactions.filter((t) => {
          const matchSearch =
            !search ||
            t.description.toLowerCase().includes(search.toLowerCase()) ||
            t.category.toLowerCase().includes(search.toLowerCase());
          const matchType = type === 'all' || t.type === type;
          const matchCat  = category === 'all' || t.category === category;
          return matchSearch && matchType && matchCat;
        });

        result = [...result].sort((a, b) => {
          if (sortBy === 'amount') {
            return sortDir === 'asc' ? a.amount - b.amount : b.amount - a.amount;
          }
          // date
          return sortDir === 'asc'
            ? new Date(a.date) - new Date(b.date)
            : new Date(b.date) - new Date(a.date);
        });

        return result;
      },

      // ── Derived: summary ──────────────────────────────────
      getSummary: () => {
        const { transactions } = get();
        const totalIncome  = transactions.filter(t => t.type === 'income').reduce((s,t) => s + t.amount, 0);
        const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s,t) => s + t.amount, 0);
        return {
          balance: totalIncome - totalExpense,
          income:  totalIncome,
          expenses: totalExpense,
        };
      },

      // ── Derived: spending by category ─────────────────────
      getCategoryBreakdown: () => {
        const { transactions } = get();
        const map = {};
        transactions
          .filter(t => t.type === 'expense')
          .forEach(t => { map[t.category] = (map[t.category] || 0) + t.amount; });
        return Object.entries(map)
          .map(([name, value]) => ({ name, value }))
          .sort((a, b) => b.value - a.value);
      },
    }),
    {
      name: 'finance-dashboard-store',
      partialize: (s) => ({
        transactions: s.transactions,
        role: s.role,
        darkMode: s.darkMode,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.darkMode) {
          document.documentElement.classList.add('dark');
        }
      },
    }
  )
);

export default useStore;
