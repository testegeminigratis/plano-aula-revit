/**
 * Plano de Curso — Revit Architecture
 * Site Estático Independente
 * Autor: Professor Cleverson Leonardo dos Santos
 * © 2026 — Todos os direitos reservados
 */

// ============ DATA ============

const schedule = [
  { aula: 1, tema: "Introdução ao BIM e Interface do Revit", horas: 3, fase: "Fundamentos", conteudos: ["Conceito de BIM vs CAD","Interface do Revit: Ribbon, Project Browser, Properties","Navegação 3D: Orbit, Zoom, Pan","Criação de novo projeto e configuração de unidades","Templates e famílias do Revit"], capacidades: ["Visão sistêmica","Zelo por equipamentos"] },
  { aula: 2, tema: "Níveis, Eixos e Configuração do Projeto", horas: 3, fase: "Fundamentos", conteudos: ["Configuração de níveis (Levels)","Criação de eixos (Grids)","Configuração do terreno e localização","Importação de arquivo CAD como referência","Organização do Project Browser"], capacidades: ["Atenção a detalhes","Visão sistêmica"] },
  { aula: 3, tema: "Paredes — Tipos, Criação e Edição", horas: 3, fase: "Planta Baixa", conteudos: ["Tipos de paredes (básica, cortina, empilhada)","Criação de paredes internas e externas","Edição de perfil de parede","Junções e conexões de paredes","Propriedades: altura, espessura, materiais"], capacidades: ["Desenhar planta baixa","Edição de projetos"] },
  { aula: 4, tema: "Portas, Janelas e Componentes", horas: 3, fase: "Planta Baixa", conteudos: ["Inserção de portas (tipos e dimensões)","Inserção de janelas (tipos e peitoril)","Carregamento de famílias da biblioteca","Edição de propriedades de esquadrias","Tabela de esquadrias"], capacidades: ["Desenhar planta baixa","Edição de projetos"] },
  { aula: 5, tema: "Pisos, Forros e Ambientes", horas: 3, fase: "Modelo 3D", conteudos: ["Criação de pisos por contorno","Tipos de piso e materiais","Criação de forros (Ceiling)","Definição de ambientes (Rooms)","Etiquetas de ambiente e área"], capacidades: ["Desenhar em 3D","Atenção a detalhes"] },
  { aula: 6, tema: "Cobertura — Telhados e Lajes", horas: 3, fase: "Modelo 3D", conteudos: ["Telhado por perímetro (Roof by Footprint)","Telhado por extrusão","Configuração de inclinação e beirais","Lajes de cobertura","Calhas e rufos"], capacidades: ["Desenhar em 3D","Edição de projetos"] },
  { aula: 7, tema: "Escadas, Rampas e Guarda-corpos", horas: 3, fase: "Modelo 3D", conteudos: ["Criação de escadas por componente","Configuração de degraus e patamares","Criação de rampas","Guarda-corpos (Railings)","Edição de perfis e materiais"], capacidades: ["Desenhar em 3D","Desenhar projetos estruturais"] },
  { aula: 8, tema: "Terreno e Elementos Externos", horas: 3, fase: "Modelo 3D", conteudos: ["Modelagem de terreno (Toposurface)","Plataforma de construção","Muros de arrimo e cercas","Componentes de paisagismo","Estacionamento e calçadas"], capacidades: ["Desenhar em 3D","Visão sistêmica"] },
  { aula: 9, tema: "Cotagem, Anotações e Textos", horas: 3, fase: "Documentação", conteudos: ["Cotas alinhadas e lineares","Cotas de nível e elevação","Textos e etiquetas","Símbolos de corte e detalhe","Configuração de estilos de anotação"], capacidades: ["Desenhar planta baixa","Atenção a detalhes"] },
  { aula: 10, tema: "Cortes e Elevações (Fachadas)", horas: 3, fase: "Documentação", conteudos: ["Criação de cortes (Sections)","Configuração de profundidade e alcance","Elevações internas e externas","Detalhamento de cortes","Anotações em cortes e fachadas"], capacidades: ["Desenhar planta baixa","Desenhar em 3D"] },
  { aula: 11, tema: "Elementos Estruturais", horas: 3, fase: "Documentação", conteudos: ["Pilares estruturais e arquitetônicos","Vigas (Structural Framing)","Fundações (Foundations)","Lajes estruturais","Visualização do modelo analítico"], capacidades: ["Desenhar projetos estruturais","Edição de projetos"] },
  { aula: 12, tema: "Materiais, Renderização e Visualização", horas: 3, fase: "Finalização", conteudos: ["Biblioteca de materiais do Revit","Aplicação e edição de materiais","Configuração de câmeras e vistas 3D","Renderização interna do Revit","Exportação de imagens renderizadas"], capacidades: ["Edição de projetos","Atenção a detalhes"] },
  { aula: 13, tema: "Pranchas, Carimbo e Impressão", horas: 3, fase: "Finalização", conteudos: ["Criação de folhas (Sheets)","Configuração de carimbo (Title Block)","Posicionamento de vistas nas pranchas","Escalas e configuração de impressão","Exportação para PDF e DWG"], capacidades: ["Edição de projetos","Visão sistêmica"] },
  { aula: 14, tema: "Revisão Final e Apresentação do Projeto", horas: 1, fase: "Apresentação", conteudos: ["Revisão geral do projeto","Verificação de inconsistências (Warnings)","Apresentação oral do projeto para a turma","Avaliação final e feedback","Encerramento e certificação"], capacidades: ["Todas as capacidades"] },
];

const planData = [
  { aula:1, tema:"Introdução ao BIM e Interface do Revit", duracao:"3 horas", fase:"Fundamentos", objetivoEspecifico:"Compreender o conceito BIM e navegar com fluência pela interface do Revit Architecture.", capacidadesTecnicas:["Realizar a edição de projetos com o uso de ferramentas do software"], capacidadesSocioemocionais:["Demonstrar zelo pelo uso de equipamentos","Demonstrar visão sistêmica"], conhecimentos:["Conceito de BIM vs CAD tradicional","Vantagens do BIM na construção civil","Interface do Revit: Ribbon, Quick Access Toolbar, Project Browser, Properties Palette","Navegação 3D: ViewCube, Steering Wheel, Orbit, Zoom, Pan","Criação de novo projeto a partir de template","Configuração de unidades (métricas)","Salvamento e organização de arquivos"], metodologia:["Exposição dialogada sobre BIM e mercado de trabalho (30 min)","Demonstração guiada da interface do Revit (45 min)","Prática supervisionada: navegação e exploração da interface (45 min)","Atividade: criar novo projeto e configurar unidades (45 min)","Discussão e dúvidas (15 min)"], recursos:["Computadores com Revit instalado","Projetor multimídia","Apostila do curso"], avaliacao:"Observação direta da navegação na interface e criação do arquivo de projeto." },
  { aula:2, tema:"Níveis, Eixos e Configuração do Projeto", duracao:"3 horas", fase:"Fundamentos", objetivoEspecifico:"Configurar a estrutura base do projeto com níveis e eixos de referência.", capacidadesTecnicas:["Realizar a edição de projetos com o uso de ferramentas do software"], capacidadesSocioemocionais:["Demonstrar atenção a detalhes","Demonstrar visão sistêmica"], conhecimentos:["Conceito e importância dos Níveis (Levels)","Criação e edição de níveis","Conceito e criação de Eixos (Grids)","Importação de arquivo DWG como referência","Configuração de localização do projeto","Organização do Project Browser","Início do lançamento do terreno da SA"], metodologia:["Revisão da aula anterior e contextualização da SA (20 min)","Demonstração: criação de níveis e eixos (40 min)","Prática: configurar níveis do projeto da SA (60 min)","Demonstração: importação de DWG (30 min)","Prática: organização do projeto (30 min)"], recursos:["Computadores com Revit","Arquivo DWG de referência da planta","Projetor"], avaliacao:"Verificação do arquivo com níveis e eixos configurados corretamente." },
  { aula:3, tema:"Paredes — Tipos, Criação e Edição", duracao:"3 horas", fase:"Planta Baixa", objetivoEspecifico:"Criar e editar paredes internas e externas da residência conforme o projeto.", capacidadesTecnicas:["Desenhar planta baixa de projetos de edificações","Realizar a edição de projetos"], capacidadesSocioemocionais:["Demonstrar atenção a detalhes"], conhecimentos:["Tipos de paredes: básica, cortina, empilhada","Paredes internas (15cm) e externas (20cm)","Ferramentas de desenho: Line, Rectangle, Pick Lines","Edição de perfil de parede","Junções e limpeza de interseções","Propriedades: altura, base, topo, materiais","Aplicação ao projeto da SA: lançamento de todas as paredes"], metodologia:["Contextualização: paredes no projeto da SA (15 min)","Demonstração: tipos e criação de paredes (45 min)","Prática supervisionada: paredes externas da residência (60 min)","Prática: paredes internas e divisórias (45 min)","Revisão e correção coletiva (15 min)"], recursos:["Computadores com Revit","Planta baixa de referência (impressa e digital)","Projetor"], avaliacao:"Planta com todas as paredes lançadas, dimensões e junções corretas." },
  { aula:4, tema:"Portas, Janelas e Componentes", duracao:"3 horas", fase:"Planta Baixa", objetivoEspecifico:"Inserir e configurar esquadrias (portas e janelas) no projeto.", capacidadesTecnicas:["Desenhar planta baixa de projetos de edificações","Realizar a edição de projetos"], capacidadesSocioemocionais:["Demonstrar atenção a detalhes","Demonstrar zelo pelo uso de equipamentos"], conhecimentos:["Famílias de portas: internas, externas, correr","Famílias de janelas: maxim-ar, correr, basculante","Inserção e posicionamento de esquadrias","Edição de dimensões e peitoril","Carregamento de famílias da biblioteca","Criação de tabela de esquadrias (Schedule)","ENTREGA 1: Planta baixa completa com paredes, portas e janelas"], metodologia:["Revisão: paredes lançadas (10 min)","Demonstração: inserção de portas e janelas (45 min)","Prática: inserir todas as esquadrias do projeto (75 min)","Demonstração: tabela de esquadrias (20 min)","Prática: criar tabela + revisão da Entrega 1 (30 min)"], recursos:["Computadores com Revit","Biblioteca de famílias","Projetor"], avaliacao:"ENTREGA 1 — Planta baixa completa avaliada conforme critérios da SA." },
  { aula:5, tema:"Pisos, Forros e Ambientes", duracao:"3 horas", fase:"Modelo 3D", objetivoEspecifico:"Modelar pisos e forros e definir os ambientes da residência.", capacidadesTecnicas:["Desenhar projetos de edificações em três dimensões"], capacidadesSocioemocionais:["Demonstrar atenção a detalhes"], conhecimentos:["Criação de pisos por contorno (Floor by Sketch)","Tipos de piso: cerâmico, porcelanato, cimentado","Edição de materiais de piso","Criação de forros (Ceiling)","Definição de ambientes (Rooms)","Etiquetas de ambiente com nome e área","Esquema de cores por ambiente"], metodologia:["Contextualização: transição 2D para 3D (15 min)","Demonstração: criação de pisos (40 min)","Prática: pisos de todos os ambientes (60 min)","Demonstração e prática: forros e ambientes (45 min)","Verificação coletiva em vista 3D (20 min)"], recursos:["Computadores com Revit","Catálogo de materiais","Projetor"], avaliacao:"Modelo com pisos, forros e ambientes definidos corretamente." },
  { aula:6, tema:"Cobertura — Telhados e Lajes", duracao:"3 horas", fase:"Modelo 3D", objetivoEspecifico:"Criar a cobertura da residência com telhado de duas águas.", capacidadesTecnicas:["Desenhar projetos de edificações em três dimensões","Realizar a edição de projetos"], capacidadesSocioemocionais:["Demonstrar visão sistêmica"], conhecimentos:["Telhado por perímetro (Roof by Footprint)","Telhado por extrusão (Roof by Extrusion)","Configuração de inclinação (slope)","Beirais e platibandas","Laje de cobertura","Calhas e rufos (componentes)","Aplicação ao projeto: telhado duas águas conforme SA"], metodologia:["Teoria: tipos de cobertura e inclinação (20 min)","Demonstração: Roof by Footprint (40 min)","Prática: criar telhado da residência (60 min)","Demonstração: detalhes (calhas, beirais) (30 min)","Prática e ajustes (30 min)"], recursos:["Computadores com Revit","Referência de inclinações de telhado","Projetor"], avaliacao:"Cobertura modelada com inclinação e beirais corretos." },
  { aula:7, tema:"Escadas, Rampas e Guarda-corpos", duracao:"3 horas", fase:"Modelo 3D", objetivoEspecifico:"Criar elementos de circulação vertical e proteção.", capacidadesTecnicas:["Desenhar projetos de edificações em três dimensões","Desenhar projetos estruturais em três dimensões"], capacidadesSocioemocionais:["Demonstrar atenção a detalhes"], conhecimentos:["Escadas por componente (Stair by Component)","Configuração: espelho, piso, largura, patamar","Normas de escadas (NBR 9077)","Criação de rampas de acesso","Guarda-corpos (Railings) e corrimãos","Edição de perfis e balaústres","Aplicação: escada de acesso e rampa PNE (se aplicável)"], metodologia:["Teoria: normas de escadas e acessibilidade (20 min)","Demonstração: escada por componente (45 min)","Prática: criar escada no projeto (60 min)","Demonstração e prática: rampas e guarda-corpos (45 min)","Revisão 3D do modelo (10 min)"], recursos:["Computadores com Revit","Tabela de dimensionamento de escadas","Projetor"], avaliacao:"Escada e guarda-corpo modelados conforme normas." },
  { aula:8, tema:"Terreno e Elementos Externos", duracao:"3 horas", fase:"Modelo 3D", objetivoEspecifico:"Modelar o terreno e elementos de paisagismo e infraestrutura externa.", capacidadesTecnicas:["Desenhar projetos de edificações em três dimensões"], capacidadesSocioemocionais:["Demonstrar visão sistêmica","Demonstrar zelo pelo uso de equipamentos"], conhecimentos:["Modelagem de terreno (Toposurface)","Plataforma de construção (Building Pad)","Muros de arrimo e cercas","Componentes de paisagismo (árvores, arbustos)","Calçadas, garagem e estacionamento","Implantação no terreno 10x25m da SA","ENTREGA 2: Modelo 3D completo"], metodologia:["Demonstração: terreno e plataforma (30 min)","Prática: modelar terreno da SA (45 min)","Demonstração: elementos externos (30 min)","Prática: completar área externa (45 min)","Revisão geral do modelo 3D — Entrega 2 (30 min)"], recursos:["Computadores com Revit","Biblioteca de componentes de paisagismo","Projetor"], avaliacao:"ENTREGA 2 — Modelo 3D completo avaliado conforme critérios da SA." },
  { aula:9, tema:"Cotagem, Anotações e Textos", duracao:"3 horas", fase:"Documentação", objetivoEspecifico:"Aplicar cotas dimensionais e anotações técnicas ao projeto.", capacidadesTecnicas:["Desenhar planta baixa de projetos de edificações","Realizar a edição de projetos"], capacidadesSocioemocionais:["Demonstrar atenção a detalhes"], conhecimentos:["Cotas alinhadas (Aligned Dimension)","Cotas lineares e angulares","Cotas de nível (Spot Elevation)","Textos e notas (Text, Keynote)","Etiquetas (Tags) de portas, janelas, ambientes","Símbolos de corte e detalhe","Configuração de estilos de anotação"], metodologia:["Teoria: normas de cotagem ABNT (20 min)","Demonstração: tipos de cotas no Revit (40 min)","Prática: cotar planta baixa completa (60 min)","Demonstração e prática: etiquetas e textos (40 min)","Revisão (20 min)"], recursos:["Computadores com Revit","Norma ABNT NBR 6492","Projetor"], avaliacao:"Planta baixa cotada com anotações conforme normas ABNT." },
  { aula:10, tema:"Cortes e Elevações (Fachadas)", duracao:"3 horas", fase:"Documentação", objetivoEspecifico:"Gerar e detalhar cortes e elevações do projeto.", capacidadesTecnicas:["Desenhar planta baixa de projetos de edificações","Desenhar projetos de edificações em três dimensões"], capacidadesSocioemocionais:["Demonstrar atenção a detalhes","Demonstrar visão sistêmica"], conhecimentos:["Criação de cortes (Section Views)","Configuração de profundidade e alcance do corte","Detalhamento de cortes (anotações, cotas de nível)","Elevações externas (4 fachadas)","Elevações internas (banheiro, cozinha)","Anotações em cortes e fachadas","Aplicação: 2 cortes + 4 fachadas da SA"], metodologia:["Teoria: importância dos cortes e fachadas (15 min)","Demonstração: criação de cortes (40 min)","Prática: criar 2 cortes do projeto (50 min)","Demonstração: elevações/fachadas (30 min)","Prática: gerar 4 fachadas (35 min)","Revisão (10 min)"], recursos:["Computadores com Revit","Exemplos de cortes e fachadas","Projetor"], avaliacao:"Cortes e fachadas gerados com anotações e cotas." },
  { aula:11, tema:"Elementos Estruturais", duracao:"3 horas", fase:"Documentação", objetivoEspecifico:"Inserir elementos estruturais básicos no modelo BIM.", capacidadesTecnicas:["Desenhar projetos estruturais em três dimensões","Realizar a edição de projetos"], capacidadesSocioemocionais:["Demonstrar visão sistêmica"], conhecimentos:["Pilares estruturais e arquitetônicos","Vigas (Structural Framing)","Fundações (Isolated, Strip, Mat)","Lajes estruturais","Modelo analítico (visualização)","Relação arquitetura x estrutura no BIM","ENTREGA 3: Cortes, fachadas e elementos estruturais"], metodologia:["Teoria: elementos estruturais em BIM (20 min)","Demonstração: pilares e vigas (40 min)","Prática: lançar estrutura da residência (60 min)","Demonstração: fundações (20 min)","Prática + Revisão Entrega 3 (40 min)"], recursos:["Computadores com Revit","Referência de seções estruturais","Projetor"], avaliacao:"ENTREGA 3 — Documentação e estrutura avaliadas conforme critérios da SA." },
  { aula:12, tema:"Materiais, Renderização e Visualização", duracao:"3 horas", fase:"Finalização", objetivoEspecifico:"Aplicar materiais realistas e gerar renderizações do projeto.", capacidadesTecnicas:["Realizar a edição de projetos com o uso de ferramentas do software"], capacidadesSocioemocionais:["Demonstrar atenção a detalhes","Demonstrar zelo pelo uso de equipamentos"], conhecimentos:["Biblioteca de materiais do Revit (Autodesk Materials)","Aplicação de materiais a elementos","Edição de aparência, física e identidade do material","Câmeras e vistas 3D perspectivadas","Configuração de iluminação (sol, artificial)","Renderização interna (Render in Cloud / Local)","Exportação de imagens (JPG, PNG)"], metodologia:["Demonstração: materiais e texturas (30 min)","Prática: aplicar materiais ao projeto (50 min)","Demonstração: câmeras e renderização (30 min)","Prática: posicionar câmeras e renderizar (50 min)","Análise coletiva das renderizações (20 min)"], recursos:["Computadores com Revit","Biblioteca de materiais","Projetor"], avaliacao:"Modelo com materiais aplicados e pelo menos 2 renderizações geradas." },
  { aula:13, tema:"Pranchas, Carimbo e Impressão", duracao:"3 horas", fase:"Finalização", objetivoEspecifico:"Montar pranchas técnicas formatadas para impressão e entrega.", capacidadesTecnicas:["Realizar a edição de projetos com o uso de ferramentas do software"], capacidadesSocioemocionais:["Demonstrar visão sistêmica","Demonstrar atenção a detalhes"], conhecimentos:["Criação de folhas (Sheets) — A1, A2, A3","Configuração e edição de carimbo (Title Block)","Posicionamento de vistas nas pranchas","Configuração de escalas por vista","Legenda e convenções","Exportação para PDF","Exportação para DWG (compatibilidade AutoCAD)"], metodologia:["Teoria: normas de pranchas ABNT (15 min)","Demonstração: criação de sheets e carimbo (40 min)","Prática: montar 3 pranchas do projeto (70 min)","Demonstração: exportação PDF e DWG (20 min)","Prática: exportar e revisar (35 min)"], recursos:["Computadores com Revit","Template de carimbo padrão","Projetor","Impressora (se disponível)"], avaliacao:"Pranchas montadas, formatadas e exportadas em PDF." },
  { aula:14, tema:"Revisão Final e Apresentação do Projeto", duracao:"1 hora (complemento das 40h)", fase:"Apresentação", objetivoEspecifico:"Apresentar o projeto completo e receber avaliação final.", capacidadesTecnicas:["Desenhar planta baixa de projetos de edificações","Desenhar projetos de edificações em três dimensões","Desenhar projetos estruturais em três dimensões","Realizar a edição de projetos"], capacidadesSocioemocionais:["Demonstrar zelo pelo uso de equipamentos","Demonstrar atenção a detalhes","Demonstrar visão sistêmica"], conhecimentos:["Verificação de Warnings e inconsistências","Revisão geral do modelo e pranchas","Apresentação oral do projeto (5 min por aluno)","Defesa das decisões de projeto","Avaliação final pelo docente","Feedback individual e coletivo","ENTREGA FINAL: Projeto completo"], metodologia:["Tempo para ajustes finais (15 min)","Apresentações individuais (5 min cada)","Avaliação e feedback do docente","Encerramento e orientações sobre certificação"], recursos:["Computadores com Revit","Projetor","Ficha de avaliação"], avaliacao:"ENTREGA FINAL — Avaliação completa do projeto conforme todos os critérios da SA." },
];

const taskData = [
  { aula:1, titulo:"Conhecendo o Revit e Criando seu Primeiro Projeto", fase:"Fundamentos", objetivo:"Criar um novo arquivo de projeto configurado corretamente.", entregavel:"Arquivo .rvt salvo com unidades em metros e template arquitetônico.", dica:"Salve seu arquivo frequentemente (Ctrl+S). Nomeie como: NOME_SOBRENOME_Residencia.rvt", passos:[{step:"Abrir o Revit",detail:"Clique duas vezes no ícone do Autodesk Revit na área de trabalho. Aguarde o carregamento completo."},{step:"Criar novo projeto",detail:"Na tela inicial, clique em 'New' > 'Project'. Selecione 'Architectural Template - Metric'. Clique em OK."},{step:"Explorar a interface",detail:"Identifique: Ribbon, Project Browser, Properties, Área de desenho."},{step:"Configurar unidades",detail:"Manage > Project Units. Configure Length para 'Meters' com 2 casas decimais."},{step:"Navegar pelas vistas",detail:"No Project Browser, dê duplo clique em 'Floor Plans > Level 1' e depois em 'Elevations > South'."},{step:"Praticar navegação 3D",detail:"Abra a vista 3D. Use: Scroll = Zoom, Botão do meio = Pan, Shift + Botão do meio = Orbit."},{step:"Salvar o projeto",detail:"File > Save As > Project. Nomeie: SEUNOME_Residencia.rvt."}] },
  { aula:2, titulo:"Configurando Níveis e Eixos do Projeto", fase:"Fundamentos", objetivo:"Configurar a estrutura base com níveis e eixos de referência.", entregavel:"Projeto com níveis (Térreo, Cobertura) e eixos configurados.", dica:"Os níveis definem os andares. Para residência térrea: Térreo (0.00) e Cobertura (2.80).", passos:[{step:"Abrir vista de Elevação",detail:"No Project Browser, dê duplo clique em 'Elevations > South'."},{step:"Renomear Level 1",detail:"Clique no texto 'Level 1'. Renomeie para 'Térreo'. Confirme clicando 'Yes'."},{step:"Ajustar Level 2",detail:"Renomeie para 'Cobertura'. Altere a elevação para 2.80m."},{step:"Criar eixos",detail:"Vá para 'Floor Plans > Térreo'. Architecture > Datum > Grid."},{step:"Configurar eixos verticais",detail:"Eixo A (0.00m), Eixo B (5.00m), Eixo C (10.00m)."},{step:"Configurar eixos horizontais",detail:"Eixo 1 (0.00m), Eixo 2 (8.00m), Eixo 3 (15.00m), Eixo 4 (25.00m)."},{step:"Importar DWG (opcional)",detail:"Insert > Link CAD > selecione o arquivo DWG. Posicione na origem (0,0)."},{step:"Salvar",detail:"Ctrl+S para salvar o progresso."}] },
  { aula:3, titulo:"Desenhando as Paredes da Residência", fase:"Planta Baixa", objetivo:"Lançar todas as paredes internas e externas da residência.", entregavel:"Planta com todas as paredes desenhadas (externas 20cm, internas 15cm).", dica:"Comece pelas paredes externas e depois faça as divisórias internas.", passos:[{step:"Abrir vista do Térreo",detail:"No Project Browser, dê duplo clique em 'Floor Plans > Térreo'."},{step:"Selecionar ferramenta Wall",detail:"Architecture > Build > Wall. Escolha 'Basic Wall: Generic - 200mm'."},{step:"Configurar propriedades",detail:"Height = 'Cobertura'. Location Line = 'Wall Centerline'."},{step:"Desenhar paredes externas",detail:"Desenhe o perímetro retangular da residência."},{step:"Trocar para parede interna",detail:"Mude para 'Basic Wall: Generic - 150mm'."},{step:"Desenhar paredes internas",detail:"Desenhe as divisórias conforme a planta."},{step:"Ajustar junções",detail:"Use Modify > Wall Joins para limpar as interseções."},{step:"Verificar em 3D",detail:"Abra a vista 3D para verificar. Salve (Ctrl+S)."}] },
  { aula:4, titulo:"Inserindo Portas e Janelas — Entrega 1", fase:"Planta Baixa", objetivo:"Inserir todas as esquadrias e completar a Entrega 1.", entregavel:"★ ENTREGA 1: Planta baixa completa com paredes, portas, janelas e cotas básicas.", dica:"Portas internas: 70-80cm. Porta de entrada: 80-90cm. Janelas de quarto: 120x120cm.", passos:[{step:"Carregar famílias de portas",detail:"Architecture > Build > Door. Clique em 'Load Family' se necessário."},{step:"Inserir porta de entrada",detail:"Selecione 'Single-Flush: 0900 x 2100mm'. Use espaço para inverter abertura."},{step:"Inserir portas internas",detail:"Mude para 0800 x 2100mm. Banheiro: 0700 x 2100mm."},{step:"Carregar famílias de janelas",detail:"Architecture > Build > Window. Load Family se necessário."},{step:"Inserir janelas",detail:"Quartos: 120x120cm. Banheiro: 60x60cm. Sala: 150x120cm."},{step:"Ajustar posições",detail:"Use cotas temporárias para posicionar corretamente."},{step:"Criar tabela de esquadrias",detail:"View > Schedules > Schedule/Quantities."},{step:"Adicionar cotas básicas",detail:"Annotate > Dimension > Aligned. Salve e revise."}] },
  { aula:5, titulo:"Modelando Pisos, Forros e Definindo Ambientes", fase:"Modelo 3D", objetivo:"Criar pisos e forros e identificar todos os ambientes.", entregavel:"Modelo com pisos diferenciados, forros e etiquetas de ambiente.", dica:"Use materiais diferentes: cerâmica no banheiro, porcelanato na sala, laminado nos quartos.", passos:[{step:"Criar piso da sala",detail:"Architecture > Build > Floor. 'Pick Walls' e selecione as paredes da sala."},{step:"Criar pisos dos quartos",detail:"Repita para cada quarto com laminado de madeira."},{step:"Criar pisos áreas molhadas",detail:"Banheiro, cozinha e lavanderia com piso cerâmico."},{step:"Criar piso externo",detail:"Garagem e área externa com piso cimentado."},{step:"Criar forros",detail:"Architecture > Build > Ceiling. Altura: 2.60m."},{step:"Definir ambientes (Rooms)",detail:"Architecture > Room & Area > Room."},{step:"Adicionar etiquetas",detail:"Architecture > Room & Area > Room Tag."},{step:"Verificar em 3D",detail:"Abra vista 3D e verifique. Salve."}] },
  { aula:6, titulo:"Criando o Telhado da Residência", fase:"Modelo 3D", objetivo:"Modelar o telhado de duas águas.", entregavel:"Telhado de duas águas com inclinação adequada e beirais.", dica:"Inclinação de 30% (≈17°). Beiral padrão: 60cm.", passos:[{step:"Ir para vista de Cobertura",detail:"Abra 'Floor Plans > Cobertura'."},{step:"Iniciar Roof by Footprint",detail:"Architecture > Build > Roof > Roof by Footprint."},{step:"Desenhar contorno do telhado",detail:"Use 'Pick Walls' nas 4 paredes externas."},{step:"Configurar inclinação",detail:"Linhas laterais: Slope = 30%. Frente/fundo: desmarque 'Defines Slope'."},{step:"Configurar beiral",detail:"Overhang = 0.60m."},{step:"Finalizar telhado",detail:"Clique em Finish (✓)."},{step:"Verificar em 3D",detail:"Verifique duas águas, cumeeira e beirais."},{step:"Ajustes finais",detail:"Edite se necessário. Salve."}] },
  { aula:7, titulo:"Escadas, Rampas e Guarda-corpos", fase:"Modelo 3D", objetivo:"Criar elementos de circulação vertical e proteção.", entregavel:"Escada de acesso e guarda-corpos.", dica:"Fórmula de Blondel: 2e + p = 63 a 65cm.", passos:[{step:"Abrir vista do Térreo",detail:"Identifique onde será a escada."},{step:"Criar escada",detail:"Architecture > Circulation > Stair."},{step:"Configurar degraus",detail:"Riser = 0.18m, Tread = 0.28m, Width = 1.00m."},{step:"Desenhar a escada",detail:"Clique e arraste na direção desejada."},{step:"Criar rampa PNE",detail:"Architecture > Circulation > Ramp. Incline = 8.33%."},{step:"Adicionar guarda-corpo",detail:"Architecture > Circulation > Railing. Altura: 1.10m."},{step:"Editar guarda-corpo",detail:"Edit Path para ajustar o percurso."},{step:"Verificar e salvar",detail:"Confira em 3D. Salve."}] },
  { aula:8, titulo:"Terreno e Elementos Externos — Entrega 2", fase:"Modelo 3D", objetivo:"Modelar o terreno e completar a Entrega 2.", entregavel:"★ ENTREGA 2: Modelo 3D completo com terreno e elementos externos.", dica:"O terreno é plano (10x25m). Use Toposurface com elevação 0.00.", passos:[{step:"Criar terreno",detail:"Massing & Site > Model Site > Toposurface."},{step:"Criar plataforma",detail:"Building Pad. Elevação: +0.15m."},{step:"Adicionar calçada",detail:"Use Floor com piso externo."},{step:"Criar muro/cerca",detail:"Wall com muro baixo (1.50m)."},{step:"Adicionar paisagismo",detail:"Site Component. Árvores e arbustos."},{step:"Modelar garagem",detail:"Verifique piso e portão."},{step:"Revisão geral 3D",detail:"Verifique tudo no modelo."},{step:"Preparar Entrega 2",detail:"Salve e revise a checklist."}] },
  { aula:9, titulo:"Cotando e Anotando o Projeto", fase:"Documentação", objetivo:"Aplicar cotas dimensionais e anotações técnicas.", entregavel:"Planta baixa completamente cotada conforme ABNT.", dica:"Use 3 linhas de cota: parciais, totais e de eixo.", passos:[{step:"Abrir planta do Térreo",detail:"Escala: 1:50."},{step:"Cotar paredes externas",detail:"Annotate > Dimension > Aligned."},{step:"Cotar ambientes internos",detail:"Cotas parciais para cada ambiente."},{step:"Cotar esquadrias",detail:"Posição em relação às paredes."},{step:"Cotas de nível",detail:"Annotate > Spot Elevation."},{step:"Inserir etiquetas",detail:"Tag by Category para portas e janelas."},{step:"Textos e notas",detail:"Annotate > Text."},{step:"Inserir símbolos",detail:"Símbolo de Norte e indicações de cortes."}] },
  { aula:10, titulo:"Gerando Cortes e Fachadas", fase:"Documentação", objetivo:"Criar cortes e as 4 fachadas.", entregavel:"2 cortes (AA e BB) e 4 fachadas detalhados.", dica:"Posicione cortes em áreas importantes.", passos:[{step:"Criar Corte AA",detail:"View > Create > Section. Transversal."},{step:"Criar Corte BB",detail:"Longitudinal passando pelo banheiro."},{step:"Detalhar Corte AA",detail:"Ajuste profundidade. Escala: 1:50."},{step:"Anotar Corte AA",detail:"Cotas de nível, altura de esquadrias."},{step:"Detalhar Corte BB",detail:"Repita o processo."},{step:"Ajustar Fachadas",detail:"Renomeie para Norte, Sul, Leste, Oeste."},{step:"Detalhar Fachadas",detail:"Cotas de nível, materiais de acabamento."},{step:"Revisar e salvar",detail:"Verifique consistência. Salve."}] },
  { aula:11, titulo:"Inserindo Elementos Estruturais — Entrega 3", fase:"Documentação", objetivo:"Lançar pilares, vigas e fundações.", entregavel:"★ ENTREGA 3: Documentação completa + elementos estruturais.", dica:"Pilares 20x20cm nos cantos e encontros de paredes.", passos:[{step:"Inserir pilares",detail:"Structure > Column. 200x200mm."},{step:"Configurar altura",detail:"Base = Térreo, Top = Cobertura."},{step:"Vigas baldrame",detail:"Structure > Beam. 200x300mm."},{step:"Vigas de respaldo",detail:"Nível Cobertura, conectando pilares."},{step:"Criar fundações",detail:"Structure > Foundation > Isolated. 60x60x30cm."},{step:"Criar laje",detail:"Structure > Floor (Structural). 10-12cm."},{step:"Modelo analítico",detail:"View > Analytical Model."},{step:"Preparar Entrega 3",detail:"Revise e apresente ao docente."}] },
  { aula:12, titulo:"Aplicando Materiais e Renderizando", fase:"Finalização", objetivo:"Aplicar materiais e gerar renderizações.", entregavel:"Modelo com materiais e 2 renderizações.", dica:"Use materiais da biblioteca Autodesk.", passos:[{step:"Editor de materiais",detail:"Manage > Materials."},{step:"Material paredes externas",detail:"Edit Type > Structure > Edit."},{step:"Materiais pisos",detail:"Edit Type para cada piso."},{step:"Material telhado",detail:"Telha cerâmica ou concreto."},{step:"Câmera externa",detail:"View > 3D View > Camera."},{step:"Câmera interna",detail:"Dentro da sala. Altura: 1.60m."},{step:"Renderizar",detail:"View > Render. Quality = Medium/High."},{step:"Exportar imagens",detail:"Export como JPG ou PNG."}] },
  { aula:13, titulo:"Montando Pranchas para Impressão", fase:"Finalização", objetivo:"Criar pranchas técnicas formatadas.", entregavel:"3 pranchas exportadas em PDF.", dica:"Prancha 1: Planta. Prancha 2: Cortes/Fachadas. Prancha 3: 3D/Tabelas.", passos:[{step:"Criar Prancha 1",detail:"View > Sheet > New Sheet. A2."},{step:"Inserir vista da planta",detail:"Arraste 'Floor Plans > Térreo'. Escala 1:50."},{step:"Editar carimbo",detail:"Preencha: Nome, Aluno, Data, Escala."},{step:"Criar Prancha 2",detail:"Cortes e Fachadas."},{step:"Criar Prancha 3",detail:"3D, Renderizações e Tabelas."},{step:"Adicionar legendas",detail:"Materiais e convenções."},{step:"Exportar PDF",detail:"File > Export > PDF."},{step:"Exportar DWG",detail:"File > Export > CAD Formats > DWG."}] },
  { aula:14, titulo:"Revisão Final e Apresentação do Projeto", fase:"Apresentação", objetivo:"Apresentar o projeto completo.", entregavel:"★ ENTREGA FINAL: Projeto completo apresentado e avaliado.", dica:"Prepare apresentação de 5 minutos.", passos:[{step:"Verificar Warnings",detail:"Manage > Inquiry > Review Warnings."},{step:"Revisão final",detail:"Percorra todas as vistas."},{step:"Verificar pranchas",detail:"Carimbo, vistas, escalas, legendas."},{step:"Preparar apresentação",detail:"Contexto, Planta, 3D, Cortes, Renderizações."},{step:"Apresentar",detail:"Use o projetor. 5 minutos."},{step:"Receber feedback",detail:"Ouça docente e colegas."},{step:"Entrega final",detail:"Arquivo .rvt, PDFs, imagens. Parabéns!"}] },
];

// ============ PHASE BADGE CLASSES ============
const phaseClass = {
  "Fundamentos": "badge-phase-fundamentos",
  "Planta Baixa": "badge-phase-planta",
  "Modelo 3D": "badge-phase-modelo",
  "Documentação": "badge-phase-documentacao",
  "Finalização": "badge-phase-finalizacao",
  "Apresentação": "badge-phase-apresentacao",
};

// ============ SIDEBAR NAVIGATION ============
document.addEventListener("DOMContentLoaded", function() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  const toggle = document.getElementById("mobileToggle");
  const navLinks = sidebar.querySelectorAll("nav a");

  toggle.addEventListener("click", function() {
    sidebar.classList.toggle("open");
    overlay.style.display = sidebar.classList.contains("open") ? "block" : "none";
  });

  overlay.addEventListener("click", function() {
    sidebar.classList.remove("open");
    overlay.style.display = "none";
  });

  navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
      navLinks.forEach(function(l) { l.classList.remove("active"); });
      link.classList.add("active");
      sidebar.classList.remove("open");
      overlay.style.display = "none";
    });
  });

  // Scroll spy
  var sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", function() {
    var scrollY = window.pageYOffset;
    sections.forEach(function(sec) {
      var top = sec.offsetTop - 120;
      var height = sec.offsetHeight;
      var id = sec.getAttribute("id");
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(function(l) {
          l.classList.remove("active");
          if (l.getAttribute("href") === "#" + id) l.classList.add("active");
        });
      }
    });
  });

  // Render dynamic sections
  renderSchedule();
  renderPlan();
  renderTasks();
  renderMaterial();
});

// ============ RENDER SCHEDULE ============
function renderSchedule() {
  var container = document.getElementById("scheduleList");
  if (!container) return;
  container.innerHTML = schedule.map(function(a) {
    return '<div class="card" style="margin-bottom:12px;"><div class="schedule-card">' +
      '<div style="display:flex;align-items:center;gap:12px;min-width:192px;flex-shrink:0;">' +
      '<div class="aula-number"><span class="aula-label">AULA</span><span class="aula-num">' + a.aula + '</span></div>' +
      '<div><span class="badge ' + phaseClass[a.fase] + '" style="font-size:10px;">' + a.fase + '</span>' +
      '<div style="font-size:12px;color:var(--gray-500);margin-top:4px;">🕐 ' + a.horas + 'h</div></div></div>' +
      '<div style="flex:1;"><h3 class="font-semibold text-sm" style="color:var(--navy);margin-bottom:8px;">' + a.tema + '</h3>' +
      '<div class="schedule-tags">' + a.conteudos.map(function(c) { return '<span class="schedule-tag">' + c + '</span>'; }).join("") + '</div></div>' +
      '<div style="min-width:192px;flex-shrink:0;"><p style="font-size:10px;color:var(--gray-400);text-transform:uppercase;font-weight:600;margin-bottom:4px;">Capacidades</p>' +
      a.capacidades.map(function(c) { return '<p style="font-size:11px;color:var(--gray-500);">' + c + '</p>'; }).join("") +
      '</div></div></div>';
  }).join("");
}

// ============ RENDER PLAN ============
function renderPlan() {
  var container = document.getElementById("planList");
  if (!container) return;
  container.innerHTML = planData.map(function(a) {
    var id = "plan-" + a.aula;
    return '<div class="card" style="margin-bottom:12px;">' +
      '<button class="accordion-header" onclick="toggleAccordion(\'' + id + '\')">' +
      '<div style="display:flex;align-items:center;gap:12px;">' +
      '<div class="aula-number"><span class="aula-label">AULA</span><span class="aula-num">' + a.aula + '</span></div>' +
      '<div><p class="font-semibold text-sm" style="color:var(--navy);">' + a.tema + '</p>' +
      '<div style="display:flex;align-items:center;gap:8px;margin-top:4px;">' +
      '<span class="badge badge-outline" style="font-size:10px;padding:1px 8px;">' + a.fase + '</span>' +
      '<span style="font-size:11px;color:var(--gray-400);">🕐 ' + a.duracao + '</span></div></div></div>' +
      '<span class="chevron" id="chevron-' + id + '" style="color:var(--gray-400);font-size:16px;">▼</span></button>' +
      '<div class="accordion-body" id="' + id + '"><div class="accordion-body-inner">' +
      '<div class="box box-blue rounded-lg mb-4"><h4 class="font-semibold text-sm" style="color:var(--blue-800);margin-bottom:4px;">🎯 Objetivo Específico</h4>' +
      '<p class="text-sm" style="color:var(--blue-700);">' + a.objetivoEspecifico + '</p></div>' +
      '<div class="grid-2 mb-4"><div><h4 style="font-size:12px;font-weight:600;color:var(--gray-500);text-transform:uppercase;margin-bottom:8px;">🔧 Capacidades Técnicas</h4>' +
      '<ul class="list-none space-y-2">' + a.capacidadesTecnicas.map(function(c) { return '<li class="flex items-start gap-2 text-sm" style="color:var(--gray-700);">☑️ ' + c + '</li>'; }).join("") + '</ul></div>' +
      '<div><h4 style="font-size:12px;font-weight:600;color:var(--gray-500);text-transform:uppercase;margin-bottom:8px;">🧠 Capacidades Socioemocionais</h4>' +
      '<ul class="list-none space-y-2">' + a.capacidadesSocioemocionais.map(function(c) { return '<li class="flex items-start gap-2 text-sm" style="color:var(--gray-700);">☑️ ' + c + '</li>'; }).join("") + '</ul></div></div>' +
      '<div class="mb-4"><h4 style="font-size:12px;font-weight:600;color:var(--gray-500);text-transform:uppercase;margin-bottom:8px;">📚 Conhecimentos / Conteúdos</h4>' +
      '<div class="grid-2">' + a.conhecimentos.map(function(c) { return '<p class="text-sm" style="color:var(--gray-600);margin-bottom:4px;"><span style="color:var(--red);font-weight:700;">•</span> ' + c + '</p>'; }).join("") + '</div></div>' +
      '<div class="box box-gray rounded-lg mb-4"><h4 style="font-size:12px;font-weight:600;color:var(--gray-500);text-transform:uppercase;margin-bottom:8px;">🎯 Estratégia Metodológica</h4>' +
      '<ol class="list-none space-y-2">' + a.metodologia.map(function(m, i) { return '<li class="flex items-start gap-2 text-sm" style="color:var(--gray-700);"><span class="step-num">' + (i+1) + '</span> ' + m + '</li>'; }).join("") + '</ol></div>' +
      '<div class="grid-2"><div><h4 style="font-size:12px;font-weight:600;color:var(--gray-500);text-transform:uppercase;margin-bottom:8px;">🖥️ Recursos Didáticos</h4>' +
      '<ul class="list-none space-y-2">' + a.recursos.map(function(r) { return '<li class="text-sm" style="color:var(--gray-600);">• ' + r + '</li>'; }).join("") + '</ul></div>' +
      '<div class="box box-green rounded-lg"><h4 style="font-size:12px;font-weight:600;color:var(--green-700);text-transform:uppercase;margin-bottom:4px;">✅ Avaliação</h4>' +
      '<p class="text-sm" style="color:var(--green-800);">' + a.avaliacao + '</p></div></div>' +
      '</div></div></div>';
  }).join("");
}

// ============ RENDER TASKS ============
var checkedSteps = {};

function renderTasks() {
  var container = document.getElementById("taskList");
  if (!container) return;
  container.innerHTML = taskData.map(function(task) {
    var id = "task-" + task.aula;
    var totalSteps = task.passos.length;
    var isEntrega = task.entregavel.indexOf("★") === 0;
    return '<div class="card" style="margin-bottom:12px;">' +
      '<button class="accordion-header" onclick="toggleAccordion(\'' + id + '\')">' +
      '<div style="display:flex;align-items:center;gap:12px;">' +
      '<div class="progress-ring" id="ring-' + task.aula + '">' +
      '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="none" stroke="#E5E7EB" stroke-width="4"/>' +
      '<circle cx="24" cy="24" r="20" fill="none" stroke="#2563EB" stroke-width="4" stroke-dasharray="0 125.6" stroke-linecap="round" id="ring-circle-' + task.aula + '"/></svg>' +
      '<span class="progress-text" id="ring-text-' + task.aula + '">0%</span></div>' +
      '<div><p class="font-semibold text-sm" style="color:var(--navy);">Aula ' + task.aula + ': ' + task.titulo + '</p>' +
      '<div style="display:flex;align-items:center;gap:8px;margin-top:4px;">' +
      '<span class="badge badge-outline" style="font-size:10px;padding:1px 8px;">' + task.fase + '</span>' +
      '<span style="font-size:11px;color:var(--gray-400);" id="step-count-' + task.aula + '">0/' + totalSteps + ' passos</span></div></div></div>' +
      '<span class="chevron" id="chevron-' + id + '" style="color:var(--gray-400);font-size:16px;">▼</span></button>' +
      '<div class="accordion-body" id="' + id + '"><div class="accordion-body-inner">' +
      '<div class="grid-2 mb-4">' +
      '<div class="box box-blue rounded-lg"><p style="font-size:12px;font-weight:600;color:var(--blue-700);margin-bottom:4px;">🎯 Objetivo</p><p class="text-sm" style="color:var(--blue-800);">' + task.objetivo + '</p></div>' +
      '<div class="box ' + (isEntrega ? 'box-red' : 'box-green') + ' rounded-lg"><p style="font-size:12px;font-weight:600;color:' + (isEntrega ? 'var(--red-700)' : 'var(--green-700)') + ';margin-bottom:4px;">📦 Entregável</p><p class="text-sm" style="color:' + (isEntrega ? 'var(--red-700);font-weight:600;' : 'var(--green-800)') + '">' + task.entregavel + '</p></div></div>' +
      '<div class="box box-amber rounded-lg mb-4 flex items-start gap-2"><span style="color:var(--amber-500);flex-shrink:0;margin-top:2px;">💡</span><div><p style="font-size:12px;font-weight:600;color:var(--amber-700);">Dica do Professor</p><p class="text-sm" style="color:var(--amber-800);">' + task.dica + '</p></div></div>' +
      '<h4 class="font-semibold text-sm" style="color:var(--gray-700);margin-bottom:12px;">📝 Passo a Passo:</h4>' +
      '<div class="space-y-3">' + task.passos.map(function(passo, i) {
        var key = task.aula + '-' + i;
        var checked = checkedSteps[key] || false;
        return '<div class="task-step ' + (checked ? 'checked' : '') + '" id="step-' + key + '">' +
          '<input type="checkbox" ' + (checked ? 'checked' : '') + ' onchange="toggleStep(' + task.aula + ',' + i + ')">' +
          '<div style="flex:1;"><div class="flex items-center gap-2"><span class="step-num">' + (i+1) + '</span>' +
          '<p class="font-semibold text-sm step-title ' + (checked ? 'done' : '') + '" id="title-' + key + '">' + passo.step + '</p></div>' +
          '<p class="text-sm" style="color:var(--gray-600);margin-top:4px;margin-left:28px;">' + passo.detail + '</p></div></div>';
      }).join("") + '</div>' +
      '<div class="box box-red rounded-lg mt-4 flex items-start gap-2"><span style="color:var(--red-500);flex-shrink:0;margin-top:2px;">⚠️</span>' +
      '<p class="text-xs" style="color:var(--red-700);"><strong>Importante:</strong> Salve seu arquivo (Ctrl+S) após cada etapa concluída. Em caso de dúvida, chame o docente antes de prosseguir.</p></div>' +
      '</div></div></div>';
  }).join("");
}

function toggleStep(aulaNum, stepIdx) {
  var key = aulaNum + '-' + stepIdx;
  checkedSteps[key] = !checkedSteps[key];
  var stepEl = document.getElementById('step-' + key);
  var titleEl = document.getElementById('title-' + key);
  if (checkedSteps[key]) {
    stepEl.classList.add('checked');
    titleEl.classList.add('done');
  } else {
    stepEl.classList.remove('checked');
    titleEl.classList.remove('done');
  }
  updateProgress(aulaNum);
}

function updateProgress(aulaNum) {
  var task = taskData.find(function(t) { return t.aula === aulaNum; });
  if (!task) return;
  var total = task.passos.length;
  var completed = 0;
  for (var i = 0; i < total; i++) {
    if (checkedSteps[aulaNum + '-' + i]) completed++;
  }
  var pct = Math.round((completed / total) * 100);
  var circumference = 125.6;
  var dashArray = (pct / 100) * circumference;
  var circle = document.getElementById('ring-circle-' + aulaNum);
  var text = document.getElementById('ring-text-' + aulaNum);
  var count = document.getElementById('step-count-' + aulaNum);
  if (circle) {
    circle.setAttribute('stroke-dasharray', dashArray + ' ' + circumference);
    circle.setAttribute('stroke', pct === 100 ? '#22C55E' : '#2563EB');
  }
  if (text) text.textContent = pct + '%';
  if (count) count.textContent = completed + '/' + total + ' passos';
}

// ============ ACCORDION TOGGLE ============
function toggleAccordion(id) {
  var body = document.getElementById(id);
  var chevron = document.getElementById('chevron-' + id);
  if (!body) return;
  var isOpen = body.classList.contains('open');
  // Close all others of same type
  var prefix = id.split('-')[0];
  document.querySelectorAll('.accordion-body').forEach(function(el) {
    if (el.id.indexOf(prefix) === 0) {
      el.classList.remove('open');
      var ch = document.getElementById('chevron-' + el.id);
      if (ch) ch.textContent = '▼';
    }
  });
  if (!isOpen) {
    body.classList.add('open');
    if (chevron) chevron.textContent = '▲';
  }
}

// ============ RENDER MATERIAL ============
function renderMaterial() {
  var container = document.getElementById("materialContent");
  if (!container) return;
  container.innerHTML =
    // Apostila
    '<div class="card card-border-left-cyan mb-6">' +
    '<div class="card-header"><div class="card-title">📘 Apostila do Curso (Digital)</div></div>' +
    '<div class="card-content">' +
    '<p class="text-sm" style="color:var(--gray-700);margin-bottom:16px;">A apostila digital do curso de Revit Architecture contém todo o conteúdo teórico e prático abordado nas 14 aulas.</p>' +
    '<div class="grid-3 mb-4">' +
    buildModuleCard("Módulo 1 — Fundamentos", "Introdução ao BIM, Interface do Revit, Níveis e Eixos", "Aulas 1-2", "🖥️") +
    buildModuleCard("Módulo 2 — Planta Baixa", "Paredes, Portas, Janelas, Componentes", "Aulas 3-4", "✏️") +
    buildModuleCard("Módulo 3 — Modelo 3D", "Pisos, Forros, Telhado, Escadas, Terreno", "Aulas 5-8", "📐") +
    buildModuleCard("Módulo 4 — Documentação", "Cotas, Cortes, Fachadas, Estrutura", "Aulas 9-11", "📄") +
    buildModuleCard("Módulo 5 — Finalização", "Materiais, Renderização, Pranchas", "Aulas 12-13", "📂") +
    buildModuleCard("Módulo 6 — Apresentação", "Revisão final, Apresentação do projeto", "Aula 14", "✅") +
    '</div>' +
    '<div class="box box-gray rounded-lg flex items-start gap-2"><span style="color:var(--gray-500);flex-shrink:0;margin-top:2px;">ℹ️</span>' +
    '<p class="text-xs" style="color:var(--gray-600);">A apostila será entregue em formato PDF pelo docente no primeiro dia de aula.</p></div>' +
    '</div></div>' +

    // Planta DWG
    '<div class="card card-border-left-blue mb-6">' +
    '<div class="card-header"><div class="card-title">📐 Planta de Referência (DWG)</div></div>' +
    '<div class="card-content">' +
    '<p class="text-sm" style="color:var(--gray-700);margin-bottom:16px;">O arquivo DWG da planta de referência será utilizado como base para o desenvolvimento do projeto.</p>' +
    '<div class="box box-blue rounded-lg mb-4">' +
    '<h4 class="font-semibold text-sm" style="color:var(--blue-800);margin-bottom:8px;">📋 Conteúdo do arquivo DWG:</h4>' +
    '<ul class="list-none space-y-2 text-sm" style="color:var(--blue-700);">' +
    '<li>✅ Planta baixa cotada da residência (terreno 10x25m)</li>' +
    '<li>✅ Programa: 2 quartos, 1 banheiro, sala, cozinha, lavanderia, garagem</li>' +
    '<li>✅ Cotas dimensionais e indicação de esquadrias</li>' +
    '<li>✅ Layers organizados conforme padrão ABNT</li></ul></div>' +
    '<div class="box box-amber rounded-lg flex items-start gap-2"><span style="color:var(--amber-500);flex-shrink:0;margin-top:2px;">⚠️</span>' +
    '<p class="text-xs" style="color:var(--amber-700);"><strong>Como usar no Revit:</strong> Na Aula 2, importe via <code>Insert &gt; Link CAD</code>. O arquivo será fornecido pelo docente.</p></div>' +
    '</div></div>' +

    // Biblioteca de Famílias
    '<div class="card card-border-left-green mb-6">' +
    '<div class="card-header"><div class="card-title">📂 Biblioteca de Famílias Revit</div></div>' +
    '<div class="card-content">' +
    '<p class="text-sm" style="color:var(--gray-700);margin-bottom:16px;">Famílias do Revit são componentes paramétricos que você insere no projeto.</p>' +
    '<div class="grid-2 mb-4">' +
    buildFamilyCard("🚪 Portas", ["Porta de abrir 1 folha (70, 80, 90cm)","Porta de correr","Porta pivotante","Porta de vidro"]) +
    buildFamilyCard("🪟 Janelas", ["Janela maxim-ar","Janela de correr 2 folhas","Janela basculante","Janela fixa"]) +
    buildFamilyCard("🪑 Mobiliário", ["Sofá, mesa, cadeiras","Cama de casal e solteiro","Pia, vaso sanitário, chuveiro","Fogão, geladeira, bancada"]) +
    buildFamilyCard("🌳 Paisagismo", ["Árvores (palmeira, ipê, ficus)","Arbustos e forrações","Veículo (carro referência)","Pessoas (escala humana)"]) +
    '</div>' +
    '<div class="box box-green rounded-lg"><h4 class="font-semibold text-xs" style="color:var(--green-700);margin-bottom:4px;">💡 Como carregar famílias no Revit:</h4>' +
    '<ol class="list-none text-xs" style="color:var(--green-800);">' +
    '<li style="margin-bottom:4px;">1. Vá em <code>Insert &gt; Load Family</code></li>' +
    '<li style="margin-bottom:4px;">2. Navegue até a pasta da biblioteca fornecida pelo docente</li>' +
    '<li style="margin-bottom:4px;">3. Selecione a família desejada (.rfa) e clique em Abrir</li>' +
    '<li>4. A família ficará disponível no Project Browser e no Type Selector</li></ol></div>' +
    '</div></div>' +

    // Guia de Instalação
    '<div class="card card-border-left-red mb-6">' +
    '<div class="card-header"><div class="card-title">🖥️ Como Baixar e Instalar o Revit (Licença Educacional Gratuita)</div></div>' +
    '<div class="card-content">' +
    '<p class="text-sm" style="color:var(--gray-700);margin-bottom:16px;">A Autodesk oferece licença educacional <strong>gratuita por 1 ano</strong> (renovável) para estudantes e educadores.</p>' +
    '<div class="box box-gray rounded-lg mb-4"><h4 class="font-semibold text-sm" style="color:var(--gray-800);margin-bottom:8px;">⚙️ Requisitos Mínimos do Sistema:</h4>' +
    '<div class="grid-2 text-xs" style="color:var(--gray-600);">' +
    '<div><p><strong>SO:</strong> Windows 10/11 (64-bit)</p><p><strong>Processador:</strong> Intel i5 ou AMD equivalente</p><p><strong>RAM:</strong> 8 GB (16 GB recomendado)</p></div>' +
    '<div><p><strong>Placa de Vídeo:</strong> 2 GB VRAM (DirectX 11)</p><p><strong>Disco:</strong> 30 GB livres</p><p><strong>Resolução:</strong> 1920x1080</p></div></div></div>' +
    '<h4 class="font-semibold text-sm" style="color:var(--gray-800);margin-bottom:12px;">📝 Passo a Passo para Download:</h4>' +
    '<div class="space-y-3 mb-4">' +
    buildInstallStep(1, "Acesse o site da Autodesk Education", "Abra: https://www.autodesk.com/education/edu-software/overview", "https://www.autodesk.com/education/edu-software/overview") +
    buildInstallStep(2, "Crie uma conta Autodesk", "Se não tem conta, clique em 'Create Account'. Preencha nome, e-mail, senha.", null) +
    buildInstallStep(3, "Confirme seu status de estudante", "Selecione: Student, Brazil, sua instituição de ensino.", null) +
    buildInstallStep(4, "Selecione o Revit", "Na lista de softwares educacionais, procure por 'Revit'.", null) +
    buildInstallStep(5, "Escolha a versão", "Selecione a versão mais recente. Windows 64-bit.", null) +
    buildInstallStep(6, "Clique em Install ou Download", "Install Now (recomendado) ou Download (~10 GB).", null) +
    buildInstallStep(7, "Instale o Revit", "Execute o instalador. Aceite os termos. Aguarde 30-60 minutos.", null) +
    buildInstallStep(8, "Ative a licença educacional", "Faça login com sua conta Autodesk. A licença será ativada automaticamente.", null) +
    '</div>' +
    '<div class="box box-amber rounded-lg mb-4"><h4 class="font-semibold text-sm" style="color:var(--amber-800);margin-bottom:8px;">💡 Dicas Importantes:</h4>' +
    '<ul class="list-none text-xs" style="color:var(--amber-700);">' +
    '<li style="margin-bottom:4px;">• A licença educacional é <strong>gratuita</strong> e legal.</li>' +
    '<li style="margin-bottom:4px;">• O Revit funciona <strong>apenas no Windows</strong>.</li>' +
    '<li style="margin-bottom:4px;">• Se seu computador não atende aos requisitos, use os computadores do laboratório.</li>' +
    '<li style="margin-bottom:4px;">• Mantenha o Revit atualizado.</li>' +
    '<li>• Suporte oficial: <a href="https://knowledge.autodesk.com" target="_blank" rel="noopener noreferrer">knowledge.autodesk.com</a></li></ul></div>' +
    '<div class="box box-blue rounded-lg"><h4 class="font-semibold text-sm" style="color:var(--blue-800);margin-bottom:8px;">☁️ Alternativa: Autodesk Construction Cloud</h4>' +
    '<p class="text-xs" style="color:var(--blue-700);">Se não conseguir instalar, acesse <a href="https://acc.autodesk.com" target="_blank" rel="noopener noreferrer">acc.autodesk.com</a> para visualizar modelos BIM no navegador. Porém, para o projeto completo, o Revit desktop é necessário.</p></div>' +
    '</div></div>';
}

function buildModuleCard(titulo, conteudo, aulas, icon) {
  return '<div class="box box-cyan rounded-lg"><div class="flex items-center gap-2" style="margin-bottom:4px;">' +
    '<span style="color:var(--cyan-600);">' + icon + '</span>' +
    '<p class="font-semibold text-sm" style="color:var(--cyan-800);">' + titulo + '</p></div>' +
    '<p class="text-xs" style="color:var(--cyan-700);">' + conteudo + '</p>' +
    '<span class="badge" style="margin-top:8px;background:#A5F3FC;color:var(--cyan-800);font-size:10px;">' + aulas + '</span></div>';
}

function buildFamilyCard(titulo, itens) {
  return '<div class="box box-green-border rounded-lg"><p class="font-semibold text-sm" style="color:var(--green-800);margin-bottom:8px;">' + titulo + '</p>' +
    '<ul class="list-none">' + itens.map(function(item) { return '<li class="text-xs" style="color:var(--green-700);margin-bottom:4px;">• ' + item + '</li>'; }).join("") + '</ul></div>';
}

function buildInstallStep(num, titulo, detalhe, link) {
  return '<div class="flex items-start gap-3" style="padding:12px;background:white;border-radius:8px;border:1px solid var(--gray-100);">' +
    '<span class="step-num-red" style="width:28px;height:28px;background:var(--red);color:white;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0;margin-top:2px;">' + num + '</span>' +
    '<div style="flex:1;"><p class="font-semibold text-sm" style="color:var(--gray-800);">' + titulo + '</p>' +
    '<p class="text-xs" style="color:var(--gray-600);margin-top:4px;">' + detalhe + '</p>' +
    (link ? '<a href="' + link + '" target="_blank" rel="noopener noreferrer" style="font-size:12px;color:var(--blue-600);margin-top:4px;display:inline-flex;align-items:center;gap:4px;">🔗 Acessar site</a>' : '') +
    '</div></div>';
}