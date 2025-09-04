import { FontAwesome } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

const TabsLayout = () => {
  return (
    <Tabs screenOptions={{tabBarActiveTintColor: "#2c5f30"}}>
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          title: 'Início',
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="home" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="transactions"
        options={{
          headerTitle: 'Transações',
          title: 'Transações',
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="money" color={color} />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
