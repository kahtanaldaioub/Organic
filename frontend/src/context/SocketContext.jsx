import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { SOCKET_URL } from "../utils/config";
import { SocketContext } from "./contexts";

export const SocketProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) return undefined;

    const user = JSON.parse(storedUser);
    const socket = io(SOCKET_URL);
    socket.emit("join", user.id);

    socket.on("receiveMessage", (msg) => {
      setNotifications((previous) => [...previous, msg]);
    });

    return () => socket.disconnect();
  }, []);

  return (
    <SocketContext.Provider value={{ notifications, setNotifications }}>
      {children}
    </SocketContext.Provider>
  );
};
