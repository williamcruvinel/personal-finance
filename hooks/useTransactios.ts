import { TransectionsContext } from '@/contexts/TransectionsContext';
import { useContext } from 'react';

export const useTransactions = () => {
  const transctionsContext = useContext(TransectionsContext);
  if (!transctionsContext)
    throw new Error('Invalid access to TransactionsContext');

  return transctionsContext;
};
