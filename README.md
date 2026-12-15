# Joalheria KMRS — E-commerce Front-End

Aplicação web responsiva (SPA) de e-commerce para joalheria desenvolvida em **React + Vite** como Projeto Integrador do curso de Desenvolvimento Front-End. O sistema conta com catálogo dinâmico por categorias e coleções, sacola de compras com persistência local, cadastro de clientes integrado à API ViaCEP e painel administrativo em rota oculta para gerenciamento de produtos.

## Funcionalidades

- **Vitrine e Coleções (Home):** Exibição de banners, atalhos por categoria, coleções em destaque e lista de joias.
- **Filtro por Categorias (`/categoria/:tipo`):** Navegação dinâmica entre *Anéis*, *Colares*, *Brincos* e *Pulseiras*.
- **História da Marca (`/historia`):** Página institucional apresentando o propósito e os pilares de qualidade da joalheria.
- **Autenticação e Cadastro (`/conta`):** Login de cliente e formulário de cadastro com preenchimento automático de cidade/UF via **API ViaCEP**.
- **Sacola de Compras (`/carrinho`):** Adição, remoção e controle de quantidade de itens sincronizados com `Context API` e `localStorage`.
- **Painel Administrativo (`/painel-controle`):** Rota oculta com CRUD completo (`GET`, `POST`, `PUT` e `DELETE`) para cadastrar, pesquisar, editar e excluir joias em tempo real.
- **Tratamento de Rotas (`*`):** Página personalizada de erro `404` para endereços inexistentes.

## Tecnologias Utilizadas

- **React** + **Vite**
- **React Router DOM** (roteamento SPA, parâmetros dinâmicos e rota 404)
- **Context API** (`CartContext` e `AuthContext`) + **localStorage**
- **JSON Server (`v0.17.4`)** (API REST simulada a partir do arquivo `db.json`)
- **ViaCEP API** (consulta pública de endereços por CEP)
- **Lucide React** (iconografia) e **React Toastify** (notificações visuais)

## Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:
- [Node.js](https://nodejs.org/) 
- Gerenciador de pacotes `npm` (instalado junto com o Node.js)

## Como Executar o Projeto Localmente

1. **Clone o repositório:**
```bash
git clone https://github.com/SEU-USUARIO/joalheria.git
```

2. **Acesse a pasta do projeto e instale as dependências:**
```bash
cd joalheria
npm install
```

3. **Inicie o servidor da API simulada (JSON Server):**
Em um terminal, execute:
```bash
npm run server
```

4. **Inicie a aplicação Front-End (React + Vite):**
Mantenha o terminal anterior aberto, abra um segundo terminal na pasta `joalheria` e execute:
```bash
npm run dev
```

## Equipe
- Karolinie Arruda Galvão

- Matheus Fernandes Carvalho

- Richard Monteiro

- Stephanny Figueiredo
          
