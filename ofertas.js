/* =========================================================
   Ofertas exibidas no site
   ---------------------------------------------------------
   Troque os itens abaixo pelas ofertas do seu Manda Boa.
   - link: link de afiliado da loja
   - imagem: URL da imagem do produto
   - destaque: true coloca a oferta no card grande do topo
   - whatsapp/telegram: usados nos botões gerais do site
   ========================================================= */

window.OFERTAS_CONFIG = {
  whatsappGeral: "https://chat.whatsapp.com/0000000000000000000000",
  telegramGeral: "https://t.me/+00000000000"
};

// As ofertas agora vêm do Garimpo Inteligente (script carregado antes deste).
// Se o feed falhar, o site fica sem ofertas em vez de mostrar dados antigos.
if (!Array.isArray(window.OFERTAS)) {
  window.OFERTAS = [];
}
