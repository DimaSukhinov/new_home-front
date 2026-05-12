import {message} from 'antd';
import {ReactNode, useCallback, useEffect, useState} from 'react';

type MessageType = 'success' | 'error' | 'warning' | 'info';
type MessageConfig = {
  type: MessageType;
  content: ReactNode;
  duration?: number;
};

export const useMessage = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [messageQueue, setMessageQueue] = useState<MessageConfig[]>([]);

  useEffect(() => {
    if (messageQueue.length > 0) {
      const {type, content, duration} = messageQueue[0];
      messageApi.open({type, content, duration: duration || 3});
      setMessageQueue(prev => prev.slice(1));
    }
  }, [messageQueue, messageApi]);

  const showMessage = useCallback(
    (type: MessageType, content: ReactNode, duration?: number) => {
      setMessageQueue(prev => [...prev, {type, content, duration}]);
    },
    []
  );

  const success = useCallback(
    (content: ReactNode, duration?: number) => {
      showMessage('success', content, duration);
    },
    [showMessage]
  );

  const error = useCallback(
    (content: ReactNode, duration?: number) => {
      showMessage('error', content, duration);
    },
    [showMessage]
  );

  const warning = useCallback(
    (content: ReactNode, duration?: number) => {
      showMessage('warning', content, duration);
    },
    [showMessage]
  );

  const info = useCallback(
    (content: ReactNode, duration?: number) => {
      showMessage('info', content, duration);
    },
    [showMessage]
  );

  return {
    contextHolder,
    success,
    error,
    warning,
    info,
    showMessage,
  };
};
