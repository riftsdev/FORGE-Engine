# Builds nativos da FORGE Engine

O editor web original continua em index.html e runtime.js na raiz. O script prepare.mjs prepara uma cópia para o Vite e empacota Three.js e Rapier localmente. Não edite web-src/ nem www/.

- Windows x64: Electron + electron-builder, instalador NSIS e EXE portátil. Sem assinatura comercial.
- Android: Capacitor 7, APK de depuração assinado com chave de debug do runner. Não é pacote de produção.
- iOS: Capacitor 7 + Xcode, IPA ARM64 sem assinatura para testes de sideload. É necessário assinar com identidade e perfil válidos; instalação via AltStore/SideStore não está garantida.
- No celular a exportação JSON/GLB usa a folha de compartilhamento nativa.
- Testar abertura offline, importação/exportação, WebGL 2 e Rapier em cada dispositivo.

GitHub Actions > FORGE native builds > Run workflow. Depois de cada job bem-sucedido, baixe o ZIP correspondente na seção Artifacts da execução. Extraia antes de usar.

Windows local: Node 22+, execute npm install e npm run build:windows dentro de packaging/. Android exige JDK 21 e SDK Android 35. iOS exige macOS, Xcode e CocoaPods. Não coloque certificados ou senhas no repositório.
