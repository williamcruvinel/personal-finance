import Button from '@/components/button';
import { TransactionModal } from '@/components/transaction-modal';
import TransactionListItem from '@/components/transactionListItem';
import { useTransactions } from '@/hooks/useTransactios';
import { globalStyles } from '@/styles/global';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function Index() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { balance, addTransaction, getLastTransactions } = useTransactions();
  const [identity, setIdentity] = useState<string | null>(null);
  const [nameInput, setNameInput] = useState('');

  useEffect(() => {
    const loadIdentity = async () => {
      const value = await SecureStore.getItem('fin-app-id');
      setIdentity(value);
    };

    loadIdentity();
  }, []);

  if (!identity) {
    return (
      <View
        style={[
          globalStyles.container,
          { flex: 1, alignItems: 'center', justifyContent: 'center' },
        ]}
      >
        <Text style={globalStyles.sectionTitle}>Identifique-se</Text>

        <TextInput
          placeholder="Digite seu nome"
          value={nameInput}
          onChangeText={(text) => setNameInput(text)}
          style={{
            marginVertical: 20,
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 5,
            padding: 10,
          }}
        />
        <Button
          title="Entrar"
          onPress={async () => {
            SecureStore.setItemAsync('fin-app-id', nameInput);
            setIdentity(nameInput);
          }}
        />
      </View>
    );
  }

  const handlerAddIncome = (data: {
    description: string;
    amount: number;
    referenceDate: Date;
  }) => {
    addTransaction(data);
    alert('Salvo com sucesso!');
  };

  return (
    <View style={globalStyles.container}>
      <StatusBar backgroundColor={'#2c5f30'} barStyle={'light-content'} />

      <Image
        source={require('@/assets/images/finance-logo.png')}
        style={globalStyles.logo}
      />

      <Text style={globalStyles.greeting}>Olá, {identity || 'Visitante'}!</Text>
      <Text style={globalStyles.balanceLabel}>Saldo Atual</Text>
      <Text style={globalStyles.balance}>R$ {balance.toFixed(2)}</Text>

      <View style={globalStyles.buttonsContainer}>
        <Button
          title="Adicionar Trasação"
          onPress={() => setIsModalOpen(true)}
        />
      </View>

      <TransactionModal
        visible={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handlerAddIncome}
      />

      <Text style={globalStyles.sectionTitle}>Transações Recentes</Text>

      <ScrollView>
        {getLastTransactions().map((transaction) => (
          <TransactionListItem transaction={transaction} key={transaction.id} />
        ))}
      </ScrollView>
    </View>
  );
}
