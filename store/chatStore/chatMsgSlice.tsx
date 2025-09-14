import { UserMainData } from "@/interface/interface";
import { createSlice } from "@reduxjs/toolkit";

interface ChatMsg {
    id: string;
    sender: string;
    receiver: string;
    message: string;
    timeStamp: any;
}

interface CurrChat {
    id: string,
    name: string,
    message: string,
    timestamp: string,
    image: string
}

interface InitialState {
    chatMsg: ChatMsg[];
    currChat: CurrChat;
    receiverData: UserMainData | null
    roomId: string
}

const initialState: InitialState = {
    chatMsg: [],
    currChat: {
        id: '',
        name: '',
        message: '',
        timestamp: '',
        image: ''
    },
    receiverData: null, 
    roomId: ''
};

const chatMsgSlice = createSlice({
    name: 'chatMsg',
    initialState: initialState,
    reducers: {
        addChatMsg: (state, action) => {
            state.chatMsg.push(action.payload);
        },
        deleteChatMsg: (state, action) => {
            state.chatMsg = state.chatMsg.filter((item) => item.id !== action.payload)
        },
        clearMsg: (state) => {
            state.chatMsg = [];
        },
        setCurrChat: (state, action) => {
            state.currChat = action.payload;
        },
        setReceiverData: (state, action) => {
            state.receiverData = action.payload
        },
        setRoomId: (state, action) => {
            state.roomId = action.payload
        },
        clearData: (state) => {
            state.chatMsg = [];
        }
    }
})

export default chatMsgSlice.reducer;
export const { addChatMsg, deleteChatMsg, clearMsg, setCurrChat, setReceiverData, setRoomId, clearData } = chatMsgSlice.actions;