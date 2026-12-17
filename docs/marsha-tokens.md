# Marsha Design System — Tokens (Lacrei Saúde)

> Referência extraída do Figma (somente leitura) para o desafio técnico.
> Construído por partes. Status: ✅ Cores · ✅ Tipografia · ✅ Espaços · ✅ Breakpoints/Grid · ✅ Logo (regras; arquivos sob demanda) · ⏳ Componentes

---

## 1. Cores

### 1.1 Primitive tokens

Escalas base. **Não usar direto nos componentes**: servem de referência para os semantic tokens.

| Token | Emerald (marca) | Green | Red | Orange | Blue | Gray |
|---|---|---|---|---|---|---|
| 10 | `#DFF2ED` | `#EBF8F0` | `#FBEEEA` | `#FDF4E6` | `#EBF2F9` | `#FFFFFF` |
| 20 | `#B2DFD0` | `#C4EED1` | `#FCE9E9` | `#F9E8CC` | `#C4D8EE` | `#F0F0F0` |
| 30 | `#80CAB1` | `#9CE2B2` | `#F5BCBC` | `#F7DDB3` | `#9CBEE2` | `#CFCFCF` |
| 40 | `#4FB494` | `#75D693` | `#EE9090` | `#F3D199` | `#75A4D7` | `#BFBFBF` |
| 50 | `#29A480` | `#4ECB74` | `#963D1D` ⚠️ | `#F1C580` | `#4D8ACB` | `#737373` |
| 60 | `#018762` | `#00B15C` | `#BC1C1C` | `#EEB966` | `#28588A` | `#515151` |
| 70 | `#007756` | `#298A46` | `#9B1717` | `#EBAE4D` | `#1D3F63` | `#2D2D2D` |
| 80 | `#014C37` | `#113B1E` | `#6F1111` | `#E8A233` | `#11263B` | `#131313` |
| 90 | — | — | — | `#B95113` | — | — |

⚠️ `red-50` (`#963D1D`) foge da escala (é marrom). Está assim no Figma. Não é usado em nenhum semantic token, então não afeta o desafio.

> Valores lidos dos prints. Se algum parecer estranho, conferir no Dev Mode.

### 1.2 Semantic tokens: **usar estes no código**

#### Background
| Token | Primitivo | Hex | Uso |
|---|---|---|---|
| `background-default` | gray-10 | `#FFFFFF` | Fundo padrão das telas |
| `background-subtle` | gray-20 | `#F0F0F0` | Fundos com contraste sutil (ex.: tag badge) |
| `background-disabled` | gray-30 | `#CFCFCF` | Componentes desabilitados |
| `background-success` | emerald-10 | `#DFF2ED` | Tags e Notice positivos |
| `background-success-hover` | emerald-20 | `#B2DFD0` | Hover de sucesso |
| `background-success-pressed` | emerald-30 | `#80CAB1` | Pressed (ex.: botão secundário) |
| `background-accent` | emerald-60 | `#018762` | **Botão primário** |
| `background-accent-hover` | emerald-70 | `#007756` | Botão primário (hover) |
| `background-accent-pressed` | emerald-80 | `#014C37` | Botão primário (pressed) |
| `background-error-subtle` | red-20 | `#FCE9E9` | Erro sutil |
| `background-error-subtle-hover` | red-30 | `#F5BCBC` | |
| `background-error-subtle-pressed` | red-40 | `#EE9090` | |
| `background-error` | red-60 | `#BC1C1C` | Elementos de erro |
| `background-error-hover` | red-70 | `#9B1717` | |
| `background-error-pressed` | red-80 | `#6F1111` | |
| `background-warning` | orange-10 | `#FDF4E6` | Toast de aviso |
| `background-info` | blue-10 | `#EBF2F9` | Toast informativo |

#### Text
| Token | Primitivo | Hex | Uso |
|---|---|---|---|
| `text-invert` | gray-10 | `#FFFFFF` | Texto sobre fundo escuro/verde |
| `text-heading` | gray-80 | `#131313` | Títulos |
| `text-body` | gray-70 | `#2D2D2D` | Corpo de texto e labels |
| `text-accent` | emerald-60 | `#018762` | Textos de destaque / links |
| `text-hover` | emerald-70 | `#007756` | Hover |
| `text-pressed` | emerald-80 | `#014C37` | Pressed |
| `text-disabled-subtle` | gray-40 | `#BFBFBF` | Disabled |
| `text-disabled` | gray-60 | `#515151` | Disabled com mais contraste |
| `text-error` | red-60 | `#BC1C1C` | |
| `text-warning` | orange-90 | `#B95113` | |
| `text-success` | green-70 | `#298A46` | |
| `text-info` | blue-60 | `#28588A` | |

#### Border
| Token | Primitivo | Hex | Uso |
|---|---|---|---|
| `border-focus-offset` | gray-10 | `#FFFFFF` | Respiro entre o elemento e o anel de foco |
| `border-subtle` | gray-70 | `#2D2D2D` | Secundários, menos destaque |
| `border-default` | gray-80 | `#131313` | Secundários (default) |
| `border-disabled` | gray-30 | `#CFCFCF` | |
| `border-hover` | emerald-50 | `#29A480` | |
| `border-pressed` | emerald-80 | `#014C37` | |
| `border-accent` | emerald-60 | `#018762` | Destaque (default) |
| `border-success` | green-70 | `#298A46` | |
| `border-divider` | emerald-20 | `#B2DFD0` | Linhas divisórias (ex.: footer) |
| `border-focus-info` | blue-60 | `#28588A` | **Anel de foco** |
| `border-warning` | orange-90 | `#B95113` | |
| `border-error` | red-60 | `#BC1C1C` | |
| `border-error-hover` | red-70 | `#9B1717` | |
| `border-error-pressed` | red-80 | `#6F1111` | |

#### Icon
| Token | Primitivo | Hex |
|---|---|---|
| `icon-invert` | gray-10 | `#FFFFFF` |
| `icon-default` | gray-80 | `#131313` |
| `icon-accent` | emerald-60 | `#018762` |
| `icon-hover` | emerald-70 | `#007756` |
| `icon-pressed` | emerald-80 | `#014C37` |
| `icon-disabled-subtle` | gray-40 | `#BFBFBF` |
| `icon-disabled` | gray-60 | `#515151` |
| `icon-success` | green-70 | `#298A46` |
| `icon-error` | red-60 | `#BC1C1C` |
| `icon-info` | blue-60 | `#28588A` |
| `icon-warning` | orange-90 | `#B95113` |

### 1.3 Contraste (WCAG AA): notas para o Lighthouse

Contraste contra branco (`#FFFFFF`). AA exige **4,5:1** para texto normal e **3:1** para texto grande (≥ 24px, ou ≥ 18,66px em negrito).

| Cor | Contraste | Veredito |
|---|---|---|
| `#018762` (accent / botão primário) | 4,52:1 | ✅ AA, mas no limite. Ok para texto branco no botão |
| `#007756` (accent-hover) | 5,57:1 | ✅ |
| `#2D2D2D` (text-body) | 13,77:1 | ✅ |
| `#131313` (text-heading) | 18,58:1 | ✅ |
| `#BC1C1C` (text-error) | 6,32:1 | ✅ |
| `#28588A` (text-info / foco) | 7,36:1 | ✅ |
| `#298A46` (text-success) | 4,36:1 | ⚠️ Só para texto grande |
| `#29A480` (border-hover) | 3,13:1 | ⚠️ Não usar como cor de texto |
| `#BFBFBF` (disabled-subtle) | 1,84:1 | Ok só em disabled (WCAG isenta) |

**Regras práticas:**
- Texto sobre fundo verde: sempre `text-invert` (branco) sobre `background-accent` (`#018762`) ou mais escuro.
- Anel de foco: `border-focus-info` (`#28588A`) com respiro `border-focus-offset`.
- Evitar `text-success` em texto pequeno.

---

## 2. Tipografia

**Família: Nunito** ✅ (confirmado no Dev Mode). Token no padrão `family-{name}` → `family-nunito`.
Carregar com `next/font/google` (`Nunito`, subsets `latin`, pesos 400/600/700, `display: "swap"`). Isso ajuda na nota de Performance.

### 2.1 Headline (títulos)
| Token | Tamanho | Peso | Line-height | Uso |
|---|---|---|---|---|
| `headline-xl` | 48px | Bold (700) | 120% | **Título principal da página. Só 1 por página → `<h1>`** |
| `headline-lg` | 40px | Bold (700) | 120% | Títulos de seção → `<h2>` |
| `headline-base` | 32px | Bold (700) | 120% | Subseções → `<h3>` |
| `headline-sm` | 24px | Regular (400) | 150% | Texto de apoio de xl/lg; destaque só pelo tamanho |
| `headline-sm-high200` | 24px | Bold (700) | 150% | "Destaque editorial" (ex.: títulos de cards) |

### 2.2 Text (corpo)
| Token | Tamanho | Peso | Line-height | Uso |
|---|---|---|---|---|
| `text-xl-high200` | 18px | Bold (700) | 150% | Textos com muito destaque |
| `text-xl` | 18px | Regular (400) | 150% | Leitura rápida, hierarquia |
| `text-base` | 16px | Regular (400) | 150% | **Padrão: parágrafos** |
| `text-base-high200` | 16px | Bold (700) | 150% | Parágrafo com destaque |
| `text-sm` | 14px | Regular (400) | 150% | Tags; feedback success/info |
| `text-sm-high200` | 14px | Semibold (600) | 150% | Info de destaque menor |
| `text-xs` | 12px | Regular (400) | 150% | Helper text; mensagem de erro |
| `text-xs-high200` | 12px | Bold (700) | 150% | Labels de input |

### 2.3 Hierarquia na prática (página "Aplicação e Hierarquia")
| Título | Texto de apoio (body) |
|---|---|
| `headline-xl` (1 por página) | `headline-sm` |
| `headline-lg` (seções) | `headline-sm` |
| `headline-sm-high200` (destaque editorial) | `text-base` |
| `headline-base` (subseções) | `text-base` |

### 2.4 Estados de feedback
| Estado | Estilo | Observação |
|---|---|---|
| Erro | `text-xs` + `text-error` | Cor semântica + mensagem clara |
| Success | `text-sm` + `text-success` | Confirmação objetiva |
| Info | `text-sm` + `text-info` | Não usar só cor (ícone ou texto junto) |
| Disabled | `text-base` + `text-disabled` | Garantir contraste mínimo |

### 2.5 Boas práticas (do guia)
- Base de **16px no desktop**. No mobile pode descer, mas o mínimo é 12px.
- Linhas de texto com **45 a 75 caracteres** → `max-width: ~65ch` nos parágrafos.
- **Alinhar à esquerda.** Centralizado só em textos curtos (botões, menus). **Nunca justificado.**
- Hierarquia por tamanho, peso e cor, nessa ordem.

### 2.6 Tamanhos no mobile
⚠️ O guia não define uma escala mobile separada para headlines. Sugestão (decisão nossa, registrar no README): no mobile, reduzir `headline-xl` para ~32px e `headline-lg` para ~28px, voltando aos valores do DS a partir do tablet.

## 3. Espaços

**Escala base de 8px** (múltiplos de 8). Escala do projeto: `4 · 8 · 16 · 24 · 32 · 40 · 48 · 64`.

| Situação | Desktop | Mobile |
|---|---|---|
| Heading → underline (linha decorativa abaixo do título) | 8px | 8px |
| Heading → subtitle (contando o underline) | 16px | 16px |
| Heading → qualquer outro elemento | 32px | 24px |
| Parágrafo → parágrafo | 16px | 16px |
| Texto → input / radio / checkbox | 32px | 24px |

**Padrão visual:** os títulos têm uma **linha curta embaixo (underline decorativo)**, a 8px do texto. Aparece no Figma em "A Lacrei Saúde é acessível!", "Nossos recursos de acessibilidade" e "Página não encontrada". Fazer como pseudo-elemento `::after`, não como borda de texto.

## 4. Breakpoints e Grid

### 4.1 Breakpoints principais
| Nome | Token | Faixa | Largura base no Figma | Altura mínima |
|---|---|---|---|---|
| Mobile | `$artboard-small` (sm) | 0 a 599px | 375px | 640px |
| Tablet | `$artboard-medium` (md) | 600 a 1023px | 768px | 720px |
| Desktop | `$artboard-large` (lg) | 1024 a 2559px | 1440px | 768px |
| Large desktop | `$artboard-xl` (xl) | 2560px+ | 2560px | 1080px |

Subdivisões que o DS documenta (só referência, não precisa implementar todas):
- Mobile: SM até 359 · MD 360–413 · LG 414–479 · XL 480–599
- Tablet: SM 600–767 · MD 768–911 · LG 912–991 · XL 992–1023
- Desktop: XS 1024–1279 · SM 1280–1439 · MD 1440–1919 · LG 1920–2559

### 4.2 Grid
| Grid | Faixa | Colunas | Margin | Gutter | Max-width do container |
|---|---|---|---|---|---|
| sm | 0–599px | 4 | 24px | 16px | 100% |
| md | 600–1023px | 8 | 24px | 24px | 100% |
| lg | 1024–1199px | 12 | 24px | 24px | **840px** |
| xl | 1200px+ | 12 | 24px | 24px | **1116px** |

Row: 8px. **Regras:** múltiplos de 8px em tudo, alinhar elementos na vertical e na horizontal, bom espaço entre blocos.

### 4.3 Como aplicar no código (mobile-first)
```ts
// theme.breakpoints: usar sempre com min-width
md: "600px",   // tablet
lg: "1024px",  // desktop (container 840px)
xl: "1200px",  // desktop largo (container 1116px)
```
- Container: `width: 100%; padding-inline: 24px; margin-inline: auto;` e `max-width` 840px a partir de `lg`, 1116px a partir de `xl`.
- Testar nas larguras do Figma: **360, 375, 414, 768, 1024, 1280, 1440, 1920**.

## 5. Logo e branding

**Baixar sob demanda do Figma**, porque são muitas variações. Exportar em **SVG** e salvar em `public/`.

| Onde | Versão |
|---|---|
| Header desktop | **Logotipo Horizontal Total, versão Gradiente** (símbolo LS + "Lacrei Saúde" na mesma linha) |
| Header mobile/tablet | **Assinatura Verde** (só o texto "Lacrei Saúde") |
| Footer | **Logotipo Horizontal Verde** (símbolo LS + "Lacrei Saúde" em 2 linhas) |
| Favicon / espaço muito pequeno | Só o símbolo **LS** (40×40px) |

**Variações de cor:**
| Versão | Quando usar | Não usar |
|---|---|---|
| **Verde** | Versão oficial e prioritária. Fundos brancos ou neutros claros, web e mobile | Sobre fundos coloridos que prejudiquem a leitura |
| **Gradiente** | **Produtos digitais oficiais (web e mobile)**. Reforça modernidade | Impressos; nunca alterar ângulo, cores ou intensidade do gradiente |
| **Branco** | Fundos escuros sólidos, fotos escuras | Fundos claros; não substitui a verde quando ela for viável |
| **Preto** | Monocromático: impressão P&B, documentos formais, limitação técnica | Fundos escuros; não usar por "preferência estética" |

👉 **Pro desafio (site, fundo claro):** usar **Gradiente** no header desktop (como o DS manda) e **Verde** no footer, no header mobile e nos demais lugares. Branco e preto não entram.

**Regras:**
- Sobre fundo branco ou claro, usar a **versão verde ou a gradiente**. A versão branca é só pra fundo escuro.
- **Tamanho mínimo** da horizontal: 144 × 40,5px. Abaixo disso, usar só o símbolo.
- Manter a **área de proteção** (espaço livre ao redor).
- **Nunca** alterar cores, proporção, tipografia ou espaçamento, e nunca deformar.
- A11y: logo como link pra Home com `aria-label="Lacrei Saúde - página inicial"`, ou `alt="Lacrei Saúde"` se for `<img>`.

## 6. Componentes (Header, Footer, Button, Link, Cards, Search bar, Skip link)
⏳ A preencher com os prints das páginas de componentes.

**Referências vistas até agora (páginas de exemplo do Figma):**
- **Header (desktop):** fundo com gradiente verde bem claro (perto de emerald-10 → branco), Logotipo Horizontal Total à esquerda e, à direita, links "Quem somos" e "Ajuda" em `text-accent` + botão "Entrar ▾" (em outra tela: botão secundário "Ajuda").
- **Header (mobile/tablet):** mesma faixa clara, Assinatura Verde à esquerda e ícone de ajuda (?) à direita.
- **Footer (desktop):** linha divisória (`border-divider`) em cima. Na linha 1: logo horizontal verde, links (Lacrei Saúde · Pessoas Profissionais · Política de Privacidade · Termos de Uso) e **botão "voltar ao topo" (^)** quadrado com borda verde. Na linha 2: ícones sociais (Facebook, Instagram, LinkedIn, e-mail) e o CNPJ.
- **Footer (mobile):** links empilhados em coluna, ícones sociais, CNPJ e o botão (^) à direita.
- **Botão secundário:** fundo branco, borda e texto `accent`, sombra leve (ex.: "Criar conta", "Ajuda").
- **Link de texto:** `text-accent`, negrito, sublinhado (ex.: "Esqueci minha senha").
- **Títulos de página:** underline curto em `accent` embaixo (ex.: "Boas-vindas à Lacrei Saúde").

💡 **Ideia pros 3 botões obrigatórios:** (1) "Buscar atendimento" → navega pra página 2; (2) filtro/busca na página 2; (3) **"voltar ao topo" do footer**, que já existe no DS e é uma ação real e acessível. O menu mobile pode ser um 4º, como bônus.
- **Botão primário:** fundo `background-accent`, texto branco em negrito, cantos arredondados e sombra leve. Ex.: "Buscar atendimento", "Página inicial".
- **Card "Pacientes":** imagem à esquerda com recorte curvo, título `headline-sm-high200`, texto com uma barra vertical à esquerda e o botão "Buscar atendimento". **Boa base pra Home.**
- **Seção de recursos:** 3 cards em grid com fundo `background-success` (emerald-10), ícone em círculo, título e texto curto.
