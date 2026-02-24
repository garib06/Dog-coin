import { create } from "zustand";

export interface Transaction {
  id: string;
  type: "send" | "receive";
  amount: number;
  to?: string;
  from?: string;
  timestamp: number;
  status: "pending" | "successful" | "failed" | "completed";
  description: string;
  fromName?: string;
  toName?: string;
  direction?: string;
}

interface TransactionStore {
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
  updateTransaction: (id: string, updates: Partial<Transaction>) => void;
  getTransactions: () => Transaction[];
}

export const useTransactionStore = create<TransactionStore>((set, get) => ({
  transactions: [
    {
      id: "1",
      type: "receive",
      amount: 150,
      from: "0x742d35Cc6634C0532925a3b844Bc9e7595f42453",
      timestamp: Date.now() - 86400000,
      status: "successful",
      description: "Received Dog Coins",
    },
    {
      id: "2",
      type: "send",
      amount: 50,
      to: "0x1234567890123456789012345678901234567890",
      timestamp: Date.now() - 172800000,
      status: "successful",
      description: "Sent to friend",
    },
  ],
  addTransaction: (transaction) =>
    set((state) => ({
      transactions: [transaction, ...state.transactions],
    })),
  updateTransaction: (id, updates) =>
    set((state) => ({
      transactions: state.transactions.map((t) =>
        t.id === id ? { ...t, ...updates } : t,
      ),
    })),
  getTransactions: () => get().transactions,
}));
