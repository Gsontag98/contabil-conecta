import { Heart, ThumbsUp } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface SupportButtonProps {
  supportCount: number;
  onSupport: () => void;
  isSupported?: boolean;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'heart' | 'thumbs';
}

export default function SupportButton({ 
  supportCount, 
  onSupport, 
  isSupported = false,
  disabled = false,
  size = 'md',
  variant = 'heart'
}: SupportButtonProps) {
  const { isAuthenticated } = useAuth();

  const sizeClasses = {
    sm: {
      button: 'px-3 py-1.5',
      icon: 'h-3 w-3',
      text: 'text-xs'
    },
    md: {
      button: 'px-4 py-2',
      icon: 'h-4 w-4',
      text: 'text-sm'
    },
    lg: {
      button: 'px-5 py-2.5',
      icon: 'h-5 w-5',
      text: 'text-base'
    }
  };

  const classes = sizeClasses[size];
  const Icon = variant === 'heart' ? Heart : ThumbsUp;

  if (!isAuthenticated) {
    return (
      <div className={`flex items-center gap-2 ${classes.button} glass rounded-lg`}>
        <Icon className={`${classes.icon} text-gray-400`} />
        <span className={`${classes.text} text-gray-300 font-medium`}>
          {supportCount} {supportCount === 1 ? 'apoio' : 'apoios'}
        </span>
      </div>
    );
  }

  return (
    <button
      onClick={onSupport}
      disabled={disabled}
      className={`
        flex items-center gap-2 ${classes.button} rounded-lg font-medium transition-all duration-200
        ${isSupported 
          ? 'bg-pink-500/20 text-pink-400 border border-pink-500/30 hover:bg-pink-500/25' 
          : 'glass text-gray-400 hover:bg-pink-500/10 hover:text-pink-400 hover:border-pink-500/20'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 hover:shadow-lg'}
      `}
    >
      <Icon 
        className={`${classes.icon} ${isSupported ? 'fill-current' : ''}`} 
      />
      <span className={classes.text}>
        {isSupported ? 'Apoiado' : 'Apoiar'} ({supportCount})
      </span>
    </button>
  );
}
