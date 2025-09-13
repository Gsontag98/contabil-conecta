# 📊 Contábil Conecta

> **A Comunidade dos Profissionais Contábeis**

Uma plataforma moderna e colaborativa desenvolvida para conectar profissionais da área contábil, facilitando o compartilhamento de conhecimento, discussões especializadas e crescimento profissional.

## 🚀 Visão Geral

**Contábil Conecta** é uma aplicação web full-stack construída com React e TypeScript, oferecendo uma experiência rica e intuitiva para profissionais contábeis. A plataforma combina funcionalidades de fórum, base de conhecimento, sistema de aprendizado e networking profissional.

### ✨ Diferenciais

- **🎯 Especializada**: Foco exclusivo no universo contábil brasileiro
- **🏷️ Sistemas Integrados**: Filtros por sistemas contábeis (Domínio, SCI, Fortes, etc.)
- **📚 Aprendizado Estruturado**: Sistema de playlists educacionais tipo YouTube
- **💬 Comunidade Ativa**: Fórum com discussões especializadas por categoria
- **📧 Conteúdo Curado**: Sistema de newsletters profissionais

## 🏗️ Arquitetura Técnica

### Stack Principal
```
Frontend: React 18.3.1 + TypeScript
Build Tool: Vite
Routing: React Router DOM
Styling: Tailwind CSS + Glassmorphism
Icons: Lucide React
Database: Supabase (preparado)
State Management: React Context API
```

### Estrutura do Projeto
```
src/
├── components/          # Componentes reutilizáveis
│   ├── Header.tsx      # Navegação principal responsiva
│   ├── AuthModal.tsx   # Modal de autenticação
│   ├── NotificationDropdown.tsx
│   └── [+24 componentes]
├── contexts/           # Gerenciamento de estado
│   ├── AuthContext.tsx     # Autenticação
│   ├── DataContext.tsx     # Dados da aplicação
│   └── NotificationContext.tsx
├── pages/              # Páginas principais
│   ├── Home.tsx        # Landing page
│   ├── Forum.tsx       # Fórum de discussões
│   ├── Tutorials.tsx   # Base de conhecimento
│   ├── Profile.tsx     # Perfil do usuário
│   └── CreatePost.tsx  # Criação de conteúdo
└── App.tsx            # Componente principal
```

## 🎯 Funcionalidades Principais

### 1. 🔐 Sistema de Autenticação
- **Registro completo** com nome, email, senha e CRP opcional
- **Login seguro** com validação
- **Perfil personalizável** com avatar e informações profissionais
- **Sistema de reputação** baseado em contribuições

### 2. 💬 Fórum de Discussões
- **Categorias especializadas**:
  - 📋 Fiscal
  - 👥 Departamento Pessoal
  - 📊 Contábil
  - 💻 Tecnologia

- **Filtros avançados**:
  - Por sistema contábil (Domínio, SCI, Fortes, Sage, Thomson Reuters, etc.)
  - Por tipo de post (Discussão, Pergunta, Tutorial)
  - Por categoria
  - Por data e relevância

- **Funcionalidades sociais**:
  - ⬆️ Sistema de votação (upvote/downvote)
  - 💬 Comentários aninhados
  - 🏆 Melhor resposta
  - 👥 Seguir discussões
  - 🔖 Salvar posts

### 3. 📚 Base de Conhecimento (Tutoriais)
- **Conteúdo estruturado** por categorias
- **Busca avançada** por título, conteúdo e tags
- **Filtro por sistema contábil**
- **Avaliação de conteúdo** (curtidas)
- **Comentários e discussões**

### 4. 🎥 Sistema de Playlists (Tipo YouTube)
- **Playlists multimídia** com suporte a:
  - 📹 Vídeos (YouTube embed)
  - 📄 Documentos (PDF, Word, Excel)
  - 🔗 Links externos
  - 📝 Conteúdo textual

- **Funcionalidades avançadas**:
  - ▶️ Player inline para vídeos
  - 📊 Acompanhamento de progresso
  - 🏷️ Tags e categorização
  - 👥 Playlists públicas/privadas
  - 📈 Estatísticas de visualização

### 5. 📧 Sistema de Newsletters
- **Criação de newsletters** com editor rico
- **Upload de imagens** e mídia
- **Categorização por temas**
- **Sistema de assinatura**
- **Histórico de newsletters**

### 6. 🔔 Sistema de Notificações
- **Notificações em tempo real**:
  - 💬 Novas respostas em posts seguidos
  - 👍 Curtidas e votos recebidos
  - 📧 Novas newsletters
  - 🎯 Menções em discussões

- **Tipos de notificação**:
  - `like`: Curtidas recebidas
  - `comment`: Novos comentários
  - `mention`: Menções do usuário
  - `newsletter`: Novas newsletters
  - `follow`: Novos seguidores

### 7. 👤 Perfil do Usuário
- **Dashboard pessoal** com estatísticas
- **Abas organizadas**:
  - 📝 Meus Posts
  - 🔖 Posts Salvos
  - 🎥 Minhas Playlists
  - 📧 Newsletters Criadas

- **Estatísticas em tempo real**:
  - Total de posts criados
  - Curtidas recebidas
  - Comentários feitos
  - Playlists criadas

## 🎨 Design System

### Visual Identity
- **Glassmorphism** com efeito de vidro e blur
- **Gradientes dinâmicos** (azul → roxo)
- **Tipografia moderna** com hierarquia clara
- **Cores temáticas**:
  - Fiscal: Verde
  - DP: Azul
  - Contábil: Roxo
  - Tecnologia: Laranja

### Responsividade
- **Mobile-first** design
- **Breakpoints otimizados**:
  - Mobile: < 640px
  - Tablet: 640px - 1024px
  - Desktop: > 1024px
- **Header adaptivo** com menu hamburger
- **Layout fluido** em todos os dispositivos

## 🛣️ Trilha do Usuário

### 🌟 Usuário Novo (Não Autenticado)
1. **Landing Page**: Visualiza o valor da plataforma
2. **Exploração Limitada**: Pode ver posts e tutoriais (modo leitura)
3. **Call-to-Action**: Incentivos para se cadastrar
4. **Registro**: Modal de cadastro simples e intuitivo

### 🔑 Usuário Cadastrado
1. **Onboarding**: Personalização do perfil
2. **Exploração Total**: Acesso a todas as funcionalidades
3. **Primeiro Post**: Incentivos para criar conteúdo
4. **Engajamento**: Curtir, comentar, seguir discussões

### 🏆 Usuário Ativo
1. **Criação de Conteúdo**: Posts, tutoriais, playlists
2. **Networking**: Seguir outros profissionais
3. **Especialização**: Foco em áreas específicas
4. **Mentoria**: Ajudar outros usuários com experiência

### 👑 Usuário Expert
1. **Liderança**: Criar newsletters especializadas
2. **Educação**: Desenvolver playlists educacionais completas
3. **Influência**: Alto número de seguidores e engajamento
4. **Reconhecimento**: Status de especialista da comunidade

## 🔧 Configuração e Instalação

### Pré-requisitos
```bash
Node.js >= 18.0.0
npm >= 8.0.0
Git
```

### Instalação
```bash
# Clone o repositório
git clone [url-do-repositorio]
cd contabil-conecta

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev

# Build para produção
npm run build
```

### Variáveis de Ambiente
```env
# Supabase (quando integrado)
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Configurações da aplicação
VITE_APP_NAME="Contábil Conecta"
VITE_APP_VERSION="1.0.0"
```

## 📊 Métricas e KPIs

### Métricas de Usuário
- **MAU** (Monthly Active Users)
- **Retention Rate** (7, 30, 90 dias)
- **Time on Platform**
- **Posts per User**

### Métricas de Conteúdo
- **Posts Criados** por categoria
- **Engagement Rate** (curtidas, comentários)
- **Share Rate** de tutoriais
- **Playlist Completion Rate**

### Métricas de Negócio
- **User Growth Rate**
- **Content Quality Score**
- **Community Health Score**
- **Feature Adoption Rate**

## 🗺️ Roadmap Futuro

### Phase 2: Backend Real
- [ ] Integração completa com Supabase
- [ ] Autenticação real com JWT
- [ ] Sistema de permissões e roles
- [ ] API REST para mobile

### Phase 3: Features Avançadas
- [ ] Chat em tempo real
- [ ] Videoconferências integradas
- [ ] Sistema de certificações
- [ ] Marketplace de cursos

### Phase 4: Inteligência
- [ ] Recomendações por IA
- [ ] Chatbot especializado
- [ ] Análise de sentimento
- [ ] Auto-categorização de conteúdo

### Phase 5: Expansão
- [ ] App mobile nativo
- [ ] Integração com ERPs
- [ ] API pública para desenvolvedores
- [ ] White-label para empresas

## 🤝 Contribuição

### Padrões de Código
- **ESLint** + **Prettier** para formatação
- **TypeScript** estrito
- **Conventional Commits**
- **Component-driven development**

### Processo de Contribuição
1. Fork do projeto
2. Feature branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit das mudanças (`git commit -m 'Add: nova funcionalidade'`)
4. Push para branch (`git push origin feature/nova-funcionalidade`)
5. Pull Request com descrição detalhada

## 📄 Licença

Este projeto está licenciado sob a MIT License - veja o arquivo [LICENSE.md](LICENSE.md) para detalhes.

## 👥 Equipe

**Desenvolvido com ❤️ para a comunidade contábil brasileira**

### Contato
- 📧 **Email**: contato@contabilconecta.com.br
- 🌐 **Site**: [www.contabilconecta.com.br](https://contabilconecta.com.br)
- 💼 **LinkedIn**: [Contábil Conecta](https://linkedin.com/company/contabil-conecta)

---

**⚡ Transformando a forma como profissionais contábeis se conectam, aprendem e crescem juntos!**
