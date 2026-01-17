// import { create } from "zustand";
// import { axiosInstance } from "../lib/axios";
// import toast from "react-hot-toast";
// import { io } from "socket.io-client";

// const BASE_URL = import.meta.env.MODE === "development" ? "http://localhost:3000" : "/";

// export const useAuthStore = create((set, get) => ({
//   authUser: null, //Holds logged-in user details
//   isCheckingAuth: true, //Used when checking if user is already logged in
//   isSigningUp: false, //Loading state for signup button
//   isLoggingIn: false,
//   socket: null, //Holds the socket.io connection
//   onlineUsers: [], //List of user IDs currently online

//   checkAuth: async () => { //check if user already logged in
//     try {
//       const res = await axiosInstance.get("/auth/check"); // Sends request to /auth/check
//       set({ authUser: res.data }); //If cookie session is valid → backend sends user info
//       get().connectSocket();
//     } catch (error) {
//       console.log("Error in authCheck:", error);
//       set({ authUser: null }); //If token/cookie invalid
//     } finally {
//       set({ isCheckingAuth: false });
//     }
//   },

//   signup: async (data) => {
//     set({ isSigningUp: true });
//     try {
//       const res = await axiosInstance.post("/auth/signup", data);
//       set({ authUser: res.data }); //Send user data to backend

//       toast.success("Account created successfully!");
//       get().connectSocket(); //Connect to socket.io
//     } catch (error) {
//       toast.error(error.response.data.message);
//     } finally {
//       set({ isSigningUp: false });
//     }
//   },

//   login: async (data) => {
//     set({ isLoggingIn: true });
//     try {
//       const res = await axiosInstance.post("/auth/login", data);
//       set({ authUser: res.data });

//       toast.success("Logged in successfully");

//       get().connectSocket();
//     } catch (error) {
//       toast.error(error.response.data.message);
//     } finally {
//       set({ isLoggingIn: false });
//     }
//   },

//   logout: async () => {
//     try {
//       await axiosInstance.post("/auth/logout");
//       set({ authUser: null }); //Tell backend to clear cookie session and Remove user from state
//       toast.success("Logged out successfully");
//       get().disconnectSocket();
//     } catch (error) {
//       toast.error("Error logging out");
//       console.log("Logout error:", error);
//     }
//   },

//   updateProfile: async (data) => {
//     try {
//       const res = await axiosInstance.put("/auth/update-profile", data);
//       set({ authUser: res.data });
//       toast.success("Profile updated successfully");
//     } catch (error) {
//       console.log("Error in update profile:", error);
//       toast.error(error.response.data.message);
//     }
//   },

//   connectSocket: () => {
//     const { authUser } = get(); //Only connect if user is logged in.
//     if (!authUser || get().socket?.connected) return;

//     const socket = io(BASE_URL, {
//       withCredentials: true, // this ensures cookies are sent with the connection
//     });

//     socket.connect();

//     set({ socket }); //Save socket connection globally.

//     // listen for online users event
//     socket.on("getOnlineUsers", (userIds) => {
//       set({ onlineUsers: userIds });
//     });
//   },

//   disconnectSocket: () => { //after logout
//     if (get().socket?.connected) get().socket.disconnect();
//   },

//   contacts: [],
//   isContactsLoading: false,

//   getContacts: async () => {
//     set({ isContactsLoading: true });

//     try {
//       const res = await axiosInstance.get("/auth/users");
//       set({ contacts: res.data });
//     } catch (error) {
//       console.log("Error fetching contacts:", error);
//     } finally {
//       set({ isContactsLoading: false });
//     }
//   },
// }));

import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { io } from "socket.io-client";

const BASE_URL =
  import.meta.env.MODE === "development"
    ? "http://localhost:3000"
    : "/";

export const useAuthStore = create((set, get) => ({
  authUser: null,
  isCheckingAuth: true,
  isSigningUp: false,
  isLoggingIn: false,

  socket: null,
  onlineUsers: [],

  // ---------------- AUTH CHECK ----------------
  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check");
      set({ authUser: res.data });

      get().connectSocket();
      get().getContacts();
    } catch (error) {
      console.log("AUTH CHECK ERROR:", error);
      set({ authUser: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  // ---------------- SIGNUP ----------------
  signup: async (data) => {
    set({ isSigningUp: true });
    try {
      const res = await axiosInstance.post("/auth/signup", data);
      set({ authUser: res.data });

      toast.success("Account created successfully!");
      get().connectSocket();
      get().getContacts();
    } catch (error) {
      console.log("SIGNUP ERROR:", error);
      toast.error(error?.response?.data?.message || "Signup failed");
    } finally {
      set({ isSigningUp: false });
    }
  },

  // ---------------- LOGIN ----------------
  login: async (data) => {
    set({ isLoggingIn: true });
    try {
      const res = await axiosInstance.post("/auth/login", data);
      set({ authUser: res.data });

      toast.success("Logged in successfully");
      get().connectSocket();
      get().getContacts();
    } catch (error) {
      console.log("LOGIN ERROR:", error);
      toast.error(error?.response?.data?.message || "Login failed");
    } finally {
      set({ isLoggingIn: false });
    }
  },

  // ---------------- LOGOUT ----------------
  logout: async () => {
    try {
      await axiosInstance.post("/auth/logout");
      set({ authUser: null });
      toast.success("Logged out successfully");
      get().disconnectSocket();
    } catch (error) {
      console.log("LOGOUT ERROR:", error);
      toast.error("Error logging out");
    }
  },

  // ---------------- PROFILE UPDATE ----------------
  updateProfile: async (data) => {
    try {
      const res = await axiosInstance.put("/auth/update-profile", data);
      set({ authUser: res.data });

      toast.success("Profile updated successfully");
    } catch (error) {
      console.log("UPDATE PROFILE ERROR:", error);
      toast.error(error?.response?.data?.message || "Profile update failed");
    }
  },

  // ---------------- SOCKET ----------------
  connectSocket: () => {
    const { authUser } = get();

    if (!authUser) return;
    if (get().socket?.connected) return;

    const socket = io(BASE_URL, {
      withCredentials: true,
    });

    socket.connect();
    set({ socket });

    socket.on("getOnlineUsers", (userIds) => {
      set({ onlineUsers: userIds });
    });
  },

  disconnectSocket: () => {
    if (get().socket?.connected) get().socket.disconnect();
  },

  // ---------------- CONTACTS ----------------
  contacts: [],
  isContactsLoading: false,

  getContacts: async () => {
    set({ isContactsLoading: true });

    try {
      const res = await axiosInstance.get("/auth/users");
      set({ contacts: res.data });
    } catch (error) {
      console.log("CONTACTS FETCH ERROR:", error);
    } finally {
      set({ isContactsLoading: false });
    }
  },
}));
