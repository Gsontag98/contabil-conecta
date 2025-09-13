import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { User, Calendar, Trophy, MessageSquare, BookOpen, HelpCircle, TrendingUp, ArrowLeft } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import SupportButton from '../components/SupportButton';
import FollowButton from '../components/FollowButton';
import AttachmentViewer from '../components/AttachmentViewer';

interface UserProfile {
  id: string;
  name: string;
  avatar?: string;
  joinDate: Date;
  bio?: string;
  stats: {
    posts: number;
    answers: number;
    votes: number;
  };
}

export default function UserProfile() {
  const { userId } = useParams<{ userId: string }>();
  const { getPostsByUser, supportPost, posts } = useData();
  const { isAuthenticated } = useAuth();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<'posts' | 'answers'>('posts');
  
  const userPosts = userId ? getPostsByUser(userId) : [];
  
  // Mock user data - in real app, this would come from API
  useEffect(() => {
    if (userId) {
      // Find user from existing posts
      const foundUser = posts.find(post => post.author.id === userId)?.author;
      
      if (foundUser) {
        // Calculate stats
        const userPostsCount = posts.filter(post => post.author.id === userId && !post.isAnonymous).length;
        const userAnswersCount = posts.reduce((acc, post) => {
          if (post.answers) {
            return acc + post.answers.filter(answer => answer.author.id === userId).length;
          }
          return acc;
        }, 0);
        const totalVotes = posts
          .filter(post => post.author.id === userId && !post.isAnonymous)
          .reduce((acc, post) => acc + post.votes, 0);

        setUserProfile({
          id: foundUser.id,
          name: foundUser.name,
          avatar: foundUser.avatar,
          joinDate: new Date('2024-01-01'), // Mock date
          bio: 'Contador especializado em sistemas contábeis e compliance fiscal.',
          stats: {
            posts: userPostsCount,
            answers: userAnswersCount,
            votes: totalVotes
          }
        });
      }
    }
  }, [userId, posts]);

  // Get user answers
  const userAnswers = posts.reduce((acc, post) => {
    if (post.answers) {
      const answers = post.answers
        .filter(answer => answer.author.id === userId)
        .map(answer => ({ ...answer, postTitle: post.title, postId: post.id }));
      return [...acc, ...answers];
    }
    return acc;
  }, [] as any[]);

  if (!userProfile) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="glass-card rounded-2xl p-12 max-w-md mx-auto">
              <User className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-white mb-4">
                Usuário não encontrado
              </h1>
              <Link 
                to="/forum" 
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                Voltar ao fórum
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const getPostTypeIcon = (type: string) => {
    switch (type) {
      case 'question': return HelpCircle;
      case 'tutorial': return BookOpen;
      default: return MessageSquare;
    }
  };

  const getPostTypeColor = (type: string) => {
    switch (type) {
      case 'question': return 'text-yellow-400';
      case 'tutorial': return 'text-green-400';
      default: return 'text-blue-400';
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link 
            to="/forum" 
            className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Voltar ao fórum</span>
          </Link>
        </div>

        {/* Profile Card */}
        <div className="glass-card rounded-2xl relative overflow-hidden mb-8">
          <div className="absolute top-0 right-0 w-32 h-32 gradient-primary rounded-full blur-3xl opacity-20"></div>
          <div className="relative p-8">
            <div className="flex flex-col md:flex-row items-start space-y-6 md:space-y-0 md:space-x-8">
              {/* Avatar */}
              <img 
                src={userProfile.avatar || 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150'} 
                alt={userProfile.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-white/20 mx-auto md:mx-0"
              />
              
              {/* User Info */}
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold text-white mb-2">{userProfile.name}</h1>
                <p className="text-gray-300 mb-4">{userProfile.bio}</p>
                
                <div className="flex items-center justify-center md:justify-start space-x-2 text-sm text-gray-400 mb-6">
                  <Calendar className="h-4 w-4" />
                  <span>Membro desde {userProfile.joinDate.toLocaleDateString('pt-BR')}</span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{userProfile.stats.posts}</div>
                    <div className="text-sm text-gray-400">Posts</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{userProfile.stats.answers}</div>
                    <div className="text-sm text-gray-400">Respostas</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{userProfile.stats.votes}</div>
                    <div className="text-sm text-gray-400">Apoios</div>
                  </div>
                </div>

                {/* Follow Button */}
                {isAuthenticated && (
                  <FollowButton userId={userProfile.id} userName={userProfile.name} />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="border-b border-white/10">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('posts')}
                className={`px-6 py-4 text-sm font-medium transition-colors ${
                  activeTab === 'posts'
                    ? 'text-blue-400 border-b-2 border-blue-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Posts ({userPosts.length})
              </button>
              <button
                onClick={() => setActiveTab('answers')}
                className={`px-6 py-4 text-sm font-medium transition-colors ${
                  activeTab === 'answers'
                    ? 'text-blue-400 border-b-2 border-blue-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Respostas ({userAnswers.length})
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'posts' && (
              <div className="space-y-6">
                {userPosts.length === 0 ? (
                  <div className="text-center py-12">
                    <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-400">Nenhum post encontrado</p>
                  </div>
                ) : (
                  userPosts.map((post) => {
                    const IconComponent = getPostTypeIcon(post.type);
                    return (
                      <div key={post.id} className="glass border border-white/10 rounded-xl p-6 hover:glass-card transition-all">
                        <div className="flex items-start space-x-4">
                          <div className={`p-2 rounded-lg glass flex-shrink-0 ${getPostTypeColor(post.type)}`}>
                            <IconComponent className="h-5 w-5" />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <h3 className="text-lg font-semibold text-white mb-2 hover:text-blue-400 transition-colors">
                              <Link to={`/forum`}>{post.title}</Link>
                            </h3>
                            
                            <p className="text-gray-300 mb-4 line-clamp-2">{post.content}</p>
                            
                            {/* Tags */}
                            {post.tags && post.tags.length > 0 && (
                              <div className="flex flex-wrap gap-2 mb-4">
                                {post.tags.map((tag) => (
                                  <span 
                                    key={tag}
                                    className="px-2 py-1 bg-gray-700/50 text-gray-300 text-xs rounded-full"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}

                            {/* Attachments */}
                            {post.attachments && post.attachments.length > 0 && (
                              <AttachmentViewer 
                                attachments={post.attachments} 
                                compact={true}
                              />
                            )}
                            
                            <div className="flex items-center justify-between mt-4">
                              <div className="flex items-center space-x-4 text-sm text-gray-400">
                                <span>{post.createdAt.toLocaleDateString('pt-BR')}</span>
                                {post.answers && post.answers.length > 0 && (
                                  <>
                                    <span>•</span>
                                    <span>{post.answers.length} resposta{post.answers.length !== 1 ? 's' : ''}</span>
                                  </>
                                )}
                              </div>
                              
                              {isAuthenticated && (
                                <SupportButton 
                                  supportCount={post.votes}
                                  onSupport={() => supportPost(post.id)}
                                  size="sm"
                                />
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {activeTab === 'answers' && (
              <div className="space-y-6">
                {userAnswers.length === 0 ? (
                  <div className="text-center py-12">
                    <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-400">Nenhuma resposta encontrada</p>
                  </div>
                ) : (
                  userAnswers.map((answer) => (
                    <div key={answer.id} className="glass border border-white/10 rounded-xl p-6 hover:glass-card transition-all">
                      <div className="mb-3">
                        <Link 
                          to={`/forum`}
                          className="text-sm text-gray-400 hover:text-blue-400 transition-colors"
                        >
                          Resposta em: <span className="text-white">{answer.postTitle}</span>
                        </Link>
                      </div>
                      
                      <div className="prose prose-invert max-w-none mb-4">
                        <p className="text-gray-300">{answer.content}</p>
                      </div>

                      {/* Answer Attachments */}
                      {answer.attachments && answer.attachments.length > 0 && (
                        <AttachmentViewer 
                          attachments={answer.attachments} 
                          compact={true}
                        />
                      )}
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-sm text-gray-400">
                          <span>{answer.createdAt.toLocaleDateString('pt-BR')}</span>
                          {answer.isBest && (
                            <>
                              <span>•</span>
                              <span className="text-green-400 flex items-center space-x-1">
                                <Trophy className="h-3 w-3" />
                                <span>Melhor Resposta</span>
                              </span>
                            </>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-1 text-sm text-gray-400">
                          <TrendingUp className="h-4 w-4" />
                          <span>{answer.votes} apoios</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
