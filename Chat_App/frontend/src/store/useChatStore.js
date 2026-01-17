import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { useAuthStore } from "./useAuthStore";

export const useChatStore = create((set, get) => ({
  allContacts: [], //all contact list 
  chats: [], //list of people chatted with
  messages: [], //chat history with current user chats
  activeTab: "chats", //UI tab for "chats" or "contacts"
  selectedUser: null, //current open chat
  isUsersLoading: false,
  isMessagesLoading: false,
  isSoundEnabled: JSON.parse(localStorage.getItem("isSoundEnabled")) === true,

  toggleSound: () => {
    localStorage.setItem("isSoundEnabled", !get().isSoundEnabled);
    set({ isSoundEnabled: !get().isSoundEnabled });
  },

  setActiveTab: (tab) => set({ activeTab: tab }), //Changes UI tab
  setSelectedUser: (selectedUser) => set({ selectedUser }), //sets chat open

  getAllContacts: async () => {
    set({ isUsersLoading: true }); //Set loading true before request
    try {
      const res = await axiosInstance.get("/messages/contacts"); //fetch contacts and place them in response
      set({ allContacts: res.data });
    } catch (error) {
      toast.error(error.response.data.message); //toast error handling
    } finally {
      set({ isUsersLoading: false }); //set loading false 
    }
  },
  getMyChatPartners: async () => {
    set({ isUsersLoading: true });
    try {
      const res = await axiosInstance.get("/messages/chats"); //from get Stores  chats
      set({ chats: res.data });
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      set({ isUsersLoading: false });
    }
  },

  getMessagesByUserId: async (userId) => {
    set({ isMessagesLoading: true });
    try {
      const res = await axiosInstance.get(`/messages/${userId}`); //from get Stores chat history in messages
      set({ messages: res.data });
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      set({ isMessagesLoading: false });
    }
  },

  sendMessage: async (messageData) => {
    const { selectedUser, messages } = get();//Get selected user + current messages + logged in user
    const { authUser } = useAuthStore.getState();

    const tempId = `temp-${Date.now()}`;

    const optimisticMessage = { //Create a temporary message object:
      _id: tempId,
      senderId: authUser._id,
      receiverId: selectedUser._id,
      text: messageData.text,
      image: messageData.image,
      createdAt: new Date().toISOString(),
      isOptimistic: true, // flag to identify optimistic messages (optional)
    };
    // immidetaly update the ui by adding the message
    set({ messages: [...messages, optimisticMessage] });

    try {
      //replaces message list with old list + actual server response
      const res = await axiosInstance.post(`/messages/send/${selectedUser._id}`, messageData);
      set({ messages: messages.concat(res.data) });
    } catch (error) {
      // remove optimistic message on failure
      set({ messages: messages });
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  },

  subscribeToMessages: () => {
    const { selectedUser, isSoundEnabled } = get();
    if (!selectedUser) return;

    const socket = useAuthStore.getState().socket; //Gets socket from useAuthStore

    socket.on("newMessage", (newMessage) => { //listen's new message 
      const isMessageSentFromSelectedUser = newMessage.senderId === selectedUser._id;
      if (!isMessageSentFromSelectedUser) return; //When a message arrives: Checks if it belongs to currently selected chat

      const currentMessages = get().messages;
      set({ messages: [...currentMessages, newMessage] }); //If yes → appends to messages

      if (isSoundEnabled) { //play sound enabled
        const notificationSound = new Audio("/sounds/notification.mp3");

        notificationSound.currentTime = 0; // reset to start
        notificationSound.play().catch((e) => console.log("Audio play failed:", e));
      }
    });
  },
//when user switches chats or leaves component, you call unsubscribe to avoid duplicates.
  unsubscribeFromMessages: () => {
    const socket = useAuthStore.getState().socket;
    socket.off("newMessage");
  },
}));