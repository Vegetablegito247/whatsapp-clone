import { io } from "socket.io-client";

export const socket = io(`https://whatsapp-clone-server-6iyw.onrender.com`, {
    transports: ['websocket'],
});