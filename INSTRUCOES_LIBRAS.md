# Instruções do Projeto Wordle LIBRAS com Fonte Personalizada

## 🎉 Atualização Implementada

O projeto foi atualizado para usar a fonte LIBRAS personalizada (libras_kidimais01.ttf) em todo o jogo!

## ✅ O que foi feito

### 1. **Integração da Fonte LIBRAS**
- Fonte `libras_kidimais01.ttf` adicionada ao projeto
- Fonte configurada no CSS global (`src/index.css`)
- Fonte copiada para pasta `public/` para ser servida corretamente
- Variável CSS `--libras` criada para uso consistente

### 2. **Atualização dos Componentes**
- **LibrasKeyboard.jsx**: Modificado para usar caracteres da fonte LIBRAS
- **WordleGrid.jsx**: Modificado para usar caracteres da fonte LIBRAS
- Removido sistema de imagens e emojis
- Agora usa diretamente a fonte LIBRAS para mostrar os sinais

### 3. **Atualização dos Estilos CSS**
- **LibrasKeyboard.css**: Aplicada fonte LIBRAS nos sinais
- **WordleGrid.css**: Aplicada fonte LIBRAS nos sinais
- **index.css**: Configuração global da fonte LIBRAS

### 4. **Localização dos Arquivos**
- Fonte principal: `src/assets/libras_kidimais01.ttf`
- Fonte para produção: `public/libras_kidimais01.ttf`
- Fonte no dist: `dist/libras_kidimais01.ttf`

## 🎮 Como Funciona

1. **No Teclado**: Cada tecla mostra o sinal de LIBRAS usando a fonte personalizada
2. **No Grid**: As células do jogo mostram os sinais de LIBRAS usando a fonte personalizada
3. **Consistência**: Todos os sinais usam a mesma fonte, garantindo uniformidade visual

## 🔧 Configuração da Fonte

A fonte é carregada via CSS no arquivo `src/index.css`:

```css
@font-face {
  font-family: 'LibrasKidimais';
  src: url('/libras_kidimais01.ttf') format('truetype');
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}
```

E usada nos componentes através da variável CSS:

```css
--libras: 'LibrasKidimais', system-ui, sans-serif;
```

## 🚀 Para Executar o Projeto

### Modo de Desenvolvimento
```bash
npm run dev
```

### Build para Produção
```bash
npm run build
```

### Preview da Produção
```bash
npm run preview
```

## 📝 Notas Importantes

1. **Fonte Automática**: A fonte é carregada automaticamente, não há necessidade de configuração adicional
2. **Fallback**: Se a fonte não carregar, o sistema usa fontes padrão do sistema
3. **Performance**: A font-display: swap garante que o texto apareça mesmo antes da fonte carregar
4. **Build**: A fonte é copiada automaticamente para a pasta dist durante o build

## 🎨 Personalização

Se você quiser alterar a fonte:

1. Coloque o novo arquivo de fonte em `public/`
2. Atualize o caminho em `src/index.css`
3. Execute o build novamente

## 🔍 Verificação

Para verificar se a fonte está funcionando:
1. Execute `npm run dev`
2. Abra o navegador no endereço mostrado
3. Verifique se os sinais de LIBRAS aparecem corretamente

## ✨ Benefícios da Fonte LIBRAS

- **Autenticidade**: Usa fonte oficial de LIBRAS
- **Consistência**: Todos os sinais têm o mesmo estilo
- **Performance**: Carregamento otimizado da fonte
- **Manutenibilidade**: Fácil de atualizar ou trocar a fonte

## 📞 Suporte

Se a fonte não estiver carregando:
1. Verifique se o arquivo `libras_kidimais01.ttf` existe em `public/`
2. Verifique o console do navegador para erros de carregamento
3. Limpe o cache do navegador e recarregue a página
