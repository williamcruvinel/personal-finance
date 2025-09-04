import { useState } from 'react';
import { Modal, Switch, Text, TextInput, View } from 'react-native';
import Button from '../button';
import { styles } from './styles';

type TransactionModalProps = {
  visible?: boolean;
  initialDescription?: string;
  initialAmount?: string;
  initilReferenceDate?: string;
  onClose: () => void;
  onSave: (data: { description: string, amount: number, referenceDate: Date }) => void;
};

export const TransactionModal: React.FC<TransactionModalProps> = ({
  onSave,
  onClose,
  visible,
  initialDescription,
  initialAmount,
  initilReferenceDate,
}) => {
  const [description, setDescription] = useState(initialDescription ?? '');
  const [amount, setAmount] = useState(initialAmount ?? '');
  const [referenceDate, setReferenceDate] = useState(initilReferenceDate ?? '');
  const [dateTimeDetail, setDateTimeDetai] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handlerSave = async () => {
    setIsLoading(true);

    onSave({ 
      description: description,
      amount: +amount,
      referenceDate: dateTimeDetail ? new Date(referenceDate) : new Date,
    });

    setDescription('');
    setAmount('');
    setReferenceDate('')

    setIsLoading(false);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.modalContent}>
        <Text style={styles.title}>Adicionar Transação</Text>

        <Text>Descrição</Text>
        <TextInput
          placeholder="Insira uma descrição..."
          style={styles.textInput}
          value={description}
          onChangeText={(text) => setDescription(text)}
          returnKeyType="done"
        />

        <Text>Valor</Text>
        <TextInput
          placeholder="0.00"
          style={styles.textInput}
          keyboardType="numeric"
          returnKeyType="done"
          value={amount}
          onChangeText={(text) => setAmount(text)}
        />

        <View style={{ marginBottom: 20 }}>
          <Text>Detalhar data e hora?</Text>
          <Switch
            value={dateTimeDetail}
            style={{ marginRight: 'auto' }}
            onValueChange={(newValue) => setDateTimeDetai(newValue)}
          />

          {dateTimeDetail && (
            <TextInput
              style={styles.textInput}
              placeholder="Informe a data e hora."
              value={referenceDate}
              onChangeText={(text) => setReferenceDate(text)}
            />
          )}
        </View>

        <View style={styles.buttonsContainer}>
          <Button
            title="Salvar transação"
            loading={isLoading}
            onPress={handlerSave}
          />

          <Button
            title="Fechar"
            onPress={onClose}
            variant='outline'
          />
        </View>
      </View>
    </Modal>
  );
};
