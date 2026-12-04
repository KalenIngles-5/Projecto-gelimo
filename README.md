# GELIMO GELADOS — site (HTML único)

Ficheiros:
- index.html  → estrutura (HTML)
- style.css   → estilos (CSS)
- script.js   → funcionalidades (JavaScript: catálogo, carrinho, WhatsApp, slider, galeria Família)
- images/     → fotos, logótipo "Gelimo" (PNG) e selo do sorriso (PNG)
- media/gelimo-video.mp4 → vídeo da secção "Nosso Catálogo"

Para ver localmente: abrir com um servidor simples (ex.: `python3 -m http.server`) e ir a http://localhost:8000
(abrir o ficheiro diretamente pode falhar nas máscaras CSS do logótipo).

## Identidade (não alterar)
Rosa #F092B0 · Branco #FFFFFF · Dourado #D5AD55 · Carvão #27272B
Fontes: Great Vibes (elementos de marca) + Poppins (textos). Slogan: "A felicidade tem muitos sabores".
O logótipo (G cursivo branco em círculo rosa; "Gelimo" em caligrafia) NÃO pode ser redesenhado nem recolorido.
O hero é uma imagem única (images/hero.jpg) com botões invisíveis por cima (classe .hero a).

## Onde editar (em script.js)
- S, PR   → secções, categorias e produtos (nome, descrição, preço em Kz, foto)
- O       → fotos dos produtos (chave "x-y-z" usada na última coluna de PR)
- CUR / WHATSAPP → moeda e número de WhatsApp (244933333333) dos pedidos e da reserva
- SLIDES  → slider da secção Gelados
- FAM     → fotos da janela "Família"
- Contacto: secção #contacto (telefone +244 933 333 333, Instagram @gelimo.gelados, loja na Maianga)

## Estrutura da página
Hero → Nosso Catálogo (vídeo + 5 cartões) → catálogo de pedidos (Gelados, Sobremesas, Salgados e Doces, Bebidas, com carrinho) → Contacto → rodapé com marca d'água.
O pedido final abre o WhatsApp com a mensagem escrita (nada é gravado em servidor).

## Pendentes
Fotos em falta: crepe simples, waffle, bolo especial (fatia), água 1,5 L, refrigerante 1,5 L, 2 cartões de "Nosso Catálogo" sem recorte ideal.
Morada/link exato do Google Maps da loja. Sliders adicionais. Sistema de delivery (ver plano: não implementado).
