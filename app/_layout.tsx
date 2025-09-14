import { StatusBar } from 'react-native';
import '../global.css';
import { Stack, useRouter } from "expo-router";
import { Provider } from 'react-redux';
import { persistor, RootState, store } from '@/store/store';
import { socket } from '@/connection/socket';
import { useEffect } from 'react';
import { PersistGate } from 'redux-persist/integration/react';
import { useSelector } from 'react-redux';
import LayoutWithRedux from './LayoutWithRedux';

export default function RootLayout() {
  // const user = useSelector((state: RootState) => state.userApi.user);
  // const router = useRouter();

  // useEffect(() => {
  //   socket.on('connect', () => {
  //     console.log('connected to socket');
  //     alert('Connected to server');
  //   });

  //   socket.on("connect_error", (err) => {
  //     console.log("❌ Connection error:", err.message);
  //     alert("Connection failed: " + err.message);
  //   });

  //   return () => {
  //     socket.off("connect");
  //     socket.off("connect_error");
  //   };

  // }, []);

  // useEffect(() => {
  //   if (user && user._id) {
  //     socket.emit('joinRoom', user._id);
  //     router.replace('/(tab)' as any)
  //   } else {
  //     router.replace('/(onBoarding)' as any)
  //   }
  // }, [user])

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {/* <Stack>
          <StatusBar barStyle={'dark-content'} />
          <Stack.Screen name='(onBoarding)' options={{ headerShown: false }} />
          <Stack.Screen name='(tab)' options={{ headerShown: false }} />
          <Stack.Screen name='(modals)' options={{ headerShown: false }} />
        </Stack> */}
        <LayoutWithRedux />
      </PersistGate>
    </Provider>
  );
}