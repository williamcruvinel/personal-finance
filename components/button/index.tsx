import { ActivityIndicator, Pressable, Text } from 'react-native';
import styles from './styles';

type ButtonProps = {
  title: string;
  variant?: 'primary' | 'outline' | 'danger';
  loading?: boolean;
  onPress: () => void;
};

const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  loading,
  onPress,
}) => {
  const variantColorMap = {
    primary: '#2C5F30',
    outline: '#f5f5f5',
    danger: '#f43445',
  };

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: variantColorMap[variant],
          borderColor:
            variant === 'outline'
              ? variantColorMap.primary
              : variantColorMap[variant],
          borderWidth: 2,
        },
      ]}
      onPress={onPress}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'outline' ? variantColorMap.primary : '#fff'}
          style={{ width: 100 }}
        />
      ) : (
        <Text
          style={[
            styles.buttonText,
            {
              color: variant === 'outline' ? variantColorMap.primary : '#fff',
            },
          ]}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
};

export default Button;
