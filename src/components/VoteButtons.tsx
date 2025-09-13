import React from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface VoteButtonsProps {
  votes: number;
  onUpvote: () => void;
  onDownvote: () => void;
  userVote?: number; // 1 for upvote, -1 for downvote, undefined for no vote
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function VoteButtons({ 
  votes, 
  onUpvote, 
  onDownvote, 
  userVote, 
  disabled = false,
  size = 'md' 
}: VoteButtonsProps) {
  const sizeClasses = {
    sm: {
      container: 'p-2',
      button: 'p-1',
      icon: 'h-3 w-3',
      text: 'text-xs'
    },
    md: {
      container: 'p-3',
      button: 'p-1.5',
      icon: 'h-4 w-4',
      text: 'text-sm'
    },
    lg: {
      container: 'p-4',
      button: 'p-2',
      icon: 'h-5 w-5',
      text: 'text-base'
    }
  };

  const classes = sizeClasses[size];

  return (
    <div className={`vote-container ${classes.container}`}>
      <button
        onClick={onUpvote}
        disabled={disabled}
        className={`
          vote-btn upvote ${classes.button} 
          ${userVote === 1 ? 'active-up' : ''}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <ChevronUp className={classes.icon} />
      </button>
      
      <span className={`
        vote-count ${classes.text}
        ${votes > 0 ? 'positive' : votes < 0 ? 'negative' : 'text-gray-300'}
      `}>
        {votes}
      </span>
      
      <button
        onClick={onDownvote}
        disabled={disabled}
        className={`
          vote-btn downvote ${classes.button}
          ${userVote === -1 ? 'active-down' : ''}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <ChevronDown className={classes.icon} />
      </button>
    </div>
  );
}
