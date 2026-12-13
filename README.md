# Portfólio — Rudson Santos Araujo

Portfólio pessoal de uma página, desenvolvido com React e Vite. Apresenta minha trajetória como estudante de Engenharia da Computação, as tecnologias que estudo, projetos e formas de contato. A seção de contato consulta dados públicos do meu perfil no GitHub. Não há servidor próprio, banco de dados ou formulário de envio.

## Tecnologias

- **React 19:** monta a interface a partir de componentes reutilizáveis.
- **JavaScript e JSX:** definem os dados e a estrutura dos componentes. JSX é a sintaxe que permite escrever elementos da interface junto do JavaScript.
- **Vite 7:** inicia o servidor de desenvolvimento e gera os arquivos otimizados para publicação.
- **CSS:** controla cores, tipografia, layout e adaptação a telas menores. Não foi usada biblioteca de componentes ou de estilos.
- **API REST do GitHub:** fornece dados públicos do perfil, exibidos na seção de contato.


## Estrutura do projeto

```text
Portfolio/
├── index.html              # Página HTML e ponto de montagem do React
├── package.json            # Dependências e comandos npm
├── package-lock.json       # Versões exatas das dependências
├── vite.config.js          # Configuração do Vite com o plugin React
└── src/
    ├── main.jsx            # Monta App no elemento #root
    ├── App.jsx             # Define a ordem das seções
    ├── data.js             # Listas de habilidades e projetos
    ├── styles.css          # Estilos, fontes e regras responsivas
    ├── fonts/
    │   └── CalivePixelBR.otf
    └── components/
        ├── Header.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── ProjectCard.jsx
        ├── SectionTitle.jsx
        ├── GitHubProfile.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

`node_modules/` e `dist/` são gerados automaticamente e estão no `.gitignore`.

## Como a interface funciona

1. `index.html` contém o elemento `#root`.
2. `src/main.jsx` renderiza o componente `App` nesse elemento.
3. `src/App.jsx` reúne `Header`, `Hero`, `About`, `Skills`, `Projects`, `Contact` e `Footer` na ordem em que aparecem na página.
4. `Skills` e `Projects` leem as listas de `src/data.js` e usam `.map()` para criar os cartões. Cada projeto é passado como **prop** (dado recebido por um componente) para `ProjectCard`.
5. `SectionTitle` reutiliza o mesmo formato de título nas seções de habilidades e projetos.
6. `Contact` inclui `GitHubProfile`, que consulta a API pública do GitHub e mostra alguns dados do perfil.

Os links do menu apontam para os identificadores das seções, como `#projetos`. `ProjectCard` só mostra o link **Ver projeto** quando o item possui `liveUrl`; o link **Ver código** usa `codeUrl`.

## Alterar o conteúdo

- **Nome e apresentação:** edite `Hero.jsx`, `About.jsx`, `Contact.jsx`, `Footer.jsx` e o título em `index.html`.
- **Habilidades e projetos:** edite os arrays `skills` e `projects` em `src/data.js`. Para adicionar um projeto, crie outro objeto seguindo os campos dos exemplos existentes. `liveUrl` é opcional; `codeUrl` é usado no link do código.
- **Links sociais:** o GitHub em `Contact.jsx` aponta para `Rat0Codes`. O LinkedIn aparece apenas pelo nome, pois ainda não há URL do perfil no projeto.
- **Cores e estilos:** edite `src/styles.css`.

Os projetos mostrados atualmente são **Pokédex Studio** e **Carrinho de papelaria**. Os cartões exibem uma descrição, etiquetas de tecnologias e links externos; o código desses projetos não faz parte deste repositório.

## Consumo da API pública

`GitHubProfile.jsx` faz uma requisição `GET` para `https://api.github.com/users/Rat0Codes` quando o componente aparece. `useEffect` inicia a consulta, `fetch` recebe os dados em JSON e `useState` guarda o perfil e o estado da consulta. O cartão mostra nome, foto e quantidade de repositórios públicos. Enquanto carrega, exibe uma mensagem; se a API falhar ou atingir seu limite de requisições, oferece um link direto para o GitHub.

A consulta usa somente informações públicas e não precisa de token. O `AbortController` cancela a requisição se o componente for desmontado. A API e seus limites estão documentados em [GitHub: Get a user](https://docs.github.com/en/rest/users/users#get-a-user) e [GitHub: limites da API REST](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api).

## Visual e acessibilidade

A paleta usa Cream `#E9D9CA`, Blue `#4D6080` e Orange `#F4721E`. Os títulos usam `src/fonts/CalivePixelBR.otf`; parágrafos e subtítulos usam JetBrains Mono carregada pelo Google Fonts. O CSS fornece fontes de reserva caso alguma delas não carregue ou não contenha um caractere.

O layout usa grades CSS e regras para larguras de até **850 px** e **600 px**. Os links podem ser acessados por teclado, a navegação tem um nome para leitores de tela e a rolagem suave é desativada quando o sistema solicita movimento reduzido.

## Build e hospedagem na Vercel

Este projeto usa Vite. A Vercel detecta a configuração do framework e publica os arquivos gerados em `dist/`; não é necessário criar um `vercel.json`.

```bash
npm run build
```

Para publicar pelo painel da Vercel, importe o repositório GitHub que contém o projeto e escolha **Deploy**. Para publicar a partir desta pasta com a CLI da Vercel, depois de instalar a CLI e entrar na sua conta:

```bash
vercel link
vercel deploy --prod
```

A pasta `dist/` não é enviada ao Git por causa do `.gitignore`; a Vercel executa o build durante o deploy.

## Verificações

Não há suíte de testes automatizados neste projeto. O comando `npm run build` verifica se os arquivos JavaScript, JSX, CSS e a fonte podem ser empacotados para produção. Para conferir aparência e navegação, abra o site no navegador e teste as seções e os links em tamanhos de tela diferentes.
