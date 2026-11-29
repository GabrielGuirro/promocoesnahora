# Promoções na Hora

Landing page estática de um agregador de ofertas: **12 grupos por nicho**, com links diretos para WhatsApp e Telegram.

- Slogan: **Preço baixo, na hora certa.**
- Cores: laranja `#FF5A00`, preto `#0A0A0A` e branco.
- Domínio final: **https://promocoesnahora.com.br/**
- Sem framework, sem build e sem dependências. É só HTML, CSS e JavaScript.

## Rodar na sua máquina

Abra o `index.html` no navegador. Para testar o carregamento dos arquivos como no servidor:

```bash
python -m http.server 8000
# depois abra http://localhost:8000
```

## Como trocar os links dos grupos

Os 12 links estão no `index.html`, dentro da lista `group-list`. **Todos são placeholders** e precisam ser substituídos antes de divulgar o site.

Procure por `data-group="..."` e troque o `href` do link correspondente:

| # | Grupo | `data-group` | Plataforma | Link atual (placeholder) |
|---|-------|--------------|------------|--------------------------|
| 1 | Ofertas relâmpago | `relampago` | WhatsApp | `https://wa.me/5500000000000?text=...` |
| 2 | Eletrônicos e informática | `eletronicos` | Telegram | `https://t.me/+00000000000` |
| 3 | Casa e decoração | `casa` | WhatsApp | `https://wa.me/5500000000000?text=...` |
| 4 | Moda e calçados | `moda` | Telegram | `https://t.me/+00000000000` |
| 5 | Beleza e cuidado | `beleza` | WhatsApp | `https://wa.me/5500000000000?text=...` |
| 6 | Mercado e despensa | `mercado` | WhatsApp | `https://wa.me/5500000000000?text=...` |
| 7 | Games e consoles | `games` | Telegram | `https://t.me/+00000000000` |
| 8 | Ferramentas e obra | `ferramentas` | WhatsApp | `https://wa.me/5500000000000?text=...` |
| 9 | Bebês e infantil | `bebes` | WhatsApp | `https://wa.me/5500000000000?text=...` |
| 10 | Pets | `pets` | Telegram | `https://t.me/+00000000000` |
| 11 | Automotivo | `automotivo` | WhatsApp | `https://wa.me/5500000000000?text=...` |
| 12 | Viagens e passagens | `viagens` | Telegram | `https://t.me/+00000000000` |

### Formato dos links

- **WhatsApp:** use o link de convite do grupo, no formato `https://chat.whatsapp.com/CODIGO_DO_CONVITE`. O formato `wa.me/55...` abre uma conversa, não necessariamente um grupo. Se o seu grupo tiver link de convite, prefira o `chat.whatsapp.com`.
- **Telegram:** use `https://t.me/+HASH_DO_CONVITE` (grupo privado) ou `https://t.me/nome_do_grupo` (grupo público).

Depois de trocar, clique em cada linha e confirme que o grupo abre no aplicativo certo. Mantenha `target="_blank"` e `rel="noopener"`.

## Publicar no GitHub Pages

O site já está preparado para o Pages (arquivo `.nojekyll` incluído).

```bash
git add .
git commit -m "Atualiza o site"
git push
```

No GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → main / (root)**.

A prévia fica em:

```text
https://gabrielguirro.github.io/promocoesnahora/
```

## Ligar o domínio promocoesnahora.com.br

1. No painel do DNS do domínio, crie os registros **A** para o apex (`@`):

   ```text
   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   ```

2. Crie um **CNAME** para `www` apontando para `gabrielguirro.github.io`.
3. No GitHub, em **Settings → Pages → Custom domain**, informe `promocoesnahora.com.br` e salve.
4. Espere o DNS propagar e marque **Enforce HTTPS**.
5. Se usar Cloudflare, deixe o proxy desligado (nuvem cinza) enquanto o certificado do GitHub é emitido.

O GitHub cria o arquivo `CNAME` sozinho ao salvar o domínio. Se preferir fazer isso pelo repositório, renomeie `CNAME.example` para `CNAME` **somente depois** que o DNS estiver apontado. Adicionar o `CNAME` antes do DNS pode tirar a prévia do `github.io` do ar.

## Editar a contagem e as janelas de ofertas

O relógio usa o horário de Brasília (`America/Sao_Paulo`) e conta para a próxima janela.

Em `app.js`:

```js
var WINDOWS = [8, 12, 18, 21];
```

Em `index.html`, atualize também:

- a linha “Janelas todos os dias: 8h, 12h, 18h e 21h”;
- a linha equivalente no texto para leitores de tela;
- a resposta “Que horas aparecem as ofertas?” no FAQ.

Se o projeto não tiver janelas fixas, troque o bloco do relógio por uma linha editorial simples. Não deixe uma promessa de horário que a operação não cumpre.

## O que revisar antes de publicar

- [ ] Trocar os 12 links e testar cada um.
- [ ] Confirmar o e-mail `contato@promocoesnahora.com.br` (ou trocar em `index.html`, `privacidade.html` e `creditos.html`).
- [ ] Confirmar o horário das janelas ou remover a promessa.
- [ ] Revisar a política de privacidade com quem cuida do jurídico. O texto atual é um ponto de partida, não um parecer.
- [ ] Confirmar se há links de afiliado. Se houver, manter o aviso do rodapé e da política. Se não houver, remover o aviso.
- [ ] Trocar as fotos se houver fotos reais dos grupos, da operação ou dos produtos. As atuais são de feira livre, usadas como atmosfera.
- [ ] Trocar o favicon “p” se existir uma marca oficial.
- [ ] Se o domínio mudar, atualizar `canonical`, `og:url`, `og:image`, `sitemap.xml`, `robots.txt` e este README.

## Estrutura

```text
index.html            página principal
styles.css            estilos (tokens de cor e tipografia no topo)
app.js                relógio, troca de fotos e animações de entrada
privacidade.html      política de privacidade
creditos.html         créditos das fotos, fonte e ícones
404.html              página de erro
favicon.svg           ícone do site
site.webmanifest      manifest do PWA
robots.txt            regras para buscadores
sitemap.xml           sitemap
assets/               fotos, ícone do iOS, imagem de compartilhamento e a fonte
assets/fonts/         Archivo em woff2 (self-hosted)
CNAME.example         exemplo do arquivo de domínio personalizado
```

## Fotos e créditos

As quatro fotos são de **Wilfredor**, de feiras livres em São Paulo, em domínio público (**CC0 1.0**), via Wikimedia Commons. Elas aparecem no painel laranja e são apenas atmosfera: não são fotos dos grupos, de produtos ou de atendimento. A lista com os links de origem está em `creditos.html`.

A fonte **Archivo** é de Omnibus-Type, sob a SIL Open Font License 1.1. O arquivo woff2 está em `assets/fonts/` e é servido pelo próprio site, sem requisição ao Google Fonts. Os ícones de WhatsApp, Telegram e as setas foram desenhados em SVG no próprio projeto.

## Contato

`contato@promocoesnahora.com.br`
