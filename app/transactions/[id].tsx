import Button from '@/components/button';
import { TransactionModal } from '@/components/transaction-modal';
import { useTransactions } from '@/hooks/useTransactios';
import { globalStyles } from '@/styles/global';
import formateDate from '@/utils/formateDate';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';

const TransactionScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { findTransactionById, updateTransaction, deleteTransaction } =
    useTransactions();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const rauter = useRouter();

  const transaction = findTransactionById(id);

  if (!transaction) return null;

  const handlerSave = (data: {
    description: string;
    amount: number;
    referenceDate: Date;
  }) => {
    updateTransaction(transaction.id, data);
    setIsModalOpen(false);
  };

  const handlerDelete = () => {
    deleteTransaction(transaction.id);
    rauter.replace('/transactions');
  };

  return (
    <View style={globalStyles.container}>
      <Stack.Screen options={{ title: `Trasação ${id}` }} />
      <Text style={globalStyles.sectionTitle}>{transaction.description}</Text>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>
        R$ {transaction.amount.toFixed(2)}
      </Text>
      <Text>{formateDate(transaction.referenceDate)}</Text>

      <View style={[globalStyles.buttonsContainer, { marginTop: 20 }]}>
        <Button
          title="Editar Tranzação"
          onPress={() => setIsModalOpen(true)}
        />

        <Button
          title="Deletar Tranzação"
          onPress={handlerDelete}
          variant='danger'
        />
      </View>

      <TransactionModal
        visible={isModalOpen}
        initialDescription={transaction.description}
        initialAmount={transaction.amount.toString()}
        initilReferenceDate={transaction.referenceDate.toISOString()}
        onClose={() => setIsModalOpen(false)}
        onSave={handlerSave}
      />
    </View>
  );
};

export default TransactionScreen;
