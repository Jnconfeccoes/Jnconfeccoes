# Assets JN

Gerados com a ferramenta integrada image_gen em 12/12/2026. PNGs originais preservados com transparência nos quatro elementos decorativos; os dois tecidos são fundos opacos.

| Arquivo | Uso |
| --- | --- |
| camiseta-azul.png | Camiseta ilustrada azul, transparente |
| camiseta-branca.png | Variante branca, transparente |
| agulha-linha.png | Agulha prateada com linha azul, transparente |
| linha-azul.png | Curva de linha azul, transparente |
| linha-azul-v2.png | Fio com fibras definidas, divisor contínuo de ponta a ponta |
| tecido-azul-escuro.png | Fundo de malha azul-marinho com dobras |
| tecido-branco.png | Fundo de malha branca com ondulações |

As animações são feitas em `src/styles/decor.css`, usando os PNGs separados. O balanço usa transform, sem JavaScript por frame, e é desativado por prefers-reduced-motion. Os elementos têm aria-hidden e não interceptam cliques. As preferências de tema são salvas localmente.

Briefs dos prompts usados: camiseta azul única em ilustração de adesivo, contorno preto, borda branca estreita, linhas de costura, sem marca ou texto, fundo alfa; edição da mesma camiseta trocando apenas o tecido azul por branco e cinza suave; malha de algodão azul quase preta com dobras diagonais largas e baixo contraste, paisagem; malha branca com ondulações e sombras cinza delicadas, paisagem; agulha prateada única na diagonal com linha ciano em laço, recorte transparente; linha ciano isolada em curva S horizontal com laço pequeno e transparência.

Os fundos são usados com background-size: cover; não são padrões repetíveis. A variante clara acompanha o botão de tema no cabeçalho. Nenhum arquivo foi publicado no GitHub.

Revisão: o fundo geral usa o tecido com largura fixa e repetição vertical, coberto por uma camada suave. O divisor v2 preserva a proporção da imagem e recorta apenas o espaço transparente. As regras de legibilidade e interação ficam em `src/styles/refinements.css`.

Prompt do fio v2 (ferramenta integrada image_gen): “Use case: product-mockup. Asset: photorealistic transparent PNG horizontal sewing-thread divider for a clothing website. One single continuous rich cyan-blue twisted cotton sewing thread crossing the entire image from the left edge to the right edge in a very shallow natural wave. Wide 3:1 composition. Thread stays within the central horizontal 15 percent band of the canvas. Macro detail: crisp interwoven cotton fibers and realistic twisted strands, elegant slender thread, no glow, no blur, no painted line, no shadow, no white fringe, no loops, no needle, no other objects. Transparent alpha background. Thread must reach and continue beyond both left and right edges. Most of the image above and below thread is fully transparent.”
