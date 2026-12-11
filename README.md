# Planta Fácil

Editor de plantas baixas em português, executado diretamente no navegador e sem instalação de dependências.

## Como usar

Abra `index.html` ou `planta-facil.html` no navegador. Mantenha `modern.css` e `modern.js` na mesma pasta do editor.

- Desenhe cômodos retangulares ou formas livres e ajuste suas propriedades.
- Adicione paredes, portas, janelas, móveis, textos e medidas.
- Edite separadamente o térreo atual, a reforma e o primeiro andar.
- Clique em um ambiente na lista de áreas para selecioná-lo.
- Veja o projeto em 3D, com modo de caminhada.
- Exporte imagens PNG, desenhos SVG e projetos editáveis em JSON.
- No celular, abra o botão Propriedades para editar a seleção.

## Salvamento

A cópia automática fica no armazenamento local do navegador. Exporte o JSON pelo botão Salvar ou com Ctrl+S (Command+S no macOS) para guardar um arquivo e transferi-lo entre dispositivos. Limpar os dados do navegador pode apagar a cópia local.

## Estrutura

- `index.html`: entrada do site.
- `planta-facil.html`: editor 2D, visualizador 3D e formato dos projetos.
- `modern.css`: identidade visual e layout responsivo.
- `modern.js`: controles adicionais e acessibilidade.
- `illustrations.css`: atalhos ilustrados e apresentação dos ícones.
- `assets/planta-illustrations.webp`: seis ilustrações em WebP, usadas na tela inicial e nas ferramentas do editor. Mantenha a pasta `assets` junto ao HTML.

## Limites

As áreas são somadas sem descontar sobreposições. Instalações são esquemáticas e não fazem dimensionamento hidráulico. O editor ajuda no planejamento visual; projetos executivos exigem avaliação técnica.

## Validação desta atualização

Sintaxe JavaScript do editor e dos controles adicionais verificada com Node.js. A validação interativa em navegadores e dispositivos ainda está pendente.

## Móveis ilustrados

O botão Móveis abre uma biblioteca com 12 itens vistos de cima. Escolha o item e clique na planta; ajuste medidas e rotação em Propriedades. As imagens são incorporadas nas exportações SVG e PNG. Mantenha furniture-art.js e furniture-library.js junto ao HTML e assets/furniture-atlas.png na pasta assets.
