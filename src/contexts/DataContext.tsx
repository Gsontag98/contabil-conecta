import { createContext, useContext, useState, ReactNode } from 'react';

export interface Attachment {
  id: string;
  name: string;
  type: string;
  url: string;
  size: number;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  authorId: string;
  category: string;
  system: string;
  type: 'discussion' | 'question' | 'tutorial';
  tags: string[];
  votes: number;
  answers?: Answer[];
  bestAnswer?: string;
  createdAt: string;
  saved?: boolean;
}

export interface Answer {
  id: string;
  content: string;
  author: string;
  authorId: string;
  votes: number;
  createdAt: string;
  isBest?: boolean;
}

export interface PlaylistItem {
  id: string;
  type: 'post' | 'video' | 'document' | 'link';
  title: string;
  description?: string;
  content?: string; // Para posts ou links
  url?: string; // Para vídeos do YouTube, links externos
  fileUrl?: string; // Para documentos/arquivos enviados
  fileName?: string; // Nome do arquivo original
  fileSize?: number; // Tamanho do arquivo em bytes
  fileType?: string; // Tipo MIME do arquivo
  thumbnail?: string; // URL da thumbnail (para vídeos)
  duration?: string; // Duração do vídeo (formato HH:MM:SS)
  postId?: string; // Referência para posts existentes
  addedAt: string;
  addedBy: string;
  order: number; // Ordem na playlist
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  authorId: string;
  author: string;
  tags: string[];
  privacy: 'public' | 'private' | 'followers';
  items: PlaylistItem[]; // Mudança de postIds para items
  createdAt: string;
  updatedAt: string;
  totalDuration?: string; // Duração total se contiver vídeos
}

export interface Newsletter {
  id: string;
  title: string;
  content: string;
  authorId: string;
  privacy: 'public' | 'private' | 'followers';
  createdAt: Date;
  updatedAt: Date;
  subscriberIds: string[];
  isPublished: boolean;
  coverImage?: string;
  tags: string[];
}

interface DataContextType {
  posts: Post[];
  playlists: Playlist[];
  newsletters: Newsletter[];
  addPost: (post: Omit<Post, 'id' | 'createdAt' | 'updatedAt' | 'votes' | 'answers'>) => void;
  addAnswer: (postId: string, content: string) => void;
  markBestAnswer: (postId: string, answerId: string) => void;
  votePost: (postId: string, vote: number) => void;
  voteAnswer: (postId: string, answerId: string, vote: number) => void;
  supportPost: (postId: string) => void;
  supportAnswer: (postId: string, answerId: string) => void;
  getPostsByUser: (userId: string) => Post[];
  editPost: (postId: string, updates: { title?: string; content?: string; category?: 'fiscal' | 'dp' | 'contabil' | 'tecnologia'; type?: 'question' | 'discussion' | 'tutorial'; systems?: string[]; tags?: string[] }) => void;
  deletePost: (postId: string) => void;
  editAnswer: (postId: string, answerId: string, content: string) => void;
  deleteAnswer: (postId: string, answerId: string) => void;
  searchPosts: (query: string, filters?: { category?: string; systems?: string[]; type?: string }) => Post[];
  savePost: (postId: string) => void;
  isPostSaved: (postId: string) => boolean;
  getSavedPosts: () => Post[];
  // Playlist methods
  createPlaylist: (playlist: Omit<Playlist, 'id' | 'createdAt' | 'updatedAt'>) => void;
  editPlaylist: (playlistId: string, updates: Partial<Omit<Playlist, 'id' | 'authorId' | 'createdAt'>>) => void;
  deletePlaylist: (playlistId: string) => void;
  addPostToPlaylist: (playlistId: string, postId: string) => void;
  removePostFromPlaylist: (playlistId: string, postId: string) => void;
  getPlaylistsByUser: (userId: string) => Playlist[];
  getPublicPlaylists: () => Playlist[];
  // Newsletter methods
  createNewsletter: (newsletter: Omit<Newsletter, 'id' | 'createdAt' | 'updatedAt' | 'subscriberIds' | 'isPublished'>) => void;
  editNewsletter: (newsletterId: string, updates: Partial<Omit<Newsletter, 'id' | 'authorId' | 'createdAt' | 'subscriberIds'>>) => void;
  deleteNewsletter: (newsletterId: string) => void;
  publishNewsletter: (newsletterId: string) => void;
  subscribeToNewsletter: (newsletterId: string) => void;
  unsubscribeFromNewsletter: (newsletterId: string) => void;
  getNewslettersByUser: (userId: string) => Newsletter[];
  getPublicNewsletters: () => Newsletter[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Dados mockados iniciais
const mockPosts: Post[] = [
  {
    id: '1',
    title: 'Como configurar integração eSocial no Domínio Sistemas?',
    content: 'Estou com dificuldades para configurar a integração do eSocial no sistema Domínio. Alguém pode me ajudar com o passo a passo?',
    author: 'João Santos',
    authorId: '2',
    category: 'dp',
    type: 'question',
    system: 'Domínio',
    tags: ['eSocial', 'integração', 'configuração'],
    createdAt: '2024-01-15T10:00:00Z',
    votes: 5,
    answers: [
      {
        id: '1',
        content: 'Você precisa primeiro configurar os certificados digitais no menu Configurações > Certificados. Depois vá em Parâmetros > eSocial e configure os dados da empresa.',
        author: 'Ana Silva',
        authorId: '1',
        votes: 8,
        createdAt: '2024-01-15T10:30:00Z',
        isBest: false
      }
    ]
  },
  {
    id: '2',
    title: 'Tutorial: Apuração de ICMS no SCI Sistemas',
    content: 'Neste tutorial vou mostrar como fazer a apuração correta do ICMS no sistema SCI, incluindo as particularidades para empresas do Simples Nacional.',
    author: 'Ana Silva',
    authorId: '1',
    category: 'fiscal',
    type: 'tutorial',
    system: 'SCI',
    tags: ['ICMS', 'apuração', 'simples nacional'],
    createdAt: '2024-01-14T09:00:00Z',
    votes: 12
  },
  {
    id: '3',
    title: 'Dúvida sobre classificação contábil de despesas com TI',
    content: 'Como vocês classificam despesas com software e licenças de TI? Vai como despesa operacional ou como ativo intangível?',
    author: 'Carlos Oliveira',
    authorId: '3',
    category: 'contabil',
    type: 'question',
    system: 'Fortes',
    tags: ['classificação', 'despesas', 'TI', 'ativo intangível'],
    createdAt: '2024-01-13T14:20:00Z',
    votes: 3
  }
];

export function DataProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(mockPosts);
  const [savedPosts, setSavedPosts] = useState<string[]>([]);
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [newsletters, setNewsletters] = useState<Newsletter[]>([]);

  const addPost = (postData: Omit<Post, 'id' | 'createdAt' | 'votes'>) => {
    const newPost: Post = {
      ...postData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      votes: 0
    };
    setPosts(prev => [newPost, ...prev]);
  };

  const addAnswer = (postId: string, content: string) => {
    const newAnswer: Answer = {
      id: Date.now().toString(),
      content,
      author: 'Ana Silva',
      authorId: '1',
      votes: 0,
      createdAt: new Date().toISOString(),
      isBest: false
    };

    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          answers: post.answers ? [...post.answers, newAnswer] : [newAnswer]
        };
      }
      return post;
    }));
  };

  const markBestAnswer = (postId: string, answerId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          bestAnswerId: answerId,
          answers: post.answers?.map(answer => ({
            ...answer,
            isBest: answer.id === answerId
          }))
        };
      }
      return post;
    }));
  };

  const votePost = (postId: string, vote: number) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return { ...post, votes: post.votes + vote };
      }
      return post;
    }));
  };

  const voteAnswer = (postId: string, answerId: string, vote: number) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId && post.answers) {
        return {
          ...post,
          answers: post.answers.map(answer => 
            answer.id === answerId 
              ? { ...answer, votes: answer.votes + vote }
              : answer
          )
        };
      }
      return post;
    }));
  };

  const supportPost = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        // Simular toggle de apoio (aqui você implementaria lógica de verificar se usuário já apoiou)
        const isCurrentlySupported = false; // Implementar verificação real
        return { 
          ...post, 
          votes: isCurrentlySupported ? post.votes - 1 : post.votes + 1,
          // Adicionar array de usuários que apoiaram se necessário
        };
      }
      return post;
    }));
  };

  const supportAnswer = (postId: string, answerId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId && post.answers) {
        return {
          ...post,
          answers: post.answers.map(answer => 
            answer.id === answerId 
              ? { 
                  ...answer, 
                  votes: answer.votes + 1 // Simplificado - implementar toggle real
                }
              : answer
          )
        };
      }
      return post;
    }));
  };

  const searchPosts = (query: string, filters?: { category?: string; systems?: string[]; type?: string }) => {
    return posts.filter(post => {
      const matchesQuery = query === '' || 
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.content.toLowerCase().includes(query.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()));

      const matchesCategory = !filters?.category || post.category === filters.category;
      const matchesSystems = !filters?.systems?.length || 
        filters.systems.includes(post.system);
      const matchesType = !filters?.type || post.type === filters.type;

      return matchesQuery && matchesCategory && matchesSystems && matchesType;
    });
  };


  const getPostsByUser = (userId: string) => {
    return posts.filter(post => post.authorId === userId);
  };

  // Editar post - apenas autor pode editar
  const editPost = (postId: string, updates: { title?: string; content?: string; category?: 'fiscal' | 'dp' | 'contabil' | 'tecnologia'; type?: 'question' | 'discussion' | 'tutorial'; system?: string; tags?: string[] }) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const updatedPost = { ...post, ...updates };
        return updatedPost;
      }
      return post;
    }));
  };

  // Excluir post - apenas autor pode excluir
  const deletePost = (postId: string) => {
    setPosts(prev => prev.filter(post => post.id !== postId));
  };

  // Editar resposta - apenas autor pode editar
  const editAnswer = (postId: string, answerId: string, content: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId && post.answers) {
        return {
          ...post,
          answers: post.answers.map(answer => 
            answer.id === answerId 
              ? { ...answer, content, updatedAt: new Date() }
              : answer
          )
        };
      }
      return post;
    }));
  };

  // Excluir resposta - apenas autor pode excluir
  const deleteAnswer = (postId: string, answerId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId && post.answers) {
        return {
          ...post,
          answers: post.answers.filter(answer => answer.id !== answerId)
        };
      }
      return post;
    }));
  };

  // Salvar/dessalvar post
  const savePost = (postId: string) => {
    setSavedPosts(prev => 
      prev.includes(postId) 
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  // Verificar se post está salvo
  const isPostSaved = (postId: string) => {
    return savedPosts.includes(postId);
  };

  // Buscar posts salvos
  const getSavedPosts = () => {
    return posts.filter(post => savedPosts.includes(post.id));
  };

  // ============ PLAYLIST METHODS ============
  const createPlaylist = (playlistData: Omit<Playlist, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newPlaylist: Playlist = {
      ...playlistData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setPlaylists(prev => [newPlaylist, ...prev]);
  };

  const editPlaylist = (playlistId: string, updates: Partial<Omit<Playlist, 'id' | 'authorId' | 'createdAt'>>) => {
    setPlaylists(prev => prev.map(playlist => 
      playlist.id === playlistId 
        ? { ...playlist, ...updates, updatedAt: new Date().toISOString() }
        : playlist
    ));
  };

  const deletePlaylist = (playlistId: string) => {
    setPlaylists(prev => prev.filter(playlist => playlist.id !== playlistId));
  };

  const addPostToPlaylist = (playlistId: string, postId: string) => {
    setPlaylists(prev => prev.map(playlist => 
      playlist.id === playlistId 
        ? { 
            ...playlist, 
            items: playlist.items.some(item => item.type === 'post' && item.postId === postId)
              ? playlist.items 
              : [...playlist.items, {
                  id: `post-${postId}`,
                  type: 'post' as const,
                  title: 'Post',
                  postId,
                  addedAt: new Date().toISOString(),
                  addedBy: 'Sistema',
                  order: playlist.items.length
                }],
            updatedAt: new Date().toISOString()
          }
        : playlist
    ));
  };

  const removePostFromPlaylist = (playlistId: string, postId: string) => {
    setPlaylists(prev => prev.map(playlist => 
      playlist.id === playlistId 
        ? { 
            ...playlist, 
            items: playlist.items.filter(item => !(item.type === 'post' && item.postId === postId)),
            updatedAt: new Date().toISOString()
          }
        : playlist
    ));
  };

  const getPlaylistsByUser = (userId: string) => {
    return playlists.filter(playlist => playlist.authorId === userId);
  };

  const getPublicPlaylists = () => {
    return playlists.filter(playlist => playlist.privacy === 'public');
  };

  // ============ NEWSLETTER METHODS ============
  const createNewsletter = (newsletterData: Omit<Newsletter, 'id' | 'createdAt' | 'updatedAt' | 'subscriberIds' | 'isPublished'>) => {
    const newNewsletter: Newsletter = {
      ...newsletterData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
      subscriberIds: [],
      isPublished: false
    };
    setNewsletters(prev => [newNewsletter, ...prev]);
  };

  const editNewsletter = (newsletterId: string, updates: Partial<Omit<Newsletter, 'id' | 'authorId' | 'createdAt' | 'subscriberIds'>>) => {
    setNewsletters(prev => prev.map(newsletter => 
      newsletter.id === newsletterId 
        ? { ...newsletter, ...updates, updatedAt: new Date() }
        : newsletter
    ));
  };

  const deleteNewsletter = (newsletterId: string) => {
    setNewsletters(prev => prev.filter(newsletter => newsletter.id !== newsletterId));
  };

  const publishNewsletter = (newsletterId: string) => {
    setNewsletters(prev => prev.map(newsletter => 
      newsletter.id === newsletterId 
        ? { ...newsletter, isPublished: true, updatedAt: new Date() }
        : newsletter
    ));
  };

  const subscribeToNewsletter = (newsletterId: string) => {
    const currentUserId = '1'; // Mock - usar user real depois
    setNewsletters(prev => prev.map(newsletter => 
      newsletter.id === newsletterId 
        ? { 
            ...newsletter, 
            subscriberIds: newsletter.subscriberIds.includes(currentUserId)
              ? newsletter.subscriberIds
              : [...newsletter.subscriberIds, currentUserId]
          }
        : newsletter
    ));
  };

  const unsubscribeFromNewsletter = (newsletterId: string) => {
    const currentUserId = '1'; // Mock - usar user real depois
    setNewsletters(prev => prev.map(newsletter => 
      newsletter.id === newsletterId 
        ? { 
            ...newsletter, 
            subscriberIds: newsletter.subscriberIds.filter(id => id !== currentUserId)
          }
        : newsletter
    ));
  };

  const getNewslettersByUser = (userId: string) => {
    return newsletters.filter(newsletter => newsletter.authorId === userId);
  };

  const getPublicNewsletters = () => {
    return newsletters.filter(newsletter => newsletter.privacy === 'public' && newsletter.isPublished);
  };

  return (
    <DataContext.Provider value={{
      posts,
      playlists,
      newsletters,
      addPost,
      addAnswer,
      markBestAnswer,
      votePost,
      voteAnswer,
      supportPost,
      supportAnswer,
      getPostsByUser,
      editPost,
      deletePost,
      editAnswer,
      deleteAnswer,
      searchPosts,
      savePost,
      isPostSaved,
      getSavedPosts,
      // Playlist methods
      createPlaylist,
      editPlaylist,
      deletePlaylist,
      addPostToPlaylist,
      removePostFromPlaylist,
      getPlaylistsByUser,
      getPublicPlaylists,
      // Newsletter methods
      createNewsletter,
      editNewsletter,
      deleteNewsletter,
      publishNewsletter,
      subscribeToNewsletter,
      unsubscribeFromNewsletter,
      getNewslettersByUser,
      getPublicNewsletters
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}