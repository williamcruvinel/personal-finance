import TransactionListItem from '@/components/transactionListItem';
import { Transaction } from '@/entities/transactions';
import { useTransactions } from '@/hooks/useTransactios';
import { globalStyles } from '@/styles/global';
import { FlatList, ListRenderItem, Text, View } from 'react-native';

const henderTransaction: ListRenderItem<Transaction> = ({ item }) => {
  return (
    <TransactionListItem transaction={item}/>
  );
};

const TransactionsScreen = () => {
  const { transactions } = useTransactions();
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.sectionTitle}>Todas as transações</Text>

      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        renderItem={henderTransaction}
      />
    </View>
  );
};

export default TransactionsScreen;
