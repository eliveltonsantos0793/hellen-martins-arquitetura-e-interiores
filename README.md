# Hellen Martins — Arquitetura e Interiores

Website institucional One Page em planejamento e implementação, conforme o Documento Oficial Mestre v6.4.

## Tecnologias

- HTML5 semântico
- CSS3 (sem framework)
- JavaScript puro com ES Modules nativos
- Recursos nativos do navegador para navegação, observação de elementos e diálogos

## Estrutura

- `index.html`: estrutura semântica, metadados, navegação e conteúdo de fallback.
- `CSS/`: identidade, estilos globais, componentes, seções, responsividade e transições.
- `JS/data.js`: fonte central de identidade, SEO, contatos, localização, desenvolvedora, serviços, projetos e referências visuais.
- `JS/script.js`: ponto de entrada e coordenação dos módulos.
- `JS/navigation.js`: menu, cabeçalho, âncoras, seção ativa e acessibilidade do menu mobile.
- `JS/theme.js`: alternância persistente entre os temas claro e escuro.
- `JS/responsive.js`: entradas progressivas e pequenos comportamentos adaptativos.
- `JS/gallery.js`: galeria e apresentação detalhada.
- `JS/services.js`: renderização e apresentação detalhada de serviços.
- `assets/icons/`: ícones e favicon.

## Dados pendentes

Os textos e dados de exemplo em `JS/data.js` são placeholders fictícios para orientar a cliente. Telefone, WhatsApp, e-mail e CNPJ demonstrativos não são dados reais e devem ser substituídos e validados antes da publicação. Não preencher dados de contato, endereço, município, dados profissionais, serviços efetivamente oferecidos ou identificação da desenvolvedora sem confirmação oficial.

## Imagens

A marca exibida nesta etapa usa um monograma tipográfico temporário em texto; ele não substitui nem pretende reproduzir o arquivo oficial do logotipo, que deverá ser inserido quando os arquivos finais forem disponibilizados. As pastas de imagens locais foram preparadas para receber os materiais autorizados.

As fotografias atualmente referenciadas em `JS/data.js` e no Hero são imagens ilustrativas hospedadas no Unsplash. A galeria identifica expressamente essas imagens como referências visuais, não como projetos executados por Hellen Martins. Antes da publicação, validar direitos e adequação de uso, preferir arquivos autorizados e otimizados no próprio projeto e substituir as referências por fotografias reais quando disponíveis.

## Decisões técnicas e privacidade

- Não há formulário de contato.
- Não há integração de agendamento.
- Não há mapa incorporado nem rastreamento/analytics nesta versão.
- Os canais oficiais só serão exibidos após confirmação.
- Links externos usam `rel="noopener noreferrer"` quando abertos em nova aba.
- As animações respeitam `prefers-reduced-motion`.
- O tema claro é o padrão inicial; a escolha manual entre claro e escuro é salva em `localStorage` (`hm-theme`).
- O menu mobile fecha ao selecionar um link, clicar fora da navegação ou pressionar `Escape`; o fundo fica inerte enquanto o menu está aberto e o foco é mantido dentro do cabeçalho.
- O conteúdo institucional principal existe no HTML; JavaScript aprimora galerias e serviços sem criar dependência para a leitura essencial.

## Execução local

Como o projeto utiliza ES Modules, execute-o por um servidor HTTP local (por exemplo, a extensão Live Server do VS Code). Abrir diretamente o arquivo via `file://` pode bloquear módulos por política do navegador.

## Status

Implementação em branch de trabalho, não publicada. Desenvolvimento e publicação continuam sujeitos à validação e autorização previstas no Documento Oficial Mestre.
