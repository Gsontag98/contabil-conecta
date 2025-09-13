import { createContext, useContext, useState, ReactNode } from 'react';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: string;
  actionUrl?: string;
  actionText?: string;
  fromUser?: string;
  relatedPostId?: string;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'id' | 'isRead' | 'createdAt'>) => void;
  markAsRead: (notificationId: string) => void;
  markAllAsRead: () => void;
  removeNotification: (notificationId: string) => void;
  clearAllNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

interface NotificationProviderProps {
  children: ReactNode;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([
    // Notificações mockadas para demonstração
    {
      id: '1',
      title: 'Nova resposta no seu post',
      message: 'Carlos Silva respondeu ao seu post sobre "SPED Fiscal"',
      type: 'info',
      isRead: false,
      createdAt: new Date(Date.now() - 3600000).toISOString(), // 1 hora atrás
      fromUser: 'Carlos Silva',
      actionUrl: '/forum/1',
      actionText: 'Ver resposta'
    },
    {
      id: '2',
      title: 'Sua resposta foi marcada como melhor!',
      message: 'Parabéns! Sua resposta no tópico "Dúvidas sobre IRPJ" foi escolhida como a melhor resposta.',
      type: 'success',
      isRead: false,
      createdAt: new Date(Date.now() - 7200000).toISOString(), // 2 horas atrás
      actionUrl: '/forum/2',
      actionText: 'Ver post'
    },
    {
      id: '3',
      title: 'Novo tutorial disponível',
      message: 'Um novo tutorial sobre "Configuração do SPED Contábil" foi publicado por Ana Costa.',
      type: 'info',
      isRead: true,
      createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 dia atrás
      fromUser: 'Ana Costa',
      actionUrl: '/tutoriais',
      actionText: 'Ver tutorial'
    },
    {
      id: '4',
      title: 'Prazo importante se aproxima',
      message: 'Lembrete: O prazo para entrega do SPED Fiscal é em 3 dias (31/01/2024).',
      type: 'warning',
      isRead: false,
      createdAt: new Date(Date.now() - 1800000).toISOString(), // 30 minutos atrás
    },
    {
      id: '5',
      title: 'Sistema atualizado',
      message: 'A plataforma foi atualizada com novas funcionalidades. Confira as novidades!',
      type: 'success',
      isRead: true,
      createdAt: new Date(Date.now() - 172800000).toISOString(), // 2 dias atrás
      actionUrl: '/',
      actionText: 'Ver novidades'
    }
  ]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const addNotification = (notificationData: Omit<Notification, 'id' | 'isRead' | 'createdAt'>) => {
    const newNotification: Notification = {
      ...notificationData,
      id: Date.now().toString(),
      isRead: false,
      createdAt: new Date().toISOString()
    };
    
    setNotifications(prev => [newNotification, ...prev]);
  };

  const markAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, isRead: true }))
    );
  };

  const removeNotification = (notificationId: string) => {
    setNotifications(prev => 
      prev.filter(notification => notification.id !== notificationId)
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const value: NotificationContextType = {
    notifications,
    unreadCount,
    addNotification,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearAllNotifications
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};
