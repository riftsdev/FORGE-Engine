# FORGE Engine · v0.2

Editor de cenas e modelagem 3D integrado para PC e celular.

## Executar

Em Settings > Pages, selecione Deploy from a branch, main e /(root), depois Save. Após a publicação, abra https://riftsdev.github.io/FORGE-Engine/.

No PC, também é possível clonar o projeto, executar `python -m http.server 8000` na pasta e acessar http://localhost:8000. O navegador precisa de WebGL 2 e internet para carregar Three.js 0.170.0 via CDN.

## Funcionalidades
- Câmera orbital, seleção, hierarquia e gizmos de transformação.
- Primitivas: cubo, esfera, cilindro, plano.
- Edição de vértices, arestas e regiões coplanares por coordenadas locais; extrusão de região com distância configurável, exclusão de faces, subdivisão ×4, espelhamento e edição simétrica no eixo X.
- Visualização de malha, contagem de vértices/arestas/triângulos e vistas de frente, topo, lado e perspectiva.
- Atalhos 1/2/3/4 para modos, Ctrl/Cmd+Z para desfazer, Ctrl/Cmd+Shift+Z para refazer.
- Material por cor, duplicação, exclusão, desfazer e refazer.
- Salvamento local, importação/exportação JSON e GLB.
- Play/Stop: movimento WASD ou touch, salto e gravidade com chão Y=0.
- Contador de FPS e painéis retráteis no celular.

## Teste manual
1. Crie um cubo, selecione e transforme-o.
2. Em Vértices, selecione um ponto e altere X/Y/Z no inspetor.
3. Em Arestas, toque em uma aresta e altere a coordenada de seu centro. Em Faces, selecione o lado plano do cubo e use Extrudar.
4. Use Subdividir ×4 (um cubo de 12 triângulos passa a 48) e teste simetria X.
4. Salve, reabra, exporte GLB e importe novamente.
5. Atribua Jogador ao cubo e pressione Play; use WASD e Espaço ou botões touch. Stop restaura a cena.

## Limitações
Versão experimental: ainda não há scripts de jogo, colisões entre objetos, rigging, editor UV, animações, exportação de jogos, PWA offline ou instaladores nativos. A edição usa triângulos com agrupamento por posição e seleção coplanar; não é uma malha de quads/n-gons nativa. A subdivisão é linear, não suaviza. Operações topológicas recriam posições, normais e UV primária (se existente), não preservam outros atributos; UV das laterais extrudadas é provisório. Limite de 50.000 triângulos por edição. Modelos GLB complexos podem ser transformados como grupos; a edição de vértices é voltada a malhas simples. Salvamento local sujeito às cotas do navegador. Testes reais no iPhone 13 e PCs antigos ainda pendentes.

## Roadmap
- V0.2: topologia, arestas, subdivisão e simetria (implementadas, em teste).
- V0.3: física Rapier, componentes, scripts.
- V0.4: timeline e animações.
- V0.5: terrenos, editor de HUD e recursos.
