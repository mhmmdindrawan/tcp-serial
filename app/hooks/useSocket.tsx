import { useCallback, useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";

interface SocketOptions {
  baseUrl?: string;
}

const useSocket = (options: SocketOptions = {}) => {
  const [baseUrl] = useState<string>(
    options.baseUrl ?? "http://127.0.0.1:5000"
  );

  const createSocketInstance = useCallback((): Socket => {
    return io(baseUrl, {
      path: "/socket.io",
      transports: ["websocket"],
      timeout: 10000,
      // extraHeaders: {
      //   Authorization: "Anonymous",
      // },
    });
  }, [baseUrl]);

  const [socketInstance, setSocketInstance] =
    useState<Socket>(createSocketInstance);

  useEffect(() => {
    const newSocketInstance = createSocketInstance();
    newSocketInstance.on("connect", () => {
      console.log("Connected to server");
    });
    setSocketInstance(newSocketInstance);

    return () => {
      if (newSocketInstance.connected) {
        newSocketInstance.disconnect();
      }
    };
  }, [createSocketInstance]);

  return { socketInstance };
};

export default useSocket;
