# Site do Grupo Dolce Amore

Next.js (App Router) exportado como site estático. Publicado no GitHub Pages (grátis) a cada push na main. Também roda no Cloudflare sem mudar nada.

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Site local em localhost:3000 (gera as imagens antes) |
| `npm run build` | Gera o site estático em `out/` |
| `npm run preview` | Serve o `out/` em localhost:4173 |
| `npm run lint` / `npm run typecheck` | Verificações |
| `npm run brand` | Atualiza logo, favicon e imagem de compartilhamento a partir de `../marca` |

## Fotos

- Fotos reais vão em `media/originais/` com o mesmo nome do espaço (ex.: `hero.jpg`, `joao.jpg`, `galeria-01.jpg`). Elas substituem as provisórias automaticamente.
- As provisórias ficam em `media/provisorias/`: são desfoques gerados, sem pessoas, e aparecem no site com o selo "foto provisória".
- O build gera AVIF e WebP em vários tamanhos (`scripts/media.mjs`).

## Conteúdo

- Hoje vem de `src/content/local.ts`. O que ainda não foi confirmado pelo grupo está marcado como provisório ou vazio.
- Com `SANITY_PROJECT_ID` definido no build, o conteúdo vem do Sanity (painel em `../studio`). Campo vazio lá cai no local.

## GitHub Pages

- O workflow `.github/workflows/pages.yml` faz o build e publica. Ele define o prefixo do repositório sozinho.
- Para testar igual ao Pages: `NEXT_PUBLIC_BASE_PATH=/dolce-amore npm run build`.
- Quando tiver domínio próprio: apagar `NEXT_PUBLIC_BASE_PATH` do workflow, trocar `NEXT_PUBLIC_SITE_URL` e configurar o domínio em Settings > Pages.

## Variáveis de ambiente

| Variável | Exemplo |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://grupodolceamore.com.br` |
| `NEXT_PUBLIC_BASE_PATH` | `/dolce-amore` só no GitHub Pages sem domínio |
| `SANITY_PROJECT_ID` | ID do projeto (não é segredo) |
| `SANITY_DATASET` | `production` |

Nenhum token vai para o site.

## Se for para o Cloudflare

- Build: `npm run build`, pasta de saída `out`.
- `public/_headers` define cache longo para arquivos com hash e cabeçalhos de segurança.
- Criar um deploy hook e ligar no webhook do Sanity para o site atualizar quando o painel publicar.

## Falta do grupo

- Número oficial de WhatsApp e e-mail.
- Bios dos quatro.
- Fotos e vídeos reais, repertório real, depoimentos autorizados, domínio.
