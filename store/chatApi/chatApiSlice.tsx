import { ChatData, ChatMainData, ChatResponsePayload } from '@/interface/interface';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

interface InitialState {
    chat: ChatMainData[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
}

export const createChat = createAsyncThunk<ChatResponsePayload, ChatData>('chat/createChat',
    async (chat: ChatData) => {
        try {
            const response = await axios.post<ChatResponsePayload>(`https://whatsapp-clone-server-6iyw.onrender.com/sendChat`, chat);
            return response.data;
        } catch (error: any) {
            throw error.response?.data.message;
        }
    }
);

export const fetchChat = createAsyncThunk<ChatMainData[]>('chat/fetchChat',
    async () => {
        try {
            const response = await axios.get<ChatMainData[]>(`https://whatsapp-clone-server-6iyw.onrender.com/getChat`);
            return response.data;
        } catch (error: any) {
            throw error.response?.data.message;
        }
    }
);

const initialState: InitialState = {
    chat: [],
    status: 'idle',
    error: null,
};

const chatApiSlice = createSlice({
    name: 'chat',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // creating chat
            .addCase(createChat.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(createChat.fulfilled, (state, action) => {
                const { data } = action.payload;
                if (data) {
                    state.chat.push(data);
                }
                state.status = 'succeeded';
                state.error = null;
            })
            .addCase(createChat.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message || 'Failed to create chat';
            })
            // Fetching chat
            .addCase(fetchChat.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchChat.fulfilled, (state, action) => {
                state.chat = action.payload;
                state.status = 'succeeded';
                state.error = null;
            })
            .addCase(fetchChat.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message || 'Failed to fetch chat';
            });
    }
})

export default chatApiSlice.reducer;
