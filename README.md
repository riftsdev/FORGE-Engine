# FORGE Engine · v0.3 — Game Development

Editor de cenas, modelagem 3D e prototipagem de jogos para PC e celular.

**[Abrir FORGE Engine](https://riftsdev.github.io/FORGE-Engine/)**

## Instalação experimental (Windows, Android e iOS)

[Compilações no GitHub Actions](https://github.com/riftsdev/FORGE-Engine/actions/workflows/native-builds.yml) · [Instruções de build](packaging/README.md)

Os arquivos são disponibilizados como artefatos somente quando cada job concluir com sucesso: instalador e EXE portátil Windows x64, APK debug Android e IPA iOS sem assinatura. Extraia os ZIPs antes de instalar. A IPA exige assinatura válida; não é instalação direta.

## Executar
Em Settings > Pages, selecione Deploy from a branch, main e /(root), depois Save. No PC também é possível executar `python -m http.server 8000` na pasta e abrir http://localhost:8000. Requer WebGL 2 e internet para carregar Three.js 0.170.0 e Rapier 0.18.0 via CDN.

## Modelagem (V0.1–V0.2)
- Primitivas, transformações, hierarquia, câmera orbital, materiais, duplicação e exclusão.
- Vértices, arestas, regiões coplanares, extrusão, exclusão de faces, subdivisão linear ×4, espelhamento e simetria X.
- Contagem de geometria, vistas, desfazer/refazer, salvamento local, importação/exportação JSON e GLB.

## Game Development (V0.3)
- Runtime modular em runtime.js, com Rapier WebAssembly carregado ao pressionar Play.
- Corpos estáticos, dinâmicos e jogador cinemático com controlador de personagem.
- Colisores caixa, esfera, cápsula e malha estática; massa, atrito, elasticidade.
- Gravidade, velocidade e salto configuráveis.
- Câmeras primeira pessoa, terceira pessoa e orbital. Teclado, toque e gamepad padrão.
- Personagem cápsula, terreno ondulado com colisor de malha e pista de teste.
- Configuração de luz solar, ambiente e cor do céu.
- Scripts FORGE persistidos no JSON e interpretados sem executar JavaScript arbitrário.

## Scripts
Cada linha contém um comando com três números. Exemplos:
```
# Em um objeto estático: girar 45 graus/s
spin 0 45 0
```
```
# Em um objeto estático: deslocar 1 m/s em X
move 1 0 0
```
```
# Em um objeto dinâmico: força contínua
push 0 12 0
```
Limites: 32 comandos, valores entre -100 e 100, 4.000 caracteres.

## Teste manual
1. Abra a engine e confirme a versão 0.3.
2. Em Cena/Hierarquia, pressione Cena teste e confirme. A pista é adicionada ao projeto sem excluir os objetos anteriores; o novo jogador assume o controle.
3. Pressione Play; movimente com WASD, setas, botões touch ou analógico esquerdo. Espaço/A (botão inferior) pula. Arraste a tela ou use o analógico direito para olhar.
4. Teste a parede, queda da caixa, alternância de câmera e Stop (restaura a cena).
5. Teste os componentes, um script de rotação e o salvamento JSON.
6. Teste a modelagem da V0.2 novamente.

## Limitações
- V0.3 experimental. Sintaxe JS e validação de scripts/componentes verificadas; execução real do Rapier e compatibilidade/FPS em dispositivos ainda não confirmadas.
- Colisores primitivos aproximam os limites da malha; colisor de triângulos apenas em objetos estáticos. Sem física de veículos, animação, multiplayer ou exportação de jogos.
- Câmera terceira pessoa ainda sem prevenção de atravessar paredes. Personagem é uma cápsula, não um modelo animado.
- Terreno inicial procedural editável por vértices, ainda sem pincéis ou escavação física.
- Scripts são linguagem de comandos limitada, não JavaScript completo.
- Modelagem triangular por agrupamento de posição; subdivisão linear, limite de 50.000 triângulos. Operações topológicas preservam UV primária quando existente, mas não outros atributos; UV de laterais provisório. Modelos complexos podem ser transformados como grupos.
- Sem PWA offline; builds nativos experimentais preparados no GitHub Actions, ainda não validados em dispositivos. Salvamento local sujeito a cotas.

## Roadmap
- V0.4: animações, timeline, rigging.
- V0.5: terrenos avançados, HUD, recursos.
- V1.0: exportação e distribuição de jogos.
