import React from 'react';
import { UserPlus, UserMinus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface FollowButtonProps {
  userId: string;
  userName: string;
  compact?: boolean;
}

export default function FollowButton({ userId, userName, compact = false }: FollowButtonProps) {
  const { user, followUser, unfollowUser, isFollowing, isAuthenticated } = useAuth();

  // Não mostrar botão para próprio usuário ou se não autenticado
  if (!isAuthenticated || !user || user.id === userId) {
    return null;
  }

  const following = isFollowing(userId);

  const handleToggleFollow = () => {
    if (following) {
      unfollowUser(userId);
    } else {
      followUser(userId);
    }
  };

  if (compact) {
    return (
      <button
        onClick={handleToggleFollow}
        className={`
          flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200
          ${following 
            ? 'bg-red-500/15 text-red-400 hover:bg-red-500/25 border border-red-500/30' 
            : 'bg-blue-500/15 text-blue-400 hover:bg-blue-500/25 border border-blue-500/30'
          }
          hover:scale-105 hover:shadow-lg
        `}
      >
        {following ? (
          <>
            <UserMinus className="h-3 w-3" />
            <span>Seguindo</span>
          </>
        ) : (
          <>
            <UserPlus className="h-3 w-3" />
            <span>Seguir</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      onClick={handleToggleFollow}
      className={`
        action-button
        ${following 
          ? 'bg-red-600 hover:bg-red-700 text-white' 
          : 'action-button-primary'
        }
      `}
    >
      {following ? (
        <>
          <UserMinus className="h-4 w-4" />
          <span>Deixar de seguir</span>
        </>
      ) : (
        <>
          <UserPlus className="h-4 w-4" />
          <span>Seguir {userName}</span>
        </>
      )}
    </button>
  );
}
