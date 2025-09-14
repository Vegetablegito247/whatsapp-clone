import { UserData, UserMainData, UserResponsePayload } from "@/interface/interface";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

interface InitialState {
    user: UserMainData | null;
    users: UserMainData[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
}

export const createUser = createAsyncThunk<UserResponsePayload, UserData>('user/createUser', async (user: UserData) => {
    try {
        const response = await axios.post<UserResponsePayload>(`https://whatsapp-clone-server-6iyw.onrender.com/createUser`, user);
        return response.data;
    } catch (error: any) {
        throw error.response?.data.message;
    }
});

export const fetchUsers = createAsyncThunk<UserMainData[]>('user/fetchUsers', async () => {
    try {
        const response = await axios.get<UserMainData[]>(`https://whatsapp-clone-server-6iyw.onrender.com/fetchUsers`);
        return response.data;
    } catch (error: any) {
        throw error.response?.data.message;
    }
})

const initialState: InitialState = {
    user: null,
    users: [],
    status: 'idle',
    error: null,
}

const userApiSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
        .addCase(createUser.pending, (state) => {
            state.status = 'loading';
        })
        .addCase(createUser.fulfilled, (state, action) => {
            const { data } = action.payload;
            if (data) {
                state.user = data;
            }
        })
        .addCase(createUser.rejected, (state, action) => {
            state.status = 'failed';
            state.error = action.error.message || 'Failed to create user';
        })
        // Fetching users
        .addCase(fetchUsers.pending, (state) => {
            state.status = 'loading'
        })
        .addCase(fetchUsers.fulfilled, (state, action) => {
            state.users = action.payload;
            state.status = 'succeeded';
            state.error = null;
        })
        .addCase(fetchUsers.rejected, (state, action) => {
            state.status = 'failed';
            state.error = action.error.message || 'Failed to fetch user';
        })
    }
});

export default userApiSlice.reducer;