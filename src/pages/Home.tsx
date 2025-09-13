import { Link } from 'react-router-dom';
import { MessageSquare, BookOpen, Users, TrendingUp, ChevronRight, Zap, Target, Globe } from 'lucide-react';
import { useData } from '../contexts/DataContext';

export default function Home() {
  const { posts } = useData();
  
  const recentPosts = posts.slice(0, 3);
  const stats = {
    discussions: posts.filter(p => p.type === 'discussion' || p.type === 'question').length,
    tutorials: posts.filter(p => p.type === 'tutorial').length,
    users: 1247,
    answers: 892
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-20 left-10 w-72 h-72 gradient-primary rounded-full blur-3xl opacity-20 float-animation"></div>
        <div className="absolute top-40 right-20 w-96 h-96 gradient-secondary rounded-full blur-3xl opacity-15 float-animation" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 left-1/3 w-64 h-64 gradient-accent rounded-full blur-3xl opacity-20 float-animation" style={{animationDelay: '4s'}}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 glass-card px-4 py-2 rounded-full mb-8">
              <Zap className="h-4 w-4 text-yellow-400" />
              <span className="text-sm text-white">A Comunidade dos Profissionais Contábeis</span>
            </div>
            
            <div className="glass-card p-8 rounded-3xl mb-8">
              <h1 className="text-5xl md:text-7xl font-bold mb-8">
                <span className="text-white drop-shadow-lg">Conecte-se com</span>
                <br />
                <span className="text-white drop-shadow-lg neon-text">
                  Especialistas
                </span>
              </h1>
              
              <p className="text-xl text-white mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
                Compartilhe conhecimento prático, tire dúvidas específicas e encontre soluções 
                para os sistemas contábeis que você usa no dia a dia.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/forum"
                className="gradient-primary text-white px-8 py-4 rounded-xl hover:shadow-2xl transition-all duration-300 inline-flex items-center justify-center font-medium btn-hover-scale glow-purple"
              >
                <MessageSquare className="mr-3 h-5 w-5" />
                Explorar Discussões
              </Link>
              <Link
                to="/tutoriais"
                className="glass-card text-white px-8 py-4 rounded-xl hover:shadow-xl transition-all duration-300 inline-flex items-center justify-center font-medium btn-hover-scale border border-white/20"
              >
                <BookOpen className="mr-3 h-5 w-5" />
                Ver Tutoriais
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: MessageSquare, value: stats.discussions, label: 'Discussões', color: 'gradient-primary' },
              { icon: BookOpen, value: stats.tutorials, label: 'Tutoriais', color: 'gradient-success' },
              { icon: Users, value: stats.users, label: 'Membros', color: 'gradient-secondary' },
              { icon: TrendingUp, value: stats.answers, label: 'Respostas', color: 'gradient-warning' }
            ].map((stat, index) => (
              <div key={index} className="glass-card p-6 rounded-2xl text-center card-hover">
                <div className={`${stat.color} p-4 rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center`}>
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-white">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Discussões Recentes</h2>
              <p className="text-white">Veja o que a comunidade está discutindo</p>
            </div>
            <Link
              to="/forum"
              className="text-blue-400 hover:text-blue-300 flex items-center transition-colors font-medium"
            >
              Ver todas <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid gap-6">
            {recentPosts.map((post) => (
              <div key={post.id} className="glass-card p-6 rounded-2xl card-hover">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        post.category === 'fiscal' ? 'gradient-warning text-white' :
                        post.category === 'dp' ? 'gradient-primary text-white' :
                        post.category === 'contabil' ? 'gradient-success text-white' :
                        'gradient-secondary text-white'
                      }`}>
                        {post.category === 'fiscal' ? 'Fiscal' :
                         post.category === 'dp' ? 'Departamento Pessoal' :
                         post.category === 'contabil' ? 'Contábil' : 'Tecnologia'}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        post.type === 'question' ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30' :
                        post.type === 'tutorial' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                        'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                      }`}>
                        {post.type === 'question' ? 'Pergunta' :
                         post.type === 'tutorial' ? 'Tutorial' : 'Discussão'}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-white mb-3 hover:text-blue-400 cursor-pointer transition-colors">
                      {post.title}
                    </h3>
                    
                    <p className="text-white mb-4 line-clamp-2">
                      {post.content}
                    </p>

                    {post.system && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span
                          className="px-3 py-1 bg-blue-500/20 text-blue-300 text-sm rounded-full border border-blue-500/30"
                        >
                          {post.system}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center space-x-4 text-sm text-white">
                      <div className="flex items-center space-x-2">
                        <div className="h-6 w-6 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-xs font-medium text-white">
                          {post.author.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-white">{post.author}</span>
                      </div>
                      <span>•</span>
                      <span>{new Date(post.createdAt).toLocaleDateString('pt-BR')}</span>
                      {post.system && (
                        <>
                          <span>•</span>
                          <span>Sistema: {post.system}</span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-white ml-4">
                    <div className="glass p-2 rounded-xl">
                      <TrendingUp className="h-4 w-4 text-blue-400" />
                    </div>
                    <span className="text-white font-medium">{post.votes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-purple-900/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Por que usar o Contábil Conecta?
            </h2>
            <p className="text-xl text-white max-w-2xl mx-auto">
              A plataforma foi criada especificamente para profissionais contábeis
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'Discussões Específicas',
                description: 'Foco total em questões contábeis, fiscais e de departamento pessoal. Nada de perder tempo com assuntos irrelevantes.',
                color: 'gradient-primary'
              },
              {
                icon: BookOpen,
                title: 'Filtro por Sistema',
                description: 'Encontre soluções específicas para o sistema contábil que você usa. Domínio, SCI, Fortes, Alterdata e muito mais.',
                color: 'gradient-success'
              },
              {
                icon: Globe,
                title: 'Comunidade Ativa',
                description: 'Conecte-se com profissionais experientes e compartilhe seu conhecimento. Cresça junto com a comunidade.',
                color: 'gradient-secondary'
              }
            ].map((feature, index) => (
              <div key={index} className="glass-card p-8 rounded-2xl text-center card-hover">
                <div className={`${feature.color} p-4 rounded-2xl w-16 h-16 mx-auto mb-6 flex items-center justify-center`}>
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-white leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}