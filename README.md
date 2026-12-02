# Hiran Abiff Pizzaria e Esfiharia: site

Site de página única (HTML, CSS e JS puros), pronto para a Vercel. Objetivo: o cliente pedir direto pelo WhatsApp da unidade, sem depender do iFood.

## Onde editar
Todo o conteúdo fica no objeto `CONFIG`, no topo de `js/app.js`:
- unidades (endereço, WhatsApp, telefone, horários, tempo de entrega, iFood, sistema de pedidos, Ficha do Google)
- cardápio (categorias e itens; os itens atuais são **exemplos** com `placeholder: true`)
- faixa do pedido direto (`pedidoDireto.percentual`: só preencher depois de confirmar o desconto)
- selo "Eleita a Melhor Pizzaria da Região" (`selo.ativo`, desligado até comprovar)
- logo (`marca.logo`: salvar o arquivo em `img/logo.png`)

## Pendências com o dono
- [ ] Cardápio real com preços
- [ ] Horário da Flórida (hoje: todos os dias, 18:00 às 23:30) e horário da Forte
- [ ] Telefone fixo da Forte (13) 3448-1908
- [ ] Tempo de entrega de cada unidade
- [ ] Percentual real do desconto do pedido direto
- [ ] Link direto da loja no iFood (hoje aponta para o Linktree)
- [ ] Ficha do Google da unidade Forte, quando existir
- [ ] Logo em `img/logo.png` e fotos reais (trocar os arquivos em `img/`, ver `CREDITOS.md`)
- [ ] Domínio definitivo: trocar `hiran-abiff.vercel.app` em `index.html`, `robots.txt`, `sitemap.xml` e `CONFIG.marca.siteUrl`

## Rodar localmente
Abra a pasta com qualquer servidor estático, por exemplo `npx serve .`

## Ao alterar CSS ou JS
Aumente o número em `css/style.css?v=N` e `js/app.js?v=N` no `index.html` para os visitantes receberem a versão nova.
