export interface ChatData {
    sender: UserMainData;
    receiver: UserMainData;
    message: string;
    createdAt: Date;
    seen: boolean;
    seenAt: Date;
}

export interface ChatMainData {
    _id: string;
    sender: UserMainData;
    receiver: UserMainData;
    message: string;
    createdAt: Date;
    seen: boolean;
    seenAt: Date;
}

export interface ChatResponsePayload {
    message?: string;
    data?: ChatMainData
}

export interface UserData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
}

export interface UserMainData {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    profilePicture: string;
    coverPicture: string;
    bio: string;
    lastSeen: string;
    isOnline: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface UserResponsePayload {
    message?: string;
    data?: UserMainData;
}