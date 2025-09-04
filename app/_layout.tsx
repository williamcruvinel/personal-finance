import { TransectionsContextProvider } from '@/contexts/TransectionsContext';
import { Stack } from 'expo-router';
// import * as SplashScreem from 'expo-splash-screen'
// import { useFonts } from 'expo-font';
// import { useEffect } from 'react';

// SplashScreem.preventAutoHideAsync()

export default function RootLayout() {
  // const [loaded, error] = useFonts({
  //   "NunitoSans": require('@/assets/fonts/NunitoSans.ttf')
  // })
  
  // useEffect(() => {
  //   if(loaded || error) {
  //     SplashScreem.hideAsync()
  //   }
  // }, [loaded, error])
  
  // if(!loaded && !error) return null

  return (
    <TransectionsContextProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        {/* <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="transaction" options={{ headerTitle: 'Transações'}} />
        <Stack.Screen name='profile/view' options={{headerTitle: 'Perfil'}}/>
        <Stack.Screen name='profile/edit' options={{headerTitle: 'Editar Perfil'}}/> */}
      </Stack>
      {/* <Text
        style={{
          textAlign: 'center',
          padding: 2,
          backgroundColor: '#2c5f30',
          color: '#fff',
        }}
      >
        by William Cruvinel
      </Text> */}
    </TransectionsContextProvider>
  );
}
