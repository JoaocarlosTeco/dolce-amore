# Painel do Grupo Dolce Amore (Sanity Studio)

Painel onde o grupo edita textos, fotos, vídeos, repertório e depoimentos. Fica separado do site: o site público só lê o conteúdo publicado, sem token nenhum.

## Primeira vez

1. Criar a conta e o projeto em sanity.io/manage (plano Free). Dataset `production`, **público**.
2. Copiar `.env.example` para `.env` e colocar o ID do projeto.
3. `npm install` e `npm run dev` (abre em localhost:3333).
4. Para ter o painel online: `npm run deploy` (fica em dolceamore.sanity.studio, gratuito).
5. Em sanity.io/manage, em API, liberar em CORS só o endereço do painel. O site não precisa, porque lê no build.

## Como o site atualiza

O site é gerado na hora do deploy. Depois de publicar algo no painel:

- Em sanity.io/manage, criar um webhook (gatilho: create, update, delete) apontando para o deploy hook do Cloudflare.
- Cada publicação dispara um build novo; em um ou dois minutos o site mostra a mudança.

## Regras do conteúdo

- Depoimento só aparece com "Autorização para publicar" e "Mostrar no site" marcados.
- Repertório: só músicas que o grupo já toca.
- Galeria: só fotos de eventos do grupo, com autorização do fotógrafo. Toda foto pede descrição.
- Campo vazio no painel usa o texto atual do site, então dá para migrar aos poucos.

## Limites do plano Free (consultado em dezembro de 2026)

- Até 20 usuários no painel, 2 datasets públicos.
- Cerca de 10 mil documentos e 1 milhão de requisições de CDN por mês. O site consulta só no build, então o uso fica perto de zero.
- Quando passa do limite o Sanity bloqueia, não cobra sozinho.
- O plano Growth custa cerca de US$ 15 por usuário/mês e não é necessário aqui.

Fontes: [preços](https://www.sanity.io/pricing), [limites técnicos](https://www.sanity.io/docs/content-lake/technical-limits).
