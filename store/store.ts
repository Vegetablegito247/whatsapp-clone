import { configureStore, combineReducers } from "@reduxjs/toolkit";
import chatMsgReducer from "./chatStore/chatMsgSlice";
import chatApiReducer from "./chatApi/chatApiSlice";
import userApiReducer from "./userApi/userApiSlice";
import { persistReducer, persistStore } from "redux-persist";
import AsyncStorage from '@react-native-async-storage/async-storage';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage
}

const rootReducer = combineReducers({
  chatMsg: chatMsgReducer,
  chatApi: chatApiReducer,
  userApi: userApiReducer
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;