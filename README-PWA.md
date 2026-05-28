# Wordle Libras - PWA (Progressive Web App)

## 🎮 O que é uma PWA?

Uma PWA (Progressive Web App) é um aplicativo web que pode ser instalado no seu telefone como um app normal, funcionando offline e com aparência de aplicativo nativo.

## 📱 Como instalar no telefone

### Android (Chrome):
1. Abra o Chrome no seu telefone
2. Acesse o site do jogo
3. Toque no menu (três pontos) no canto superior direito
4. Selecione "Adicionar à tela inicial" ou "Instalar aplicativo"
5. Confirme a instalação

### iOS (Safari):
1. Abra o Safari no seu iPhone
2. Acesse o site do jogo
3. Toque no botão de compartilhar (quadrado com seta para cima)
4. Selecione "Adicionar à Tela de Início"
5. Confirme tocando em "Adicionar"

## 📂 Como compartilhar com amigos

### Opção 1: Hospedar gratuitamente
- **GitHub Pages**: Hospede gratuitamente no GitHub
- **Netlify**: Arraste a pasta `dist` para o Netlify
- **Vercel**: Conecte seu repositório ou faça upload
- **Surge.sh**: `npm install -g surge && surge dist`

### Opção 2: Compartilhar a pasta `dist`
1. Vá até a pasta `wordle-libras/dist`
2. Compacte a pasta em ZIP
3. Envie para seus amigos
4. Eles podem:
   - Usar um servidor local (Live Server, http-server)
   - Hospedar em um serviço gratuito
   - Abrir diretamente no navegador (algumas funções podem não funcionar)

### Opção 3: Servidor local
```bash
# Instalar http-server globalmente
npm install -g http-server

# Navegar até a pasta dist
cd wordle-libras/dist

# Iniciar servidor
http-server -p 8080

# Acessar: http://localhost:8080
```

## 🚀 Como testar localmente

### Desenvolvimento:
```bash
cd wordle-libras
npm run dev
```

### Build para produção:
```bash
cd wordle-libras
npm run build
```

### Testar a PWA localmente:
```bash
cd wordle-libras/dist
npx serve
# ou
npx http-server -p 8080
```

## ✨ Funcionalidades da PWA

- ✅ **Instalável**: Pode ser instalado como app no telefone
- ✅ **Offline**: Funciona sem internet (após primeiro carregamento)
- ✅ **Tela cheia**: Abre em modo tela cheia
- ✅ **Ícone personalizado**: Ícone do Wordle Libras
- ✅ **Responsivo**: Otimizado para celulares, tablets e PCs
- ✅ **Touch-friendly**: Botões e teclado otimizados para toque

## 📦 Arquivos da PWA

- `manifest.json`: Configuração do app (nome, ícones, cores)
- `sw.js`: Service Worker para funcionamento offline
- `icon-192.svg`: Ícone 192x192
- `icon-512.svg`: Ícone 512x512

## 🎯 Próximos passos (opcional)

Se você quiser publicar na loja de apps depois:

### Google Play Store:
- Use **Capacitor** para empacotar como app Android
- Crie conta de desenvolvedor ($25 USD único)
- Faça upload e publique

### App Store:
- Use **Capacitor** para empacotar como app iOS  
- Crie conta de desenvolvedor ($99 USD/ano)
- Faça upload e publique

## 🤟 Como seus amigos vão usar

1. Recebem o link do site hospedado
2. Acessam no navegador do telefone
3. Instalam como PWA (instruções acima)
4. Jogam como se fosse um app normal!
5. Podem jogar offline depois de instalado

## 💡 Dicas

- A PWA funciona melhor em Chrome (Android) e Safari (iOS)
- Após instalar, o app fica na tela inicial como qualquer outro app
- A primeira instalação requer internet
- Depois de instalado, funciona offline
- Pode ser compartilhado com qualquer pessoa que tenha navegador moderno