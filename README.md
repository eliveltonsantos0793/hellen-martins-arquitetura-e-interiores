# Hellen Martins — Arquitetura e Interiores

> **Memorial descritivo do projeto digital**  
> Documentação conceitual, visual e técnica do website institucional.

Este repositório reúne o desenvolvimento do website institucional de **Hellen Martins — Arquitetura e Interiores**. Mais do que apresentar uma página, o projeto organiza uma experiência digital para introduzir a identidade profissional, comunicar a proposta de trabalho, apresentar áreas de atuação, contextualizar referências visuais e facilitar o contato.

Este README funciona como o memorial descritivo dessa experiência: registra as intenções que orientam a solução, explica a função de cada parte da página e documenta como essas decisões foram traduzidas em estrutura, linguagem visual e implementação.

A documentação distingue decisões de projeto, recursos efetivamente implementados e conteúdos que ainda dependem de validação. Assim, nenhuma informação demonstrativa deve ser interpretada como dado oficial, serviço confirmado ou obra realizada pela profissional.

---

## Sumário

- [1. Visão geral](#1-visão-geral)
- [2. Propósito e posicionamento](#2-propósito-e-posicionamento)
- [3. Princípios que orientam o projeto](#3-princípios-que-orientam-o-projeto)
- [4. Direção de arte e identidade visual](#4-direção-de-arte-e-identidade-visual)
- [5. Arquitetura da informação e jornada](#5-arquitetura-da-informação-e-jornada)
- [6. Memorial descritivo das seções](#6-memorial-descritivo-das-seções)
- [7. Navegação e elementos persistentes](#7-navegação-e-elementos-persistentes)
- [8. Interações e funcionalidades](#8-interações-e-funcionalidades)
- [9. Responsividade, acessibilidade e movimento](#9-responsividade-acessibilidade-e-movimento)
- [10. Arquitetura técnica](#10-arquitetura-técnica)
- [11. Conteúdo, imagens e integridade das informações](#11-conteúdo-imagens-e-integridade-das-informações)
- [12. Privacidade e limites funcionais](#12-privacidade-e-limites-funcionais)
- [13. Como executar localmente](#13-como-executar-localmente)
- [14. Manutenção e evolução](#14-manutenção-e-evolução)
- [15. Estado do projeto e validações](#15-estado-do-projeto-e-validações)
- [16. Créditos](#16-créditos)

---

## 1. Visão geral

| Informação | Descrição |
|---|---|
| Projeto | Website institucional — Hellen Martins |
| Identificação da marca | Hellen Martins — Arquitetura e Interiores |
| Formato | Website One Page |
| Idioma | Português do Brasil (pt-BR) |
| Área de apresentação | Arquitetura e interiores |
| Tecnologias | HTML5, CSS3 e JavaScript puro |
| Organização | CSS separado por responsabilidade e JavaScript com ES Modules |
| Repositório | [GitHub — hellen-martins-arquitetura-e-interiores](https://github.com/eliveltonsantos0793/hellen-martins-arquitetura-e-interiores) |
| Website | [Visualizar a página](https://eliveltonsantos0793.github.io/hellen-martins-arquitetura-e-interiores/) |

O formato One Page foi escolhido para conduzir o visitante por uma narrativa contínua, sem fragmentar a apresentação institucional em diversas páginas. A navegação por âncoras permite acessar diretamente os principais assuntos, enquanto a rolagem revela a sequência completa de conteúdo.

## 2. Propósito e posicionamento

O website foi concebido para ser a presença institucional digital da marca Hellen Martins — Arquitetura e Interiores. Sua função é apresentar a profissional e sua atuação de maneira organizada, visualmente coerente e acessível.

A proposta visual segue uma linguagem de **luxo contemporâneo**, com equilíbrio entre sobriedade, acolhimento e expressão editorial. A intenção não é utilizar elementos decorativos em excesso para sugerir sofisticação, mas construir essa percepção por meio de proporção, fotografia, tipografia, contraste, ritmo e espaço.

### Objetivos de comunicação

1. **Apresentar:** identificar a profissional e estabelecer uma primeira impressão clara.
2. **Conectar:** introduzir a filosofia e a dimensão humana do trabalho.
3. **Informar:** organizar as áreas de atuação de forma compreensível.
4. **Expressar:** criar um espaço para referências visuais e, futuramente, projetos autorizados.
5. **Transmitir confiança:** reservar espaço para informações institucionais verdadeiras e verificáveis.
6. **Aproximar:** facilitar o acesso aos canais oficiais de contato quando forem confirmados.

O website não pretende substituir uma conversa profissional, uma apresentação técnica ou um portfólio completo. Ele funciona como um primeiro ambiente de contato entre a marca e pessoas interessadas em conhecer seu trabalho.

## 3. Princípios que orientam o projeto

As decisões de design e desenvolvimento foram organizadas em torno de princípios que se complementam:

- **Intencionalidade:** cada seção e elemento visual deve cumprir uma função na comunicação.
- **Hierarquia:** o visitante deve reconhecer o que é principal, complementar e funcional.
- **Respiro:** espaços vazios e margens são parte da composição, não áreas desperdiçadas.
- **Coerência:** cores, tipografia, fotografia, conteúdo e interação devem pertencer à mesma linguagem.
- **Clareza:** a estética não deve comprometer leitura, navegação ou compreensão.
- **Responsabilidade:** dados, serviços, depoimentos e projetos só podem ser apresentados como reais após validação e autorização.
- **Simplicidade técnica:** a solução utiliza recursos nativos da plataforma web, evitando dependências desnecessárias.

## 4. Direção de arte e identidade visual

A identidade visual utiliza uma paleta curta e controlada. A combinação foi pensada para sustentar uma atmosfera contemporânea e editorial, permitindo que a fotografia e o conteúdo tenham protagonismo.

### 4.1 Paleta cromática

| Cor | Código | Papel na composição |
|---|---|---|
| Preto | `#171717` | Estrutura, contraste, profundidade e presença institucional. |
| Champagne | `#B69A72` | Acentos, detalhes e pontos de destaque com discrição. |
| Areia | `#E8E1D5` | Acolhimento e transição entre superfícies, reduzindo a rigidez do contraste. |
| Off-white | `#F8F6F2` | Superfície clara principal, conforto visual e espaço para o conteúdo respirar. |

**Preto — estrutura e profundidade.**  
O preto cria uma base visual firme e elegante. É utilizado em superfícies escuras, no rodapé e em áreas de contraste, ajudando a estabelecer ritmo entre as partes claras da página.

**Champagne — acento e refinamento.**  
O champagne foi reservado a detalhes, palavras em destaque, numeração e elementos de identidade. Seu uso controlado evita que a cor se torne ornamental ou excessiva. Em contextos de texto pequeno, a implementação utiliza uma variação mais escura para preservar a legibilidade sobre fundos claros.

**Areia — acolhimento e transição.**  
A superfície areia introduz uma pausa visual entre blocos, sem criar uma ruptura brusca. Ela contribui para uma experiência mais quente e material, em diálogo com referências de arquitetura e interiores.

**Off-white — luz e respiro.**  
O off-white substitui o branco absoluto como superfície clara predominante. A escolha reduz a sensação de frieza e oferece uma base confortável para textos, imagens e elementos gráficos.

### 4.2 Tema claro e tema escuro

O tema claro é o padrão inicial e utiliza a paleta aprovada. O tema escuro oferece uma alternativa de leitura com superfícies profundas e ajustes de contraste. A alternância não muda a estrutura da página nem cria uma identidade visual paralela: adapta as mesmas relações cromáticas para outro contexto de visualização.

A escolha manual é persistida no armazenamento local do navegador sob a chave `hm-theme`. Quando não há preferência salva, a página inicia no tema claro.

### 4.3 Tipografia

A composição combina duas famílias tipográficas disponíveis como fontes de sistema:

- **Georgia / Times New Roman:** títulos e expressões editoriais. O desenho serifado cria contraste, personalidade e uma associação visual com publicações e projetos autorais.
- **Helvetica Neue / Helvetica / Arial:** textos corridos, navegação e informações funcionais. A família sem serifa favorece leitura direta e neutralidade.

O contraste entre as famílias estabelece uma hierarquia: títulos convidam e marcam o ritmo; textos de apoio explicam e orientam.

### 4.4 Fotografia, composição e espaço

As fotografias são tratadas como parte da linguagem, não como preenchimento. A direção visual privilegia referências de arquitetura e interiores contemporâneos, materiais naturais, iluminação suave, texturas e enquadramentos com presença espacial.

A composição editorial utiliza:

- títulos de escala expressiva para marcar momentos importantes;
- alinhamentos e margens amplas para criar ordem;
- alternância de superfícies para separar capítulos da narrativa;
- imagens em proporções variadas para evitar uma galeria visualmente repetitiva;
- elementos champagne em pontos específicos, sem competir com as imagens;
- espaços vazios para criar pausas e dar protagonismo ao conteúdo.

A fotografia atualmente utilizada é ilustrativa e não deve ser interpretada como registro de obra da profissional. Consulte [Conteúdo, imagens e integridade das informações](#11-conteúdo-imagens-e-integridade-das-informações).

## 5. Arquitetura da informação e jornada

A página foi organizada como uma sequência de comunicação. Cada etapa prepara o visitante para a seguinte:

| Etapa | Seções | Papel na jornada |
|---|---|---|
| Primeiro contato | Hero | Apresentar a marca e estabelecer a atmosfera visual. |
| Identificação de valores | Manifesto e Sobre | Aproximar o visitante da filosofia e da dimensão profissional. |
| Compreensão da oferta | Serviços | Explicar as áreas de atuação que forem confirmadas. |
| Expressão visual | Projetos | Apresentar referências e, futuramente, trabalhos autorizados. |
| Confiança | Compromisso | Abrir espaço para informações institucionais verificáveis. |
| Próximo passo | Contato | Facilitar a localização dos canais de atendimento oficiais. |

A sequência procura responder, progressivamente, às perguntas que um visitante pode ter: **Quem está por trás desta marca? Como pensa o trabalho? O que oferece? Que linguagem visual representa essa atuação? Como posso iniciar uma conversa?**

A navegação principal apresenta atalhos para Início, Serviços, Projetos, Sobre e Contato. Manifesto e Compromisso fazem parte da leitura contínua da página, embora não ocupem um item próprio no menu principal.

## 6. Memorial descritivo das seções

Esta seção registra a intenção, a solução de composição e a função de comunicação de cada parte da página.

### 6.1 Cabeçalho e navegação

**Intenção**  
Oferecer orientação constante sem disputar o protagonismo com o conteúdo.

**Solução adotada**  
O cabeçalho permanece fixo no topo. A identificação da marca fica à esquerda, enquanto os links de navegação ocupam a área direita. O controle de tema e o menu móvel complementam os recursos de navegação em telas menores.

**Comportamento visual**  
Sobre a abertura fotográfica, o cabeçalho utiliza uma superfície translúcida e texto claro para manter a leitura. Ao rolar a página, o estado visual do cabeçalho pode ser ajustado pela classe de rolagem, mantendo a navegação reconhecível.

**O que comunica**  
Organização, continuidade e facilidade de acesso às informações principais.

### 6.2 Hero — apresentação e primeira impressão

**Intenção**  
Apresentar a identidade profissional imediatamente e estabelecer a atmosfera visual que orienta o restante do website.

**Solução adotada**  
A abertura ocupa a altura predominante da primeira tela e utiliza uma fotografia de grande escala. O nome da profissional recebe destaque tipográfico, acompanhado da identificação da área de atuação e de um texto introdutório demonstrativo.

**Composição**  
O conteúdo é alinhado à esquerda e centralizado verticalmente em telas amplas. Uma camada de degradê escuro sobre a fotografia melhora o contraste e preserva a legibilidade. O convite de rolagem sinaliza que existe uma narrativa além da primeira tela.

**O que deseja comunicar**  
Presença, identidade, sensibilidade estética e uma primeira aproximação com o universo de arquitetura e interiores.

**Estado do conteúdo**  
O texto é demonstrativo e precisa ser validado pela cliente. A fotografia é ilustrativa, não representa obra atribuída à profissional.

### 6.3 Manifesto — essência e pensamento

**Intenção**  
Criar uma pausa editorial para apresentar a ideia central que orienta a relação entre arquitetura, espaço e pessoas.

**Solução adotada**  
A seção utiliza um título expressivo, texto de apoio e um monograma ampliado como elemento gráfico de fundo. A composição assimétrica evita a aparência de um bloco institucional convencional.

**Composição**  
O título é o elemento principal. O texto complementar ocupa uma largura menor e deslocada, criando contraste de escala e ritmo. O monograma aparece com baixa opacidade para atuar como textura visual, sem competir com a leitura.

**O que deseja comunicar**  
A ideia de que projetar envolve compreender modos de viver, necessidades e identidade, e não apenas escolher formas ou acabamentos.

**Estado do conteúdo**  
O texto presente é demonstrativo. A versão final deve refletir o posicionamento e as palavras aprovadas pela profissional.

### 6.4 Sobre — dimensão humana e profissional

**Intenção**  
Aproximar o visitante da pessoa e da atuação que estão por trás da marca.

**Solução adotada**  
A seção combina uma imagem vertical com um bloco textual. O arranjo em duas colunas cria uma relação entre imagem e narrativa, sem transformar a apresentação em uma biografia extensa.

**Composição**  
A imagem recebe uma legenda discreta. O texto utiliza título editorial e parágrafos curtos, com largura controlada para favorecer a leitura. Em telas menores, imagem e conteúdo passam a ocupar uma única coluna.

**O que deseja comunicar**  
A relação entre sensibilidade estética, funcionalidade, identidade e atenção às pessoas.

**Estado do conteúdo**  
A trajetória, formação, experiência, metodologia e demais informações profissionais precisam ser fornecidas ou confirmadas pela cliente. O texto atual é demonstrativo.

### 6.5 Serviços — compreensão das possibilidades de atuação

**Intenção**  
Ajudar o visitante a identificar quais necessidades podem ser atendidas pela profissional.

**Solução adotada**  
A área utiliza uma lista organizada em colunas, com numeração, título e acesso a detalhes. A disposição cria ritmo e facilita a comparação entre itens.

**Composição**  
Linhas finas separam os serviços; a numeração em tipografia serifada e os controles circulares funcionam como elementos de orientação. Em telas menores, a lista passa a uma coluna para preservar a leitura.

**O que deseja comunicar**  
Clareza sobre a atuação profissional e facilidade para reconhecer serviços relevantes.

**Estado do conteúdo**  
A lista contém sugestões demonstrativas e itens pendentes. A interface identifica sugestões e não deve ser interpretada como confirmação definitiva de serviços oferecidos. Somente os serviços validados pela cliente devem permanecer como oferta institucional.

### 6.6 Projetos — repertório e expressão visual

**Intenção**  
Reservar um espaço para demonstrar visualmente a linguagem, o repertório e a qualidade dos trabalhos da profissional.

**Solução adotada**  
A galeria utiliza uma grade assimétrica de doze colunas, com cartões de larguras variadas. A seleção de um cartão abre uma janela de detalhes com imagem, título e descrição.

**Composição**  
A variação de proporções evita uma sequência rígida de imagens idênticas. A ampliação sutil no hover oferece retorno visual em dispositivos que utilizam ponteiro. Em telas menores, a grade se reorganiza em duas colunas, com alguns cartões ocupando a largura total.

**O que deseja comunicar**  
A força da linguagem visual e a capacidade de transformar intenção em espaço.

**Estado do conteúdo**  
Atualmente, a galeria apresenta referências visuais ilustrativas, não projetos executados por Hellen Martins. A interface e os textos deixam essa distinção explícita. A substituição por obras reais depende de imagens fornecidas, identificação correta e autorização de divulgação.

### 6.7 Compromisso — transparência e confiança

**Intenção**  
Reservar um espaço institucional para apresentar informações que ajudem o visitante a compreender a postura profissional e a relação de trabalho.

**Solução adotada**  
A seção utiliza uma superfície escura, título de destaque e texto curto. A mudança de superfície cria uma pausa visual antes da seção de contato.

**O que deseja comunicar**  
Seriedade, transparência e responsabilidade na apresentação de informações.

**Estado do conteúdo**  
Metodologia, avaliações, depoimentos, certificações ou outros elementos de credibilidade somente devem ser incluídos quando houver informações reais, verificáveis e autorização para publicação. Não foram criados depoimentos fictícios para preencher esta área.

### 6.8 Contato — aproximação e continuidade

**Intenção**  
Concluir a jornada oferecendo um caminho claro para iniciar uma conversa.

**Solução adotada**  
A seção combina um convite textual com uma área reservada aos canais de atendimento. Há também um link externo para a localização compartilhada pela cliente.

**Composição**  
O título mantém a linguagem editorial das demais seções. A área de canais utiliza uma linha superior como referência de organização, enquanto o link de localização aparece como ação complementar.

**O que deseja comunicar**  
Disponibilidade para contato e facilidade para encontrar informações relevantes.

**Estado do conteúdo**  
Os canais oficiais de telefone, WhatsApp e e-mail estão pendentes de confirmação. Os valores demonstrativos não são transformados em links de contato ativos. O link de localização compartilhada está presente; endereço textual e município não foram presumidos.

### 6.9 Rodapé — encerramento e créditos

**Intenção**  
Encerrar a página de forma discreta, mantendo a identificação institucional e registrando a autoria do desenvolvimento.

**Solução adotada**  
O rodapé utiliza superfície escura, identificação da marca, informação de direitos autorais, espaço para o CNPJ demonstrativo e crédito de desenvolvimento.

**O que comunica**  
Continuidade da identidade visual, fechamento da experiência e transparência sobre a implementação.

**Estado do conteúdo**  
O CNPJ apresentado no código está marcado como exemplo. O crédito de desenvolvimento identifica ES TECNOLOGIA e aponta para seu website. Os dados institucionais da cliente devem ser confirmados antes da publicação definitiva.

## 7. Navegação e elementos persistentes

### 7.1 Navegação principal

O menu oferece acesso por âncoras às áreas centrais da página:

- Início
- Serviços
- Projetos
- Sobre
- Contato

O cabeçalho acompanha a rolagem e a seção em evidência pode ser indicada com `aria-current`. O objetivo é manter orientação sem exigir que o visitante retorne ao topo para se localizar.

### 7.2 Menu móvel

Em larguras menores, a navegação é apresentada como painel lateral. O botão informa seu estado por `aria-expanded` e controla o painel por `aria-controls`.

O menu pode ser fechado ao selecionar um link, tocar no fundo externo ou pressionar `Escape`. Enquanto está aberto, o conteúdo de fundo fica temporariamente inerte e a navegação por Tab é mantida dentro dos controles do cabeçalho. Ao fechar pelo controle ou pelo fundo, o foco pode retornar ao botão de abertura.

### 7.3 Alternância de tema

O controle de tema é discreto e utiliza ícones de sol e lua. Seu rótulo acessível informa a ação disponível, e o estado é refletido em `aria-pressed`. A preferência manual é armazenada localmente no navegador.

## 8. Interações e funcionalidades

| Recurso | Implementação | Objetivo |
|---|---|---|
| Navegação por âncoras | Links internos para IDs das seções | Acesso direto ao conteúdo. |
| Cabeçalho com estado de rolagem | Evento de scroll | Ajustar a apresentação da navegação durante a leitura. |
| Menu móvel | Painel lateral, fundo de fechamento e controle de foco | Facilitar a navegação em telas menores. |
| Tema claro/escuro | Atributo de tema no elemento raiz e `localStorage` | Permitir preferência visual persistente. |
| Indicação da seção ativa | `IntersectionObserver` | Dar referência de localização na página. |
| Entrada progressiva de elementos | `IntersectionObserver` e classes CSS | Criar transições discretas conforme o conteúdo entra na área visível. |
| Galeria de referências | Renderização por JavaScript e janela nativa `dialog` | Permitir observar imagens e descrições em detalhe. |
| Detalhes dos serviços | Lista gerada a partir de dados centrais e janela `dialog` | Apresentar informações complementares quando disponíveis. |
| Ano do rodapé | Data atual do navegador | Evitar atualização manual anual. |
| Link de localização | Link externo compartilhado | Permitir consulta da localização indicada. |

As interações foram construídas com HTML, CSS e APIs nativas do navegador. Não há dependência de framework JavaScript para os comportamentos descritos.

## 9. Responsividade, acessibilidade e movimento

### 9.1 Adaptação a telas

A composição é fluida e utiliza unidades relativas, limites de largura e funções como `clamp()`. As regras responsivas incluem ajustes para telas de até 900 px e 640 px, reorganizando navegação, colunas, serviços, galeria e rodapé.

O objetivo não é apenas reduzir elementos: é preservar hierarquia, legibilidade e intenção visual em diferentes dimensões.

### 9.2 Recursos de acessibilidade implementados

- Documento definido em português do Brasil por meio de `lang="pt-BR"`.
- Estrutura com elementos semânticos como `header`, `nav`, `main`, `section` e `footer`.
- Link para pular diretamente ao conteúdo principal.
- Rótulos acessíveis em botões e controles de navegação.
- Estados de menu e tema comunicados por atributos ARIA.
- Indicadores de foco visível para navegação por teclado.
- Textos alternativos em imagens de conteúdo.
- Janela de detalhes baseada no elemento nativo `dialog`.
- Respeito à preferência do sistema por movimento reduzido.
- Conteúdo institucional essencial presente no HTML, com JavaScript utilizado para aprimoramentos e renderizações complementares.

Esses recursos representam decisões de implementação voltadas à acessibilidade, mas não equivalem a uma certificação ou auditoria formal de conformidade. A validação com leitores de tela, teclado e ferramentas especializadas permanece importante.

### 9.3 Movimento e transições

As animações são discretas e subordinadas à leitura. Elementos marcados para revelação entram progressivamente quando se aproximam da área visível. Quando o usuário solicita movimento reduzido no sistema, as transições são minimizadas e os elementos permanecem visíveis.

## 10. Arquitetura técnica

### 10.1 Tecnologias

- **HTML5:** estrutura semântica, conteúdo principal, metadados e elementos nativos.
- **CSS3:** identidade visual, composição, responsividade, temas e transições.
- **JavaScript puro:** dados centrais, navegação e comportamentos interativos.
- **ES Modules:** divisão do JavaScript em módulos com responsabilidades específicas.
- **APIs nativas do navegador:** `IntersectionObserver`, `matchMedia`, `localStorage`, `dialog` e recursos de foco.

Não há framework de interface ou biblioteca de componentes instalada para o funcionamento principal do website.

### 10.2 Organização dos arquivos

```text
/
├── index.html
├── README.md
├── CSS/
│   ├── color.css
│   ├── style.css
│   ├── components.css
│   ├── sections.css
│   ├── responsive.css
│   └── transitions.css
├── JS/
│   ├── data.js
│   ├── script.js
│   ├── navigation.js
│   ├── theme.js
│   ├── responsive.js
│   ├── gallery.js
│   └── services.js
└── assets/
    └── icons/
        └── favicon.svg
```

### 10.3 Responsabilidade de cada arquivo

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Estrutura semântica, metadados, conteúdo de fallback, navegação e pontos de montagem das seções dinâmicas. |
| `CSS/color.css` | Variáveis de cor, tipografia, dimensões globais e tokens dos temas claro e escuro. |
| `CSS/style.css` | Regras fundamentais, normalização visual, foco e estilos globais. |
| `CSS/components.css` | Cabeçalho, marca, navegação, controles, superfícies e componentes reutilizáveis. |
| `CSS/sections.css` | Composição visual específica das seções da página e do rodapé. |
| `CSS/responsive.css` | Adaptações de layout e comportamento para diferentes larguras de tela. |
| `CSS/transitions.css` | Transições de entrada e tratamento de movimento reduzido. |
| `JS/data.js` | Fonte central de identidade, SEO, contatos, localização, desenvolvedor, serviços, projetos e referências visuais. |
| `JS/script.js` | Ponto de entrada, aplicação dos dados centrais e inicialização dos módulos. |
| `JS/navigation.js` | Menu, âncoras, foco, estado do cabeçalho e identificação da seção ativa. |
| `JS/theme.js` | Estado, alternância e persistência dos temas. |
| `JS/responsive.js` | Comportamentos progressivos, observação de elementos e atualização do ano. |
| `JS/gallery.js` | Renderização da galeria e abertura dos detalhes em janela nativa. |
| `JS/services.js` | Filtragem, renderização e apresentação detalhada dos serviços. |
| `assets/icons/favicon.svg` | Ícone vetorial da página. |

### 10.4 Centralização de dados

O arquivo `JS/data.js` concentra informações que podem mudar sem exigir alterações espalhadas pela estrutura da página. Essa organização facilita a manutenção e reduz o risco de divergência entre diferentes áreas.

Os dados incluem:

- identificação e nome profissional;
- descrição para mecanismos de busca;
- canais de contato;
- link de localização;
- crédito de desenvolvimento;
- lista de serviços e seu estado de validação;
- projetos reais, quando existirem e estiverem autorizados;
- referências visuais demonstrativas.

O módulo `JS/script.js` lê essa fonte central e aplica os valores nos pontos correspondentes do HTML.

## 11. Conteúdo, imagens e integridade das informações

A integridade das informações é um requisito do projeto. O website deve distinguir claramente conteúdo real, conteúdo demonstrativo e conteúdo ainda não fornecido.

### 11.1 Dados de exemplo

Os seguintes valores estão presentes como placeholders:

| Campo | Valor demonstrativo | Tratamento |
|---|---|---|
| Telefone | `99999-9999` | Exemplo, não é canal oficial. |
| WhatsApp | `99999-9999` | Exemplo, não gera link ativo de atendimento. |
| E-mail | `exemplo@gmail.com` | Exemplo, não é endereço oficial. |
| CNPJ | `00.000.000/0000-00` | Exemplo, não identifica a empresa cliente. |

Esses valores existem apenas para demonstrar a apresentação visual e estrutural. Devem ser substituídos por dados oficiais confirmados antes de qualquer publicação definitiva.

O CNPJ da cliente e os dados de ES TECNOLOGIA são informações distintas. O crédito de desenvolvimento não deve ser confundido com a identificação jurídica da empresa cliente.

### 11.2 Textos demonstrativos

Os textos presentes no Hero, Manifesto e Sobre são exemplos de redação e posicionamento. Eles não devem ser considerados declarações oficiais da profissional até que sejam revisados e aprovados.

A relação de serviços também contém sugestões e itens pendentes. A existência de um item na estrutura de dados não significa que o serviço tenha sido confirmado.

### 11.3 Referências visuais e projetos

As imagens atualmente utilizadas na abertura, na seção Sobre e na galeria são referências ilustrativas carregadas do Unsplash. Elas ajudam a avaliar a composição, a proporção e a atmosfera visual do website.

**Essas imagens não representam obras executadas por Hellen Martins e não devem ser apresentadas como portfólio real.**

A lista de projetos reais está vazia no conjunto de dados atual. Quando houver materiais oficiais, a substituição deverá considerar:

1. arquivo fornecido ou autorizado para uso;
2. identificação correta do projeto;
3. descrição fiel, sem atribuições não comprovadas;
4. autorização para divulgação;
5. otimização de dimensões e peso das imagens;
6. texto alternativo adequado ao conteúdo visual.

### 11.4 Marca e logotipo

O monograma textual utilizado na interface é uma solução provisória de identificação visual. Ele não substitui nem representa o arquivo oficial de logotipo. Quando a cliente disponibilizar e aprovar os arquivos finais da marca, a implementação deverá ser atualizada de acordo com as orientações recebidas.

### 11.5 Informações que dependem de validação

Antes da publicação definitiva, devem ser confirmados, conforme aplicável:

- textos institucionais e posicionamento;
- biografia, formação e informações profissionais;
- serviços efetivamente oferecidos;
- projetos e fotografias autorizadas;
- logotipo e demais arquivos oficiais da marca;
- telefone, WhatsApp e e-mail;
- CNPJ e demais dados empresariais;
- informações de localização e identificação do município;
- conteúdos de metodologia, avaliações e depoimentos.

## 12. Privacidade e limites funcionais

O escopo atual prioriza uma apresentação institucional simples e direta.

### Não fazem parte da implementação atual

- formulário de contato;
- processamento ou envio de formulários;
- integração de agendamento;
- área de login ou cadastro;
- painel administrativo;
- mapa incorporado;
- integração com CRM;
- ferramenta de analytics ou rastreamento configurada no código atual.

O contato é direcionado aos canais oficiais quando forem confirmados. O website não deve exibir canais fictícios como se fossem reais.

O link de localização é externo e abre o recurso compartilhado. Isso não significa que exista um mapa incorporado na página.

Esta descrição registra o que está previsto e identificado na implementação consultada; não substitui uma auditoria de rede, privacidade, hospedagem ou serviços de terceiros.

## 13. Como executar localmente

O projeto utiliza módulos JavaScript nativos. Por isso, deve ser aberto por um servidor HTTP local, em vez de depender da abertura direta do arquivo por `file://`.

### Opção com Visual Studio Code

1. Clone ou baixe o repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Utilize uma extensão de servidor local, como Live Server.
4. Inicie o servidor a partir do arquivo `index.html`.
5. Acesse o endereço local informado pela extensão.

Exemplo de clonagem:

```bash
git clone https://github.com/eliveltonsantos0793/hellen-martins-arquitetura-e-interiores.git
cd hellen-martins-arquitetura-e-interiores
```

Não há etapa de compilação ou instalação de dependências de framework para executar a versão atual.

## 14. Manutenção e evolução

Para manter a coerência do projeto, recomenda-se seguir estas orientações:

- Alterar primeiro os dados centralizados em `JS/data.js`, sempre que a mudança for de conteúdo.
- Manter os textos de exemplo identificados até que sejam aprovados.
- Não promover serviços pendentes para o estado aprovado sem confirmação da cliente.
- Não cadastrar projetos como reais sem material e autorização.
- Preservar a distinção entre os dados da cliente e os créditos da desenvolvedora.
- Concentrar tokens de cor e tipografia em `CSS/color.css`.
- Manter estilos globais, componentes, seções, responsividade e transições em seus arquivos próprios.
- Preservar os atributos semânticos e acessíveis ao alterar controles e navegação.
- Testar novamente os temas claro e escuro após mudanças de cor.
- Testar navegação por teclado, menu móvel e movimento reduzido após alterações de interação.
- Atualizar este README sempre que uma decisão de arquitetura, escopo ou funcionalidade for modificada.

Mudanças de estrutura, integrações ou funcionalidades fora do escopo aprovado devem ser avaliadas e documentadas antes da implementação.

## 15. Estado do projeto e validações

### Situação do repositório

As alterações técnicas anteriores foram integradas à branch `master`. O desenvolvimento do website e a integração do código ao repositório são etapas distintas da publicação e da homologação visual.

### Validações que precisam permanecer separadas

| Etapa | Situação documentada |
|---|---|
| Estrutura e implementação do código | Implementadas no repositório. |
| Integração das alterações na `master` | Realizada. |
| Publicação efetiva da versão atual | Deve ser confirmada no ambiente de hospedagem/GitHub Pages. |
| Inspeção visual após publicação | Pendente de homologação. |
| Testes reais em Chrome, Edge e Firefox | Não registrados como concluídos nesta entrega. |
| Testes reais em Safari para macOS e iPhone/iPad | Não registrados como concluídos nesta entrega. |
| Validação final dos conteúdos pela cliente | Pendente. |
| Substituição dos dados e imagens demonstrativos | Pendente conforme fornecimento e aprovação dos materiais. |

A integração na branch principal não comprova, por si só, que a versão atual foi publicada, nem que passou por testes em todos os navegadores e dispositivos. Essas etapas devem ser registradas somente após sua execução.

## 16. Créditos

**Projeto institucional:** Hellen Martins — Arquitetura e Interiores  
**Desenvolvimento:** [ES TECNOLOGIA](https://www.eliveltonsantos.com.br)  
**Repositório:** [GitHub](https://github.com/eliveltonsantos0793/hellen-martins-arquitetura-e-interiores)

O desenvolvimento busca traduzir uma intenção de marca em uma experiência digital organizada, acessível e tecnicamente sustentável. Cada escolha visual e funcional deve contribuir para a comunicação do projeto — sem perder de vista que a identidade, a história profissional e os trabalhos apresentados pertencem à cliente e devem ser representados com fidelidade.

---

*Este memorial deve acompanhar a evolução do website. Quando uma decisão for alterada, o código e sua documentação devem permanecer alinhados.*
