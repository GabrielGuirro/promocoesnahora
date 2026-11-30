# Promoção na Hora

Landing page e diretório de grupos de ofertas: **12 nichos**, com WhatsApp e Telegram, e uma área de ofertas atualizada ao longo do dia.

- Slogan: **Preço baixo, na hora certa.**
- Cores: laranja `#FF5A00`, preto `#0A0A0A`, branco e cinza claro.
- Produção: **https://promocoesnahora.pages.dev** (Cloudflare Pages)
- Marca: **Promoção na Hora** (singular). O domínio atual ainda é o antigo, `promocoesnahora.com.br`; troque quando o novo domínio for comprado.

## Páginas

```text
index.html       home com hero, ofertas, CTA dos grupos, como funciona e dúvidas
grupos.html      os 12 cards de grupos, cada um com WhatsApp e Telegram
privacidade.html política de privacidade
404.html         página de erro
```

## Rodar na sua máquina

Abra o `index.html` no navegador. Para testar como no servidor:

```bash
python -m http.server 8000
# abra http://localhost:8000
```

## Ofertas

As ofertas ficam em **`ofertas.js`**. O site é estático, então esse arquivo é a fonte dos cards da home.

Campos de cada oferta:

```js
{
  id: "identificador-unico",
  titulo: "Nome do produto",
  loja: "Amazon",
  categoria: "Beleza",
  precoDe: 119.90,
  precoPor: 55.00,
  imagem: "https://.../produto.jpg",
  link: "https://link-de-afiliado",
  horario: "há 16 min",
  destaque: true // opcional; vira o card grande do hero
}
```

No topo do arquivo, configure os links gerais usados no card do hero, nos cards de oferta e na faixa “Entre no grupo de promoções!”:

```js
window.OFERTAS_CONFIG = {
  whatsappGeral: "https://chat.whatsapp.com/...",
  telegramGeral: "https://t.me/+..."
};
```

### Ligar com o Manda Boa

O Manda Boa envia as ofertas para os seus grupos e, nos planos com site, cria uma página para cada oferta. Para o site refletir esse feed automaticamente, é preciso o endereço público do seu site Manda Boa ou um feed/JSON exportado por ele. Me passe esse endereço que eu avalio a integração.

Enquanto isso, o `ofertas.js` funciona como catálogo manual: troque os itens de exemplo pelos links do seu Manda Boa. As ofertas atuais são **exemplos visuais**, com preços e links de loja que precisam ser substituídos antes de divulgar.

As imagens de produto são carregadas de `m.media-amazon.com` e `production.na01.natura.com`. Se usar imagens de outras lojas, acrescente os domínios no `img-src` do arquivo `_headers`.

## Grupos

Os 12 cards estão em **`grupos.html`**. Cada card tem **dois botões**: WhatsApp e Telegram.

| # | Grupo | WhatsApp | Telegram |
|---|-------|----------|----------|
| 1 | Ofertas relâmpago | placeholder | placeholder |
| 2 | Pescaria | placeholder | placeholder |
| 3 | Eletrônicos e informática | placeholder | placeholder |
| 4 | Casa e decoração | placeholder | placeholder |
| 5 | Moda e calçados | placeholder | placeholder |
| 6 | Beleza e cuidado | placeholder | placeholder |
| 7 | Mercado e despensa | placeholder | placeholder |
| 8 | Games e consoles | placeholder | placeholder |
| 9 | Bebês e infantil | placeholder | placeholder |
| 10 | Pets | placeholder | placeholder |
| 11 | Automotivo | placeholder | placeholder |
| 12 | Viagens e passagens | placeholder | placeholder |

Os placeholders são:

- WhatsApp: `https://chat.whatsapp.com/0000000000000000000000`
- Telegram: `https://t.me/+00000000000`

Substitua os 24 links no `grupos.html` e os links gerais no `ofertas.js`. O card “Ofertas relâmpago” e os botões da faixa de CTA devem apontar para o mesmo grupo geral.

A home não repete os cards: ela mostra uma parede visual com as fotos dos 12 nichos e leva para `grupos.html`.

## Fotos

As 12 fotos dos cards de grupo estão em `assets/grupo-*.jpg`. São fotos de banco aberto (Wikimedia Commons) usadas como atmosfera dos nichos, não como fotos dos grupos. A atribuição das imagens CC BY/BY-SA está nesta seção, mais abaixo.

As imagens de produto continuam nas lojas (Amazon/Natura) e são apenas para identificar as ofertas de exemplo. Ao trocar as ofertas, use as imagens do seu feed de afiliado.

O logo vetorial está em `assets/logo-mark.svg`; a referência original fornecida pela marca está em `assets/logo-original.png`; a imagem de compartilhamento em `assets/og-promocao-na-hora.jpg`.

## Cloudflare Pages

O projeto está no Cloudflare Pages como `promocoesnahora`, conectado ao GitHub. Cada push na branch `main` gera um deploy de produção automaticamente. O Pages serve as páginas sem a extensão `.html` (`/grupos`, `/privacidade`); os links com `.html` redirecionam para a versão limpa.

- Build command: *(vazio)*
- Build output directory: `/`
- Root directory: *(vazio)*
- Prévia: **https://promocoesnahora.pages.dev**

```bash
git add .
git commit -m "Atualiza o site"
git push
```

## Domínio

O domínio `promocoesnahora.com.br` já está adicionado ao Cloudflare, com CNAME do apex e do `www` para `promocoesnahora.pages.dev` e redirecionamento de `www` para o apex. Falta trocar os nameservers no Registro.br:

```text
nadia.ns.cloudflare.com
vicky.ns.cloudflare.com
```

No Registro.br: **Alterar servidores DNS** e substituir os atuais (`a.auto.dns.br` e `b.auto.dns.br`). Quando o domínio ficar **Active** no Cloudflare, o certificado do Pages é emitido e o site abre em **https://promocoesnahora.com.br**.

Quando comprar o novo domínio (o singular), avise: é preciso trocar o domínio no Cloudflare, no `canonical`, no Open Graph, no `sitemap.xml`, no `robots.txt` e no `_headers`, se necessário.

## Cabeçalhos e segurança

O arquivo `_headers` define CSP, `X-Frame-Options`, `Referrer-Policy` e cache. Ele libera imagens de `m.media-amazon.com` e `production.na01.natura.com`. Se adicionar Mercado Livre, Shopee ou outra loja, inclua o domínio das imagens no `img-src`.

## O que revisar antes de publicar

- [ ] Substituir os 24 links dos grupos e os links gerais do `ofertas.js`.
- [ ] Substituir as 8 ofertas de exemplo por ofertas reais do Manda Boa.
- [ ] Confirmar o e-mail `contato@promocoesnahora.com.br` (ou trocar em `index.html` e `privacidade.html`).
- [ ] Revisar a política de privacidade com quem cuida do jurídico.
- [ ] Se os links forem de afiliado, definir onde a divulgação será exibida (o rodapé não tem mais o aviso).
- [ ] Trocar as fotos dos grupos se tiver fotos próprias.
- [ ] Trocar o logo/favicon se a marca evoluir.
- [ ] Apontar o novo domínio e atualizar a URL canônica.

## Licenças e créditos

- Fonte **Archivo**: Omnibus-Type, SIL Open Font License 1.1, servida localmente em `assets/fonts/`.
- Logo: referência fornecida pela marca; versão vetorial criada para o site.
- Ícones: SVG desenhados no projeto.

As fotos dos grupos vêm do Wikimedia Commons e foram recortadas/redimensionadas para os cards. As imagens CC0 e de domínio público não exigem crédito; as quatro abaixo são CC BY/BY-SA e a atribuição fica registrada aqui:

- [Used Bags for sale at a Shop](https://commons.wikimedia.org/wiki/File:Used_Bags_for_sale_at_a_Shop.jpg), Ifreshanyi, CC BY-SA 4.0.
- [Fishing rod & reel, Mahamaya Lake (02)](https://commons.wikimedia.org/wiki/File:Fishing_rod_%26_reel,_Mahamaya_Lake_(02).jpg), Moheen Reeyad, CC BY-SA 4.0.
- [Cosmetic Bottles, Santa Maria Novella](https://commons.wikimedia.org/wiki/File:Cosmetic_Bottles,_Museum_at_Santa_Maria_Novella,_Florence,_Italy,_l%27Officina_Profuma_Farmaceutica_di_Santa_Maria_Novella.jpg), Didier Olmstead, CC BY-SA 4.0.
- [Vintage baby stroller](https://commons.wikimedia.org/wiki/File:Vintage_baby_stroller_(33110853082).jpg), Tobias Begemann, CC BY 2.0.

As demais fotos dos grupos são CC0 ou domínio público. A página de créditos foi removida do site a pedido; a atribuição das imagens CC BY/BY-SA permanece neste README.

## Contato

`contato@promocoesnahora.com.br`
