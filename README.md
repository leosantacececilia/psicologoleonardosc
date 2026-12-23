# Site · Leonardo Santa Cecília

Site profissional publicado em **https://psicologoleonardosc.com** pelo GitHub Pages.

## Como está configurado

- **Hospedagem:** GitHub Pages, a partir da branch `main` deste repositório (grátis).
- **Domínio:** psicologoleonardosc.com, registrado na HostGator (renovação no painel da HostGator em 06/07/2027).
- **DNS (HostGator, opção "Sem hospedagem — apenas Zona de DNS"):**
  - A `@` → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
  - CNAME `www` → leosantacececilia.github.io

## Como atualizar o site

No GitHub, abra o `index.html`, clique no **lápis (Edit)**, altere o texto e clique em **Commit changes**. O site atualiza em cerca de 1 minuto.

- **Páginas:** `index.html` (início, genérica: serve para qualquer demanda; o foco em trabalho fica em `burnout-trabalho/` e `ansiedade-trabalho/`), `tcc-online/index.html`, `burnout-trabalho/index.html`, `ansiedade-trabalho/index.html`, `tdah-adulto/index.html`, `depressao/index.html`, `ansiedade/index.html` (ansiedade em geral), `psicologo-rio-de-janeiro/index.html` (Rio, só online), `brasileiros-no-exterior/index.html`, `como-funciona/index.html` e `privacidade/index.html`. Os textos de cada página estão no arquivo dela, na ordem em que aparecem.
- **Versão dos arquivos:** as páginas chamam `estilo.css`, `site.js` e `consent.js` com `?v=data`. Ao mudar um deles, atualize essa data em todas as páginas, para o navegador não usar o arquivo antigo.
- **Cores e fontes:** ficam em `estilo.css`, usado por todas as páginas. Os arquivos das fontes (Karla e Baloo Thambi 2, licença OFL) estão em `fontes/`.
- **Botões de WhatsApp:** verdes em todo o site (variável `--wa` em `estilo.css`); o do topo é só contorno, e o do cartão laranja de contato é azul-marinho com ícone verde. O laranja fica para a identidade.
- **WhatsApp:** procure por `wa.me`. As mensagens automáticas são neutras: não citam o tema da página nem o que a pessoa sente. Cada página tem uma redação levemente diferente, para você saber de onde veio o contato:
  | Página | Mensagem |
  |---|---|
  | início e página 404 | Olá, Leonardo! Vim pelo seu site e gostaria de saber como funciona a terapia e os horários disponíveis. |
  | `tcc-online/` | Olá, Leonardo! Encontrei seu site e gostaria de saber como funciona a terapia e os horários disponíveis. |
  | `burnout-trabalho/` | Oi, Leonardo! Encontrei seu site e queria saber como funciona a terapia e os horários disponíveis. |
  | `ansiedade/` | Olá, Leonardo! Vi seu site e gostaria de saber como funciona a terapia e os horários disponíveis. |
  | `ansiedade-trabalho/` | Oi, Leonardo! Vi seu site e queria saber como funciona a terapia e os horários disponíveis. |
  | `tdah-adulto/` | Olá, Leonardo! Cheguei pelo seu site e gostaria de saber como funciona a terapia e os horários disponíveis. |
  | `depressao/` | Oi, Leonardo! Cheguei pelo seu site e queria saber como funciona a terapia e os horários disponíveis. |
  | `psicologo-rio-de-janeiro/` | Olá, Leonardo! Achei seu site e gostaria de saber como funciona a terapia e os horários disponíveis. |
  | `brasileiros-no-exterior/` | Olá, Leonardo! Conheci seu site e gostaria de saber como funciona a terapia e os horários disponíveis. |
  | `como-funciona/` | Oi, Leonardo! Li seu site e queria saber os horários disponíveis para começar. |
  | `privacidade/` | Olá, Leonardo! Estive no seu site e tenho uma dúvida. |
  | qualquer página, para quem veio de anúncio | Olá, Leonardo! Vi seu anúncio e gostaria de saber como funciona a terapia e os horários disponíveis. |

  A última linha só vale quando o endereço traz `utm_source=google&utm_medium=cpc` (o sufixo de URL da campanha) e continua valendo nas outras páginas que a pessoa abrir pelos links do site (`origem=anuncio`). A troca é feita no item 5 do `site.js`, sem cookie. Sem anúncio no ar, nada muda.
- **Medição:** Google Analytics 4 ligado (ID `G-DWHYNK1SP9`, em `GOOGLE_TAG_ID` no `consent.js`). `site.js` registra o clique nos botões de WhatsApp (evento `whatsapp_click`, com página e posição do botão, sem dados pessoais). O aviso de cookies aparece na primeira visita, e a tag só carrega depois do "Aceitar".
- **Privacidade:** a política está em `privacidade/index.html`. Se incluir uma ferramenta nova no site, atualize a política e a data no fim dela.
- **Search Console:** propriedade "Prefixo do URL" (`https://psicologoleonardosc.com/`), verificada pela meta tag `google-site-verification` no `index.html`, logo abaixo do `canonical`. Não apague essa linha, ou a verificação cai. O `sitemap.xml` lista as páginas públicas: ao criar ou mudar uma página, inclua-a ali e atualize o `lastmod`.
- **Fotos:** envie um arquivo novo com o mesmo nome (`leonardo-retrato-880.jpg`, `leonardo-sobre.jpg` etc.) em **Add file → Upload files**.

## Cuidados éticos (CFP) já aplicados

- Nome profissional e CRP visíveis no topo, junto à foto e no rodapé; nome completo (Leonardo Amaral de Santa Cecília) no rodapé de todas as páginas
- Sem preço usado como propaganda (os valores são passados pelo WhatsApp)
- Sem depoimentos de pacientes e sem promessa de resultado
- Sem nome, avaliações ou selos da Zenklub (se a Zenklub confirmar por escrito que pode, dá para incluir)
