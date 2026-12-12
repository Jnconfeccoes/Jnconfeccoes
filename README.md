# JN Confecções

Site institucional responsivo com catálogo, portfólio ilustrativo, orçamento pelo WhatsApp e estúdio local. HTML semântico, CSS por responsabilidade e JavaScript em módulos ES. Não requer framework ou dependências externas para executar e compilar.

## Executar

Requer Node.js 22 ou superior.

```sh
npm run dev
```

Abra http://127.0.0.1:4173. Não abra o HTML com duplo clique: módulos e o catálogo JSON precisam de um servidor HTTP.

```sh
npm test
npm run build
npm run preview
```

## Estrutura

- `index.html`: documento inicial, metadados e carregamento dos módulos.
- `src/pages/`: início, catálogo, portfólio, orçamento e painel local.
- `src/components/`: cabeçalho, rodapé, cartões e apresentação das camisetas.
- `src/styles/`: estilos gerais, layout, componentes e formulários.
- `src/lib/`: configuração da marca, validações e armazenamento local.
- `assets/data/catalog.json`: conteúdo publicado do catálogo.
- `assets/images/`: logo e imagens originais extraídas do HTML.
- `scripts/`: servidor local e build sem dependências.
- `tests/`: regras de orçamento e validações de conteúdo.
- `docs/legacy/`: HTML e ZIP originais preservados, excluídos do build.
- `dist/`: resultado do build para publicar; não versionado.

## Netlify

O arquivo `netlify.toml` configura comando `npm run build` e diretório de publicação `dist`. Conecte o repositório à Netlify ou envie o conteúdo de `dist` manualmente. Nenhuma publicação ou push é feita por este projeto automaticamente fora da configuração da hospedagem.

Depois de definir o domínio final, inclua a URL canônica, a URL absoluta da imagem Open Graph e o sitemap. Não foi inventado um domínio.

## Fotos e conteúdo

Troque os arquivos em `assets/images/` e ajuste `assets/data/catalog.json`. Cada produto possui nome, categoria, tecido, descrição, imagem, mínimo, tamanhos e cores. Use JPG, PNG ou WebP otimizados. O portfólio atual mostra aplicações ilustrativas, sem afirmar que são trabalhos entregues.

As imagens atuais são mockups transparentes com cor aplicada por máscara CSS. Para fotos prontas, use `"imageType": "photo"` no produto ou selecione “Foto pronta” no painel. O upload pelo painel seleciona esse modo automaticamente, sem máscara ou estampa sobreposta. A ausência desse campo mantém o modo mockup.

O telefone original está em `src/lib/config.js`. Os links de contingência também estão em `index.html` e `src/app.js`.

## Painel local — limites importantes

A rota `#admin` é um estúdio local, não uma área administrativa autenticada. A senha que estava exposta no HTML foi removida. O painel permite criar, editar e excluir modelos, pedidos manuais e clientes locais, trocar fotos de exemplo, visualizar alterações em `#catalogo?preview=1` e exportar catálogo/backup JSON.

Os dados ficam no localStorage deste navegador. Não aparecem para outros visitantes e não são enviados a um servidor. Fotos locais têm limite de 1 MB. O catálogo normal usa sempre o JSON publicado; não usa alterações locais silenciosamente.

Para publicar as alterações do catálogo: exporte `catalog.json`, revise o arquivo, substitua `assets/data/catalog.json` e publique o novo build. O backup local inclui pedidos/clientes e deve ser guardado com cuidado; não há importador nesta versão.

Dados antigos sob a chave localStorage `jn` não são apagados nem migrados automaticamente. O novo painel usa `jn-studio-v1`. Mudar de domínio/pasta de servidor pode alterar a origem do armazenamento. Exporte dados importantes antes.

Para uma administração online real, será necessário autenticação no servidor e persistência compartilhada, por exemplo um CMS baseado em Git ou Supabase com Auth, Storage e políticas de acesso. Não é obrigatório ter um banco relacional apenas para editar fotos. Nenhuma credencial deve ficar no frontend.

## Orçamento

Valida pelo menos 10 peças combinadas e números inteiros. Oversized não possui PP. A mensagem é preparada no WhatsApp; o cliente ainda precisa tocar em enviar. As imagens selecionadas são somente prévias locais e precisam ser anexadas pelo cliente na conversa. O formulário não grava dados pessoais no painel nem promete recebimento automático.

## Design e verificação

Visual preto/grafite, azul da marca, títulos condensados, linhas tracejadas de costura, etiquetas e mockups. A logo e os três mockups vieram do site original. As artes de referência não puderam ser baixadas nesta sessão; a fidelidade exata às imagens aprovadas precisa de revisão com os arquivos disponíveis.

Fontes Google têm fallback local. O site funciona sem as fontes remotas. Navegação por teclado, menu móvel, redução de movimento, labels e mensagens de validação foram previstos. Execute os testes e confira desktop/móvel antes da publicação.
