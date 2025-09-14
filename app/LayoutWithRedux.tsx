import { StatusBar } from 'react-native';
import '../global.css';
import { Stack } from "expo-router";
import { useSelector } from 'react-redux';
import { AppDispatch, persistor, RootState } from '@/store/store';
import { socket } from '@/connection/socket';
import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useDispatch } from 'react-redux';
import { fetchUsers } from '@/store/userApi/userApiSlice';

export default function LayoutWithRedux() {
  const user = useSelector((state: RootState) => state.userApi.user);
  const users = useSelector((state: RootState) => state.userApi.users);
  const router = useRouter();

  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (!user) return; // ✅ don’t connect if no user

    socket.on('connect', () => {
      console.log('connected to socket');
      alert('Connected to server');
    });

    socket.on("connect_error", (err) => {
      console.log("❌ Connection error:", err.message);
      alert("Connection failed: " + err.message);
    });

    return () => {
      socket.off("connect");
      socket.off("connect_error");
    };
  }, [user]);

  useEffect(() => {
    if (user && user._id) {
      socket.emit('joinRoom', user._id);
      router.replace('/chat' as any)
    } else {
      router.replace('/signup' as any)
    }
  }, [user])

  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch])

  return (
    <Stack>
      <StatusBar barStyle={'dark-content'} />
      <Stack.Screen name='(onBoarding)' options={{ headerShown: false }} />
      <Stack.Screen name='(tab)' options={{ headerShown: false }} />
      <Stack.Screen name='(modals)' options={{ headerShown: false }} />
    </Stack>
  );
}