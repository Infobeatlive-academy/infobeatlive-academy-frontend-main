'use client';

import { useEffect, useState, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import Cookies from 'js-cookie';
import { getAccessToken } from '@/app/utils/account/auth';
import { SOCKET_BASE_URL } from '@/app/utils/account/auth';

let sharedTopicSocket: Socket | null = null;

function getTopicSocketClient(): Socket {
  if (!sharedTopicSocket) {
    const token = getAccessToken();
    sharedTopicSocket = io(SOCKET_BASE_URL, {
      transports: ['websocket', 'polling'],
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000,
      auth: token ? { token } : undefined,
    });
  }
  return sharedTopicSocket;
}

export function useTopicCreationSocket(
  explicitUserId?: string | null,
  onTopicCreated?: () => void
) {
  const [isCreatingTopic, setIsCreatingTopic] = useState<boolean>(false);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const onTopicCreatedRef = useRef(onTopicCreated);
  onTopicCreatedRef.current = onTopicCreated;

  useEffect(() => {
    const userId = explicitUserId || Cookies.get('userId') || '';
    if (!userId) return;

    const socket = getTopicSocketClient();

    const joinRoom = () => {
      setIsConnected(true);
      socket.emit('join-user', { userId });
    };

    const handleDisconnect = () => {
      setIsConnected(false);
    };

    const handleNewTopic = (creating: boolean) => {
      const nextState = Boolean(creating);
      setIsCreatingTopic((prev) => {
        if (prev && !nextState) {
          onTopicCreatedRef.current?.();
        }
        return nextState;
      });
    };

    if (socket.connected) {
      joinRoom();
    }

    socket.on('connect', joinRoom);
    socket.on('disconnect', handleDisconnect);
    socket.on('new-topic', handleNewTopic);

    return () => {
      socket.off('connect', joinRoom);
      socket.off('disconnect', handleDisconnect);
      socket.off('new-topic', handleNewTopic);
    };
  }, [explicitUserId]);

  return {
    isCreatingTopic,
    isConnected,
    setIsCreatingTopic,
  };
}