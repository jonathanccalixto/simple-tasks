# Task Management with External API Integration

Demonstração de integração com API externa, atualização em tempo real sem reload, e uso de componentes modernos.

## 🚀 Tecnologias

- **Ruby on Rails 8.1.2**
- **Stimulus.js** - JavaScript framework para interatividade
- **ViewComponent** - Componentes reutilizáveis para views
- **Tailwind CSS** - Estilização
- **Flowbite** - Componentes UI baseados em Tailwind
- **Turbo Streams** - Atualizações em tempo real sem reload
- **HTTParty** - Cliente HTTP para consumo de API

## 📋 Funcionalidades

- ✅ Tela única com listagem e criação de tasks
- ✅ Modal para criar nova task (Flowbite)
- ✅ Modal para visualizar detalhes da task
- ✅ Sincronização automática ao criar task com usuário aleatório (API externa)
- ✅ Botão de re-sincronização manual
- ✅ Atualização em tempo real via Stimulus e Turbo Streams (sem reload)
- ✅ Interface moderna e responsiva com Flowbite e Tailwind CSS
- ✅ Layout em grid responsivo (1, 2 ou 3 colunas)

## 🔧 Pré-requisitos

- Ruby 3.3.0 ou superior
- Node.js e Yarn (para assets)
- SQLite3

## 📥 Instalação

1. Clone o repositório:

```bash
git clone <repository-url>
cd tasks
```

1. Instale as dependências Ruby:

```bash
bundle install
```

1. Instale as dependências JavaScript:

```bash
yarn install
```

1. Configure o banco de dados:

```bash
bin/rails db:migrate
bin/rails db:seed
```

## 🎯 Como Rodar

1. Inicie o servidor Rails:

```bash
bin/dev
```

1. Acesse no navegador:

<http://localhost:3000>

## 🧪 Como Testar

1. Acesse a página principal (tela única com lista de tasks)
2. Clique em "Nova Task" - abrirá um modal
3. Preencha o formulário e clique em "Criar Task"
4. A task será criada e automaticamente sincronizada com um usuário aleatório (ID 1-10)
5. O modal fechará e a listagem será atualizada em tempo real (sem reload)
6. Clique em qualquer task para ver os detalhes em modal
7. No modal de detalhes, clique em "Sincronizar Usuário" para atualizar com outro usuário aleatório

## 🏗️ Arquitetura

### Model

- **Task** (`app/models/task.rb`)
  - `title`: string
  - `completed`: boolean
  - `external_user_name`: string
  - `external_company`: string
  - `external_city`: string

### Service

- **UserSyncService** (`app/services/user_sync_service.rb`)
  - Consome API: `https://jsonplaceholder.typicode.com/users/{id}` (ID 1-10)
  - ID do usuário é calculado automaticamente: `(Time.current.sec % 10) + 1`
  - Atualiza dados da task com informações do usuário externo

### ViewComponent

- **TaskCard::TaskCardComponent** (`app/components/task_card/`)
  - Componente reutilizável para exibição de tasks
  - Inclui botão de sincronização
  - Mostra informações externas quando disponíveis

### Stimulus Controllers

- **modal_controller.js** (`app/javascript/controllers/`)
  - Gerencia abertura/fechamento de modais
  - Controla backdrop e teclado (ESC para fechar)
- **task_sync_controller.js** (`app/javascript/controllers/`)
  - Gerencia sincronização manual via AJAX
  - Atualiza UI sem reload usando Turbo Streams
  - Feedback visual durante carregamento

## 📂 Estrutura de Pastas

```txt
app/
├── components/           # ViewComponents
│   └── task_card/
├── controllers/          # Controllers Rails
│   └── tasks_controller.rb
├── javascript/
│   └── controllers/      # Stimulus controllers
│       ├── modal_controller.js
│       └── task_sync_controller.js
├── models/               # Models ActiveRecord
│   ├── application_record.rb
│   └── task.rb
├── services/             # Service objects
│   └── user_sync_service.rb
└── views/
    └── tasks/            # Views das tasks
        ├── index.html.erb (tela única)
        ├── _task_item.html.erb (card + modal)
        └── _task_card.html.erb (legacy)
```

## 🎨 Estilização

O projeto usa **Tailwind CSS** com **Flowbite** para componentes UI prontos:

- Cards estilizados
- Botões com estados de loading
- Badges para status
- Layout responsivo

## 🔄 Fluxo de Criação e Sincronização

### Criar Nova Task

1. Usuário clica em "Nova Task"
2. Modal abre com formulário
3. Usuário preenche e submete
4. Controller cria a task
5. **Auto-sync**: `user_id = (Time.current.sec % 10) + 1`
6. Service consome API externa com o user_id
7. Task é recarregada com dados do usuário
8. Turbo Stream:
   - Adiciona task na listagem (prepend)
   - Fecha o modal
   - Remove backdrop
9. UI atualizada sem reload

### Sincronização Manual

1. Usuário clica em task (abre modal de detalhes)
2. Clica em "Sincronizar Usuário"
3. Novo user_id aleatório é calculado
4. Service atualiza com novo usuário
5. Turbo Stream atualiza o card da task
6. UI atualizada sem reload

## 📝 API Externa

Endpoint: `https://jsonplaceholder.typicode.com/users/{id}` (onde id varia de 1 a 10)

**Cálculo do ID do usuário:**

```ruby
user_id = (Time.current.sec % 10) + 1  # Retorna número entre 1 e 10
```

**Campos mapeados:**

- `name` → `external_user_name`
- `company.name` → `external_company`
- `address.city` → `external_city`

**Exemplos de usuários:**

- ID 1: Leanne Graham (Romaguera-Crona, Gwenborough)
- ID 8: Nicholas Runolfsdottir V (Abernathy Group, Aliyaview)
- ... (total de 10 usuários disponíveis)

## 🤝 Contribuindo

Este é um projeto de desafio técnico, mas sugestões são bem-vindas!

## 📄 Licença

MIT
