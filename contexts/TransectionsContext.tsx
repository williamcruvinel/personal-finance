import { Transaction } from '@/entities/transactions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useEffect, useState } from 'react';

type AddTrasactionInput = {
  description: string;
  amount: number;
  referenceDate?: Date;
};

type TransectionsContextProps = {
  balance: number;
  transactions: Transaction[];
  addTransaction: (data: AddTrasactionInput) => Promise<Transaction>;
  getLastTransactions: (limit?: number) => Transaction[];
  findTransactionById: (id: string) => Transaction | undefined;
  updateTransaction: (id: string, attributes: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
};

export const TransectionsContext =
  createContext<TransectionsContextProps | null>(null);

export const TransectionsContextProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const balance = transactions.reduce(
    (sum, trasaction) => sum + trasaction.amount,
    0,
  );

  useEffect(() => {
    const LoadingItems = async () => {
      const trasactions = await AsyncStorage.getItem('fin-app-transaction');
      const transectionsArray = JSON.parse(trasactions ?? '[]').map(
        (t: Transaction) => ({
          ...t,
          referenceDate: new Date(t.referenceDate),
        }),
      );

      setTransactions(transectionsArray);
    };

    LoadingItems();
  }, []);

  const getLastTransactions = (limit = 5) => {
    return [...transactions]
      .sort((a, b) => b.referenceDate.getTime() - a.referenceDate.getTime())
      .slice(0, limit);
  };

  const findTransactionById = (id: string): Transaction | undefined => {
    return transactions.find((item) => item.id === id);
  };

  const addTransaction = async (data: AddTrasactionInput) => {
    const newTransaction: Transaction = {
      id: Math.floor(Math.random() * 9999999).toString(),
      description: data.description,
      amount: data.amount,
      referenceDate: data.referenceDate ?? new Date(),
    };

    const updatedTransactions = [...transactions, newTransaction];
    await AsyncStorage.setItem(
      'fin-app-transaction',
      JSON.stringify(updatedTransactions),
    );

    setTransactions((current) => [...current, newTransaction]);

    return newTransaction;
  };

  const updateTransaction = async (
    id: string,
    attributes: Partial<Transaction>,
  ) => {
    const updatedTransactions = transactions.map((transaction: Transaction) =>
      transaction.id === id
        ? { ...transaction, ...attributes, id: transaction.id }
        : transaction,
    );
    await AsyncStorage.setItem(
      'fin-app-transaction',
      JSON.stringify(updatedTransactions),
    );
    setTransactions(updatedTransactions);
  };

  const deleteTransaction = async (id: string) => {
    const updatedTransactions = transactions.filter(
      (transaction) => transaction.id !== id,
    );
    await AsyncStorage.setItem(
      'fin-app-transaction',
      JSON.stringify(updatedTransactions),
    );

    setTransactions(updatedTransactions);
  };

  return (
    <TransectionsContext.Provider
      value={{
        balance,
        transactions,
        addTransaction,
        getLastTransactions,
        findTransactionById,
        updateTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </TransectionsContext.Provider>
  );
};
