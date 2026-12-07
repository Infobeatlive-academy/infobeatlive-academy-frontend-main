
'use client';

import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import Cookies from 'js-cookie';
import { getAccessToken } from '@/app/utils/account/auth';
import { SOCKET_BASE_URL } from '@/app/utils/account/auth';

let sharedSocket: Socket | null = null;

function getSocketClient(): Socket {
  if (!sharedSocket) {
    const token = getAccessToken();
    sharedSocket = io(SOCKET_BASE_URL, {
      transports: ['websocket', 'polling'],
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000,
      auth: token ? { token } : undefined,
    });
  }
  return sharedSocket;
}

export function useProgramCreationSocket(explicitUserId?: string | null) {
  const [isCreatingProgram, setIsCreatingProgram] = useState<boolean>(false);
  const [isConnected, setIsConnected] = useState<boolean>(false);

  useEffect(() => {
    const userId = explicitUserId || Cookies.get('userId') || '';
    if (!userId) return;

    const socket = getSocketClient();

    const joinRoom = () => {
      setIsConnected(true);
      socket.emit('join-user', { userId });
    };

    const handleDisconnect = () => {
      setIsConnected(false);
    };

    const handleUserJoined = (_payload: { roomId: string }) => {
      setIsConnected(true);
    };

    const handleNewProgram = (creating: boolean) => {
      setIsCreatingProgram(Boolean(creating));
    };

    if (socket.connected) {
      joinRoom();
    }

    socket.on('connect', joinRoom);
    socket.on('disconnect', handleDisconnect);
    socket.on('user-joined', handleUserJoined);
    socket.on('new-program', handleNewProgram);

    return () => {
      socket.off('connect', joinRoom);
      socket.off('disconnect', handleDisconnect);
      socket.off('user-joined', handleUserJoined);
      socket.off('new-program', handleNewProgram);
    };
  }, [explicitUserId]);

  return {
    isCreatingProgram,
    isConnected,
    setIsCreatingProgram,
  };
}
