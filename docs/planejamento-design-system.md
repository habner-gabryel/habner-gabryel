# Plano: Tailwind e design system do portfólio

## Problema e abordagem

O diretório `portfolio/` contém apenas o starter Vite + React + TypeScript; Tailwind não está instalado e a tela atual não representa o portfólio. Usar `inspiracoes/padronizacao-design.md` como fonte de tokens e direção visual. Adotar Tailwind CSS v3, cuja configuração clássica corresponde diretamente ao exemplo do documento, e aplicar o sistema em um esqueleto responsivo das cinco seções.

## Escopo

- Configurar Tailwind v3 e PostCSS no app `portfolio/`.
- Codificar a paleta, tipografia, sombras, padrão de grid, estilos outline e ruído previstos no documento.
- Substituir a tela starter por estrutura visual semântica para Hero, Sobre, Projetos, Currículo/Skills e Contato.
- Criar somente componentes reutilizáveis que sirvam às seções, como pílula, card de projeto, item de timeline e estrela.
- Usar textos/dados genéricos e identificáveis como provisórios; não inventar dados biográficos, projetos, empresas ou contatos reais.
- Preservar React, TypeScript, Vite e ferramentas existentes.

## Fora de escopo

- Preencher conteúdo real do portfólio ou buscar imagens/dados externos.
- Backend, CMS, formulários funcionais, animações com biblioteca, ícones/dependências adicionais ou seletor de tema.
- Redesenhar ou reorganizar arquivos fora do app `portfolio/`, exceto o documento de inspiração como referência.

## Etapas

1. **Fundação Tailwind**
   - Adicionar `tailwindcss` v3, `postcss` e `autoprefixer` como dependências de desenvolvimento.
   - Criar `portfolio/tailwind.config.js` com caminhos de conteúdo corretos para `index.html` e `src/**/*.{js,ts,jsx,tsx}`.
   - Estender tema com cores do documento (`brand` e `neutral`), famílias Instrument Serif, Anton, Space Grotesk e JetBrains Mono, sombras brutalistas e padrão de grid.
   - Criar `portfolio/postcss.config.js` e confirmar que Vite processa as diretivas Tailwind.

2. **Tokens e estilos globais**
   - Atualizar `portfolio/src/index.css` com diretivas Tailwind, estilos base, seleção, antialiasing, cor/fundo e regras acessíveis de foco.
   - Implementar utilitários de texto outline e textura de ruído com CSS seguro e leve.
   - Atualizar `portfolio/index.html` para idioma pt-BR, título/metadata coerentes e carregamento das fontes via Google Fonts, conforme a referência.
   - Remover estilos globais do starter que imponham largura fixa, tema automático ou valores conflitantes.

3. **Esqueleto visual do portfólio**
   - Reescrever `portfolio/src/App.tsx` como layout semântico e responsivo com navegação e cinco seções, mantendo os dados provisórios explícitos.
   - Aplicar alternância de superfícies creme, floresta e carvão; ocre/amarelo como destaque e neon/vermelho apenas como acentos.
   - Criar componentes pequenos em `portfolio/src/components/` quando reutilizados: `StarIcon`, `FloatingPill`, `ProjectCard` e `TimelineItem`.
   - Limpar `portfolio/src/App.css` se a migração remover seus estilos do starter; evitar duplicar estilos já atendidos pelo Tailwind.
   - Preservar cantos vivos em cards/blocos, pílulas arredondadas apenas para tags/CTAs e tratamento de imagem em escala de cinza com hover.

4. **Verificação**
   - Rodar `npm run build` no diretório `portfolio/` para validar TypeScript e compilação de CSS.
   - Rodar `npm run lint` e corrigir somente problemas introduzidos pela implementação.
   - Conferir visualmente em larguras mobile e desktop: navegação, cinco seções, contraste, quebra de grid, foco e hover.

## Critérios de aceite

- Build e lint passam.
- Classes Tailwind da configuração customizada são compiladas e visíveis no app.
- A página contém as cinco seções em ordem, com layout responsivo e hierarquia visual alinhada ao documento.
- Cores, famílias tipográficas, sombras e utilitários visuais usam tokens centralizados; estilos starter não sobrescrevem o sistema.
- Nenhum dado pessoal ou profissional é apresentado como verdadeiro.

## Considerações

- A escolha do Tailwind v3 evita adaptar o exemplo de configuração do documento para o modelo CSS-first do v4.
- As fontes vêm do Google Fonts; se o carregamento externo falhar, as famílias de fallback mantêm a interface legível.
- As imagens ou conteúdo reais poderão substituir os elementos provisórios em etapa posterior sem alterar a fundação do sistema.
