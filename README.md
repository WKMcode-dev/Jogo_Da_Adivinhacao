# Jogo da Adivinhação

Um jogo de adivinhação de números desenvolvido com **React**, **TypeScript** e **Vite**.

O objetivo é descobrir o número secreto escolhido aleatoriamente pelo sistema. A cada tentativa, o jogo informa se o número procurado é maior ou menor que o palpite do jogador.

O projeto foi construído com foco em organização de componentes, tipagem, responsividade, acessibilidade e uma interface minimalista inspirada na paleta de cores do Notion.

## Demonstração da partida

O sistema escolhe silenciosamente um número entre 1 e 100.

    Número secreto: 42

    Palpite: 25
    Resposta: O número secreto é maior.

    Palpite: 60
    Resposta: O número secreto é menor.

    Palpite: 42
    Resposta: Parabéns! Você acertou em 3 tentativas.

## Funcionalidades

- Geração aleatória de um número entre 1 e 100;
- Validação de números inteiros dentro do intervalo permitido;
- Dicas indicando se o número secreto é maior ou menor;
- Contagem de tentativas válidas;
- Mensagem de vitória com tratamento de singular e plural;
- Reinício da partida com um novo número secreto;
- Alternância entre tema claro e escuro;
- Detecção inicial do tema configurado no sistema operacional;
- Preferência de tema salva no localStorage;
- Layout centralizado e responsivo;
- Navegação por teclado e estados de foco visíveis;
- Mensagens dinâmicas anunciadas por tecnologias assistivas;
- Respeito à preferência de redução de movimento do usuário.

## Tecnologias utilizadas

- [Node.js](https://nodejs.org/)
- [Vite](https://vite.dev/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- CSS
- Web Storage API

## Estrutura do projeto

    jogo-da-adivinhacao/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   │   ├── Game/
    │   │   │   ├── Game.css
    │   │   │   └── Game.tsx
    │   │   ├── GuessForm/
    │   │   │   ├── GuessForm.css
    │   │   │   └── GuessForm.tsx
    │   │   └── ThemeToggle/
    │   │       ├── ThemeToggle.css
    │   │       └── ThemeToggle.tsx
    │   ├── App.css
    │   ├── App.tsx
    │   ├── index.css
    │   └── main.tsx
    ├── eslint.config.js
    ├── index.html
    ├── package.json
    ├── tsconfig.app.json
    ├── tsconfig.json
    ├── tsconfig.node.json
    └── vite.config.ts

## Responsabilidade dos componentes

### App

Define a estrutura principal da aplicação, posiciona o seletor de tema e renderiza o jogo.

### Game

Coordena o estado e as regras da partida:

- Armazena o número secreto;
- Armazena o palpite atual;
- Conta as tentativas;
- Verifica se o jogador venceu;
- Produz as mensagens de orientação;
- Inicia uma nova partida.

### GuessForm

Representa o formulário controlado usado para enviar palpites. O componente recebe seus dados e ações por propriedades, sem conhecer as regras internas da partida.

### ThemeToggle

Alterna entre os temas claro e escuro. A escolha é aplicada ao elemento raiz do documento por meio do atributo data-theme e persistida no navegador.

## Como executar

### Pré-requisitos

Antes de começar, tenha o Node.js e o npm instalados no computador.

Verifique a instalação:

    node --version
    npm --version

### Instalação

Clone o repositório:

    git clone URL_DO_REPOSITORIO

Entre na pasta:

    cd jogo-da-adivinhacao

Instale as dependências:

    npm install

Inicie o servidor de desenvolvimento:

    npm run dev

Abra no navegador o endereço exibido pelo Vite. Normalmente:

    http://localhost:5173

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| npm run dev | Inicia o servidor de desenvolvimento com atualização automática. |
| npm run build | Verifica o TypeScript e gera a versão de produção. |
| npm run lint | Analisa o código com ESLint. |
| npm run preview | Executa localmente uma prévia da versão de produção. |

## Regras do jogo

1. Uma nova partida gera um número secreto entre 1 e 100;
2. O jogador informa um número inteiro dentro desse intervalo;
3. Um palpite inválido exibe uma orientação e não aumenta o contador;
4. Um palpite válido aumenta o número de tentativas;
5. Quando o palpite é menor, o jogo informa que o número secreto é maior;
6. Quando o palpite é maior, o jogo informa que o número secreto é menor;
7. Quando os números são iguais, o jogador vence;
8. Após a vitória, o formulário é desabilitado e o botão para jogar novamente é exibido;
9. Ao reiniciar, o jogo gera outro número e limpa o estado da partida anterior.

## Temas

A interface utiliza variáveis CSS para manter as cores consistentes. As duas paletas são inspiradas no visual minimalista do Notion.

### Tema claro

- Fundo principal claro;
- Cartões brancos;
- Texto em tons de cinza escuro;
- Azul como cor de ação;
- Bordas e sombras discretas.

### Tema escuro

- Fundo próximo de preto;
- Superfícies em diferentes tons de cinza;
- Texto branco com níveis de transparência;
- Azul suave como cor de ação;
- Contraste confortável e bordas sutis.

A preferência é armazenada no navegador com a chave guessing-game-theme.

## Responsividade e acessibilidade

- Largura fluida com limite máximo para o cartão;
- Espaçamentos adaptados com clamp();
- Suporte às áreas seguras de dispositivos móveis;
- Campo com tamanho de fonte apropriado para evitar zoom automático;
- Textos com quebra e balanceamento responsivos;
- Foco visível para navegação por teclado;
- Botões e campos com estados desabilitados identificáveis;
- Região aria-live para anunciar as mensagens do jogo;
- Atributos aria-label e aria-pressed no seletor de tema;
- Redução de transições quando prefers-reduced-motion está ativo.

## Depuração

Durante o desenvolvimento, o número secreto pode ser exibido no console do navegador:

    useEffect(() => {
      console.log("Número secreto:", secretNumber);
    }, [secretNumber]);

Esse log deve ser removido antes da publicação final do jogo.

## Build de produção

Gere a versão otimizada:

    npm run build

Os arquivos serão criados na pasta dist. Para testar essa versão localmente:

    npm run preview

## Melhorias planejadas

- Histórico dos palpites realizados;
- Indicadores visuais para palpites altos e baixos;
- Níveis de dificuldade;
- Limite de tentativas;
- Sistema de pontuação;
- Recorde salvo no navegador;
- Animação de vitória;
- Opção de abandonar ou revelar o número;
- Testes automatizados;
- Publicação da aplicação.

## Aprendizados praticados

- Criação e composição de componentes;
- Propriedades tipadas com TypeScript;
- Estado com useState;
- Efeitos com useEffect;
- Formulários controlados;
- Renderização condicional;
- Comunicação entre componentes;
- Validação de dados;
- Manipulação de atributos do documento;
- Persistência com localStorage;
- Organização e reutilização de estilos com variáveis CSS.

## Licença

Este projeto foi criado para fins de estudo e prática de desenvolvimento front-end.
