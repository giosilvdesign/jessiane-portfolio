# Portfólio · Jessiane Barros

**Conceito:** "dashboard vivo", inspirado em "inspiração de seções.pdf": tags em fonte mono, marca-texto nas palavras-chave, botões-pílula com badge "+1" no hover, cartões de notificação flutuantes e ilustrações animadas em CSS/SVG (sem GIFs externos). Seções intercaladas em roxo e branco: Hero (roxo), Diferencial (branco), Sobre (roxo), Projetos (branco), Método (roxo), Competências (branco), Contato (roxo). O nome "Jessiane" é um lettering autoral em SVG (`src/components/NameMark.astro`); o logo com "Barros" está em `src/components/Logo.astro`.

**Versões:** as seções têm as versões escolhidas (Hero A·B·C, Diferencial A·B, Sobre A·D, Projetos B·C·D, Método A·B, Competências A·B·C, Contato A·C) e o rodapé tem A e C, em `src/components/`. Compare em `/versoes` (seletor no canto de cada seção; a escolha fica no endereço) e troque a letra em `src/pages/index.astro` (ex.: `<Hero v="B" />` para a moldura do Instagram).

## Rodando o projeto

Requisitos: Node.js 18.20+ (recomendado 20 ou 22).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # gera o site estático em /dist
npm run preview   # serve o build localmente
npm run check     # checagem de tipos (opcional)
```

O resultado de `npm run build` é 100% estático: dá para publicar em Vercel, Netlify, Cloudflare Pages ou qualquer hospedagem de arquivos.

## Estrutura

```
src/
  data/site.ts               perfil, contatos, apresentação, método, competências, experiência
  data/cases.ts              os 5 cases (a home e as páginas /cases/[slug] se atualizam sozinhas)
  components/sections/       Hero · Sobre · Metodo · Projetos · Competencias · Contato (prop v="A"|"B"|"C"|"D")
  components/                Header · Footer · CaseCover
  pages/versoes.astro        comparação das versões escolhidas
  pages/cases/[slug].astro   página de cada case
  styles/global.css          tokens, tipografia, revelações, cursor
```

## Antes de publicar

1. **Contatos** em `src/data/site.ts`: `whatsapp` e `email` ainda são provisórios.
2. **Imagens dos trabalhos:** o PDF não tem fotos, então cada case usa uma capa tipográfica (`CaseCover.astro`). Quando houver imagens, troque o conteúdo da capa por um `<Image />`.
3. **Domínio** em `astro.config.mjs` (`site`).

## Cores

Todas vêm do arquivo “cores jessiane” e estão em `src/styles/global.css` como variáveis (`--violet`, `--night`, `--magenta`, `--pink-soft`, `--lilac`, `--cream`…). O tema é light, com seções dark estratégicas (painel do diferencial, Sobre, rodapé).

## Fontes

| Papel      | Escolhida no documento | Em uso agora                      |
|------------|------------------------|-----------------------------------|
| Títulos    | ZT Talk (Expanded)     | Archivo Expanded (OFL, proporção bem próxima) |
| Assinatura | Palmdale               | Mr Dafoe (OFL)                    |
| Textos     | Inter                  | Inter                             |

ZT Talk e Palmdale não puderam ser baixadas automaticamente (Palmdale é paga). Para ativá-las:

1. Baixe ZT Talk em <https://fontesk.com/zt-talk-font/> (gratuita para uso comercial) e compre a licença **web** da Palmdale.
2. Converta para `.woff2` (ex.: <https://transfonter.org>) e coloque em `public/fonts/`.
3. Em `src/styles/global.css`, adicione os `@font-face` e troque as variáveis:

```css
@font-face {
  font-family: 'ZT Talk';
  src: url('/fonts/ZTTalk-ExpandedBold.woff2') format('woff2');
  font-weight: 700;
  font-display: swap;
}
@font-face {
  font-family: 'Palmdale';
  src: url('/fonts/Palmdale.woff2') format('woff2');
  font-display: swap;
}

:root {
  --font-display: 'ZT Talk', 'Archivo', system-ui, sans-serif;
  --font-script: 'Palmdale', 'Mr Dafoe', cursive;
  --display-stretch: 100%; /* o "Expanded" já vem no arquivo da fonte */
}
```

4. Atualize os `<link rel="preload">` em `BaseLayout.astro` para os novos arquivos.

## Boas práticas aplicadas

- Zero framework de UI no cliente: HTML estático + scripts pequenos por componente (bundle do Astro).
- Imagens otimizadas com `astro:assets` (`widths`/`sizes`, `fetchpriority` no hero).
- Fontes self-hosted, subset latin, `font-display: swap` e preload.
- SEO: title/description por página, canonical, Open Graph, JSON-LD `Person`, `robots.txt`.
- Acessibilidade: landmarks, skip link, foco visível, acordeão com `aria-expanded`/`inert`, abas com `role="tab"`, comparador antes/depois controlável por teclado (input range), `prefers-reduced-motion` respeitado em todas as animações.
- Conteúdo separado do layout (`src/data`), estilos com escopo por componente e tokens globais.
