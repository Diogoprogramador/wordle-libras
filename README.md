# 👐 Diogo Wordle Libras

Um jogo estilo Wordle desenvolvido especificamente para a comunidade surda, usando apenas sinais do alfabeto em LIBRAS (Língua Brasileira de Sinais).

## 🎯 Sobre o Jogo

O WORDLE em LIBRAS é um jogo de adivinhação de palavras totalmente acessível para pessoas surdas:
- Cada letra é representada exclusivamente por sinais de LIBRAS (sem letras alfabéticas)
- O jogador tem 6 tentativas para adivinhar uma palavra de 5 letras
- Feedback visual com cores (verde, amarelo, cinza) indica o progresso
- Teclado virtual com sinais de LIBRAS para entrada interativa

## 🚀 Como Executar

### Pré-requisitos
- Node.js instalado
- npm ou yarn

### Instalação

1. Navegue até o diretório do projeto:
```bash
cd wordle-libras
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

4. Abra o navegador em `http://localhost:5173/`

## 🎮 Como Jogar

1. **Objetivo**: Adivinhe a palavra secreta em 6 tentativas ou menos
2. **Entrada**: Use o teclado virtual LIBRAS para selecionar os sinais
3. **Interface**: 
   - Grid mostra apenas sinais de LIBRAS (sem letras alfabéticas)
   - Teclado virtual com sinais de LIBRAS em cada tecla
   - Teclas especiais com ícones visuais:
     - ↵ ENTER (seta para baixo): confirmar a palavra
     - ← APAGAR (seta para esquerda): apagar última letra
4. **Feedback**:
   - 🟩 **Verde**: Sinal correto na posição correta
   - 🟨 **Amarelo**: Sinal correto na posição errada
   - ⬜ **Cinza**: Sinal não está na palavra

## 🏗️ Estrutura do Projeto

```
wordle-libras/
├── src/
│   ├── components/
│   │   ├── WordleGrid.jsx      # Grid do jogo com sinais LIBRAS
│   │   ├── WordleGrid.css      # Estilização do grid
│   │   ├── LibrasKeyboard.jsx  # Teclado virtual com ícones visuais
│   │   └── LibrasKeyboard.css  # Estilização do teclado
│   ├── App.jsx                 # Componente principal com lógica do jogo
│   ├── App.css                 # Estilos globais
│   └── main.jsx                # Ponto de entrada
├── public/                     # Arquivos estáticos
└── package.json                # Dependências do projeto
```

## 🛠️ Tecnologias

- **React**: Biblioteca JavaScript para interface do usuário
- **Vite**: Build tool rápido para desenvolvimento
- **CSS**: Estilização customizada sem frameworks

## 📝 Palavras do Jogo

O jogo inclui palavras em português como:
- CASA, CARRO, LIVRO, AMIGO, FAMÍLIA
- ESCOLA, COMIDA, ÁGUA, TEMPO, DINHEIRO

## 🔧 Personalização

### Adicionar mais palavras
Edite a constante `WORDS` no arquivo `src/App.jsx`:

```javascript
const WORDS = ['CASA', 'CARRO', 'LIVRO', 'SUA', 'PALAVRA']
```

### Substituir sinais LIBRAS
No arquivo `src/components/WordleGrid.jsx`, substitua os emojis e descrições no componente `LibrasSign` por imagens reais dos sinais.

## 🚀 Deploy para Produção

```bash
npm run build
```

Os arquivos construídos estarão na pasta `dist/`.

## 🤝 Contribuições

Este é um projeto educacional. Sinta-se livre para:
- Adicionar mais palavras
- Melhorar os sinais LIBRAS (imagens reais)
- Adicionar novas funcionalidades
- Melhorar a acessibilidade

## 📝 Licença

Este projeto é open source e está disponível para uso educacional.