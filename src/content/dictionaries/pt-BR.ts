import type { Dictionary } from "@/content/types"

const ptBR: Dictionary = {
  meta: {
    home: {
      title: "João Bertotto",
      description:
        "Engenheiro front-end construindo aplicações web em produção com React, TypeScript e Next.js.",
    },
    portfolio: {
      title: "Portfólio · João Bertotto",
      description:
        "Trabalhos selecionados — storefronts, ferramentas de produto e experimentos com React, TypeScript e Next.js.",
    },
    saberBuilder: {
      title: "Saber Builder · João Bertotto",
      description:
        "Um configurador 3D de sabres de luz que criei, levei para dentro da Legion Sabers como produto de verdade e reconstruí. A história, a stack e o que aprendi.",
    },
    contact: {
      title: "Contato · João Bertotto",
      description:
        "Fale comigo sobre vagas de front-end, trabalhos freelance ou qualquer coisa que você viu no site.",
    },
  },
  ui: {
    experience: "Experiência",
    contact: "Contato",
    work: "Trabalho",
    maker: "Maker",
    fun: "Diversão",
    siteInfo: "Informações do site",
    projectGallery: "Galeria de projetos",
    language: "Idioma",
    cv: "Baixar CV",
    project: "Projeto",
    visitProject: "Visitar projeto",
    readStory: "Ler a história",
    inProgress: {
      label: "Em andamento",
    },
    wipNotice: {
      title: "Ainda em construção",
      body: "O site já está no ar enquanto termino os estudos de caso de trabalho e maker. Fique à vontade para explorar, e fale comigo se quiser conversar enquanto isso.",
      action: "Entendi",
    },
    weather: {
      label: "Clima",
      loading: "Carregando clima…",
      error: "Clima indisponível",
      place: "Porto Alegre",
      conditions: {
        clear: "Limpo",
        partlyCloudy: "Parcialmente nublado",
        fog: "Neblina",
        drizzle: "Garoa",
        rain: "Chuva",
        snow: "Neve",
        showers: "Pancadas",
        thunderstorm: "Tempestade",
        mixed: "Variável",
      },
    },
    map: {
      label: "Mapa",
      place: "Porto Alegre, Brasil",
      alt: "Mapa de Porto Alegre, Brasil",
    },
    status: {
      label: "Status",
      available: "Disponível",
      around: "Por aí",
      offline: "Offline",
    },
    localTime: {
      label: "Hora local",
      timezone: "Porto Alegre · UTC−3",
    },
    coffee: {
      label: "Café",
      unit: "xícaras hoje",
      add: "Adicionar um café",
    },
    r2d2: {
      label: "Dróide",
      title: "R2-D2",
      hint: "Toque para acordar",
      loading: "Ligando o dróide…",
      unavailable: "Dróide offline",
      action: "Cutucar o R2-D2",
    },
    nav: {
      home: "Início",
      portfolio: "Portfólio",
      contact: "Contato",
      label: "Principal",
    },
  },
  intro: {
    name: "João Bertotto",
    role: "Engenheiro de Software",
    bio: "Cinco anos construindo aplicações web de produção com React, TypeScript e Next.js. Atualmente sou líder técnico e único desenvolvedor de uma operação de e-commerce D2C sediada nos EUA: respondo por tudo, da interface da loja aos sistemas que processam pedidos e integram fornecedores. Quatro anos de trabalho 100% remoto e assíncrono com times americanos.",
    portfolioBio:
      "Eu sou o João, engenheiro de software em Porto Alegre, trabalhando com design e código.",
    location: "Porto Alegre, Brasil (UTC−3) · Remoto",
    avatarAlt: "Retrato de João Bertotto",
  },
  about: {
    heading: "Entre produto e sistemas",
    body: "Eu construo storefronts em produção e os sistemas ao redor deles — React, TypeScript e Next.js no frontend, com Shopify, serviços Node e Three.js quando o produto precisa de mais do que uma página.",
  },
  contactPage: {
    heading: "Vamos conversar",
    body: "Estou aberto a vagas de front-end e full-stack, e a trabalhos freelance em storefronts, ferramentas de produto e configuradores 3D. Qualquer coisa que você viu neste site também vale.",
    availability: {
      label: "Agora",
      replyTime: "Costumo responder em até um dia.",
    },
    links: {
      label: "Em outros lugares",
      email: "E-mail",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    form: {
      heading: "Enviar uma mensagem",
      subject: "Assunto",
      subjectPlaceholder: "Vaga de front-end na …",
      message: "Mensagem",
      messagePlaceholder: "Um pouco sobre a vaga, o projeto ou a ideia.",
      send: "Abrir no app de e-mail",
      hint: "Isto abre seu app de e-mail com a mensagem pronta para enviar — nada é enviado para este site.",
    },
  },
  saberBuilder: {
    eyebrow: "Estudo de caso · 3D",
    title: "Saber Builder",
    tagline: "Um configurador 3D de sabres de luz, de projeto pessoal a produto real, e de volta.",
    openLive: "Abrir o builder ao vivo",
    seeOriginal: "Ver o original",
    stackLabel: "Stack",
    liveUrl: "https://saberbuilder.joaobertotto.com",
    legacyUrl: "https://oldbuilder.joaobertotto.com",
    stack: [
      "Three.js",
      "TypeScript",
      "Blender (peças com bones)",
      "Máquina de estados",
    ],
    sections: [
      {
        id: "origin",
        heading: "Origem",
        body: "Eu criei o primeiro Saber Builder por conta própria, um configurador 3D de sabres de luz, e coloquei no ar. Ele me rendeu trabalhos como freelancer, inclusive para a Legion Sabers, que acabou me contratando em tempo integral.",
      },
      {
        id: "problem",
        heading: "Problema",
        body: "Dentro da Legion, decidimos transformá-lo em produto de verdade, então toda configuração precisava ser fabricável. O cliente escolhe cada peça do cabo, o material e a eletrônica interna, de uma placa básica até a premium.",
      },
      {
        id: "build",
        heading: "Construção",
        body: "Redesenvolvi tudo do zero. Projetei peças reais e conversei com nosso fabricante sobre o que ele realmente conseguia produzir. Cada peça é modelada no Blender e rigada com um único bone, então trocar ou mover uma peça no app é só acionar o bone dela. O lado Three.js funciona como um pequeno motor de jogo, guiado por uma máquina de estados.",
      },
      {
        id: "aftermath",
        heading: "Desfecho",
        body: "O projeto foi encerrado. Com o preço final, os sabres customizados ficavam tão caros que quase ninguém comprava. Somando hospedagem e desenvolvimento contínuo, não valia a pena para a empresa naquele momento, e as ferramentas de IA ainda não eram boas o bastante para baratear muito a construção. A versão da Legion está preservada em oldbuilder.joaobertotto.com.",
      },
      {
        id: "lesson",
        heading: "Lição",
        body: "Um produto 3D só é tão bom quanto o objeto real por trás dele. Custo e fabricabilidade devem estar no modelo de dados desde o primeiro dia, e não depois que o visualizador já está bonito.",
      },
      {
        id: "today",
        heading: "Hoje",
        body: "saberbuilder.joaobertotto.com é a nova versão no ar: reconstruído e no ar de novo.",
      },
    ],
    images: [
      {
        src: "/work/saber-builder/engine.png",
        alt: "Engine do Saber Builder: peças do punho na bancada, com as abas Componentes, Eletrônica e Lâmina",
        caption: "Engine",
      },
      {
        src: "/work/saber-builder/new-stages.png",
        alt: "Saber Builder explicando as três etapas: componentes, eletrônica e lâmina",
        caption: "Três etapas",
      },
    ],
  },
  experience: [
    {
      position: "Líder Técnico e Engenheiro de Software",
      company: "Legion Sabers",
      dates: "jun 2023 – Atual",
      location: "Portland, OR (Totalmente remoto)",
      description:
        "Respondo por toda a stack de frontend em React e TypeScript — arquitetura, implementação e deploy em produção — em rotina totalmente assíncrona, com 4 horas de diferença de fuso. Reconstruí o storefront Shopify, lancei um configurador de produto em Three.js com motor de regras em TypeScript e construí a automação de logística que sincroniza o time nos EUA, o armazém e o parceiro de manufatura na China.",
    },
    {
      position: "Desenvolvedor Web e Especialista em Modelagem 3D",
      company: "Stand It Up",
      dates: "ago 2022 – mai 2023",
      location: "Memphis, TN (Totalmente remoto)",
      description:
        "Construí o site da empresa do zero e desenhei a UI do catálogo de produtos para desktop e mobile. Produzi mais de 300 modelos 3D prontos para produção e defini convenções de CAD para manter a saída consistente em escala.",
    },
    {
      position: "Desenvolvedor",
      company: "Connect Smart Data",
      dates: "ago 2021 – ago 2022",
      location: "Porto Alegre, Brasil",
      description:
        "Construí dashboards internos e ferramentas para clientes com React e Node.js. Implementei instrumentação de analytics, automação de backend e enviei atualizações para os aplicativos iOS e Android da empresa.",
    },
  ],
  work: [
    {
      id: "legion-sabers",
      title: "Legion Sabers",
      description:
        "Único desenvolvedor de uma loja DTC de sabres de luz no Shopify, reconstruída e mantida de ponta a ponta — tema, arquitetura de produto e checkout. O catálogo passa de cem sabres, de modelos de entrada a réplicas fiéis às telas, então a navegação segue o jeito que os fãs compram: por era (Prequels, Originals, Sequels, Games, Shows), por tipo de sabre e pela eletrônica de dentro. A maioria dos sabres combina uma placa de som (Xeno ou Proffie) com um tipo de lâmina (Baselit ou Pixel), e as páginas de produto e os guias de ajuda explicam essa escolha em palavras simples antes de chegar ao carrinho. A loja vende para o mundo todo na moeda local e também é a vitrine online da Docking Bay 45, o espaço temático de 280 m² da marca em Portland.",
      href: "https://legionsabers.com",
      images: [
        {
          src: "/work/legion-sabers/storefront.png",
          alt: "Página inicial da Legion Sabers com o banner de lançamentos e as coleções em destaque",
          caption: "Storefront",
          span: "md:col-span-2",
        },
        {
          src: "/work/legion-sabers/product.png",
          alt: "Página do produto The Fracture com especificações de lâmina e cabo, opções de estilo e botão de compra",
          caption: "Página do produto",
        },
        {
          src: "/work/legion-sabers/mobile.png",
          alt: "Página inicial no mobile com o banner da Docking Bay 45 e as coleções em destaque",
          caption: "Mobile",
        },
        {
          src: "/work/legion-sabers/collections.png",
          alt: "Coleção All Sabers com filtros de preço, tipo de sabre e aparição",
          caption: "Coleções",
          span: "md:col-span-2",
        },
      ],
    },
    {
      id: "wotan-brindes",
      title: "Wotan Brindes",
      description:
        "Site de brindes personalizados e presentes corporativos, construído de ponta a ponta na Pegasus Digital Services — o estúdio que cofundei. Catálogo e páginas de produto alimentam um fluxo de contato via WhatsApp, que é como o negócio realmente fecha vendas.",
      href: "https://wotanbrindes.com.br",
      images: [
        {
          src: "/work/wotan-brindes/home.png",
          alt: "Página inicial do site Wotan Brindes",
          caption: "Home",
          span: "md:col-span-2",
        },
        {
          src: "/work/wotan-brindes/catalog.png",
          alt: "Navegação pelo catálogo de produtos",
          caption: "Catálogo",
        },
        {
          src: "/work/wotan-brindes/product.png",
          alt: "Página de detalhe do produto",
          caption: "Página do produto",
        },
        {
          src: "/work/wotan-brindes/mobile.png",
          alt: "Layout mobile do site Wotan Brindes",
          caption: "Mobile",
          span: "md:col-span-2",
        },
      ],
    },
    {
      id: "fulfillment",
      title: "Automação de fulfillment",
      description:
        "Ferramentas internas que colocam o time nos EUA, o armazém e o parceiro de manufatura na China na mesma fonte de verdade. Substituíram um handoff por planilha — os pedidos saem do storefront e chegam à unidade certa sem ninguém redigitar nada.",
      images: [
        {
          src: "/work/fulfillment/orders.png",
          alt: "Visão geral do dashboard de sincronização de pedidos",
          caption: "Dashboard de pedidos",
          span: "md:col-span-2",
        },
        {
          src: "/work/fulfillment/warehouse.png",
          alt: "Visão de status do armazém",
          caption: "Armazém",
        },
        {
          src: "/work/fulfillment/manufacturing.png",
          alt: "Fluxo de handoff para manufatura",
          caption: "Manufatura",
        },
      ],
    },
    {
      id: "stand-it-up",
      title: "Stand It Up",
      description:
        "Site da empresa e catálogo de produtos construídos do zero — páginas de marketing, UI do catálogo e um pipeline de CAD que transformou dados brutos de produto em mais de 300 modelos 3D prontos para produção, sem modelar um a um.",
      images: [
        {
          src: "/work/stand-it-up/home.png",
          alt: "Página inicial de marketing da Stand It Up",
          caption: "Home",
          span: "md:col-span-2",
        },
        {
          src: "/work/stand-it-up/catalog.png",
          alt: "Grade do catálogo de produtos",
          caption: "Catálogo",
        },
        {
          src: "/work/stand-it-up/mobile.png",
          alt: "Navegação mobile do catálogo",
          caption: "Catálogo mobile",
        },
        {
          src: "/work/stand-it-up/models.png",
          alt: "Exemplos de modelos 3D de produto",
          caption: "Modelos 3D",
          span: "md:col-span-2",
        },
      ],
    },
  ],
  maker: [
    {
      id: "brickfig",
      title: "Brickfig Creator",
      description:
        "Um app web que transforma as artes de um personagem em uma figura de blocos multicolor, pronta para imprimir. Envie as imagens, escolha o plástico, e ele define a paleta de filamentos e pinta cada peça — os arquivos 3MF abrem no Bambu Studio ou OrcaSlicer já coloridos, distribuídos nas mesas da sua impressora. Nasceu de encomendas de figuras gigantes: horas pintando à mão no slicer viraram alguns cliques. Um Photo Studio posa a figura para renders.",
      images: [
        {
          src: "/work/brickfig/design.png",
          alt: "Tela de design do Brickfig Creator com uma figura pintada e o seletor de peças",
          caption: "Design",
          span: "md:col-span-2",
        },
        {
          src: "/work/brickfig/photo-studio.png",
          alt: "Photo Studio com poses prontas para a figura",
          caption: "Photo Studio",
        },
        {
          src: "/work/brickfig/print.png",
          alt: "Etapa de impressão 3D com as mesas e as cores de filamento por peça",
          caption: "Pronto para imprimir",
        },
      ],
    },
    {
      id: "parametric-engine",
      title: "Parametric Engine",
      description:
        "CAD no navegador para peças prontas para imprimir, no tamanho que você precisar. Cada modelo é um arquivo JavaScript curto — replicad sobre OpenCascade WASM, renderizado com three.js — e seus parâmetros viram sliders, botões e seletores de fonte. Ajuste as medidas, meça o resultado e baixe um 3MF já distribuído na mesa, um STL, ou SVG/DXF para a cortadora a laser. Molduras de card que imprimem montadas, expositores que se encaixam lado a lado, uma prateleira de discos com o seu texto: projetos que nasceram no Fusion 360 e agora mudam de tamanho em segundos, sem remodelar.",
      cover: {
        src: "/work/parametric-engine/omni-frame.png",
        alt: "The Omni Frame: moldura impressa em uma peça para cards, slabs e quadrinhos, no viewport do Parametric Engine",
        caption: "Omni Frame",
      },
      images: [
        {
          src: "/work/parametric-engine/design.png",
          alt: "Parametric Engine mostrando uma prateleira de discos Now Playing com ajustes de texto, fonte e tamanho",
          caption: "Design",
          span: "md:col-span-2",
        },
        {
          src: "/work/parametric-engine/picker.png",
          alt: "Seletor de modelos com miniaturas renderizadas agrupadas por coleção",
          caption: "Seletor de modelos",
        },
        {
          src: "/work/parametric-engine/display-riser.png",
          alt: "Expositor com padrão de superfície Voronoi e seus ajustes de tamanho",
          caption: "Padrões de superfície",
        },
        {
          src: "/work/parametric-engine/card-frame.png",
          alt: "Moldura de card impressa montada, com pernas dobráveis",
          caption: "Impressa montada",
          span: "md:col-span-2",
        },
      ],
    },
    {
      id: "saber-builder",
      title: "Saber Builder",
      description:
        "Um configurador 3D de sabres de luz: criado por conta própria, redesenvolvido dentro da Legion Sabers como produto fabricável e agora reconstruído e no ar de novo. Peças, materiais e eletrônica, renderizados em Three.js.",
      href: "https://saberbuilder.joaobertotto.com",
      pagePath: "/portfolio/saber-builder",
      images: [
        {
          src: "/work/saber-builder/engine.png",
          alt: "Engine do Saber Builder: peças do punho na bancada, com as abas Componentes, Eletrônica e Lâmina",
          caption: "Engine",
          span: "md:col-span-2",
        },
        {
          src: "/work/saber-builder/new-stages.png",
          alt: "Saber Builder explicando as três etapas: componentes, eletrônica e lâmina",
          caption: "Três etapas",
        },
      ],
    },
    {
      id: "cad-pipeline",
      title: "Convenções de CAD",
      description:
        "Padrões de modelagem e nomenclatura para manter consistente uma biblioteca grande de assets de produto — o trabalho de sistemas pouco glamouroso que torna o 3D usável em escala.",
      images: [
        {
          alt: "Diagrama de convenções de nomes e camadas em CAD",
          caption: "Convenções",
          span: "md:col-span-2",
        },
        {
          alt: "Lote de assets 3D prontos para produção",
          caption: "Lote de assets",
        },
      ],
    },
  ],
  fun: [
    {
      id: "personal-site",
      title: "Este site",
      description:
        "Um site pessoal bilíngue em Next.js — roteamento por Accept-Language, dicionários en / pt-BR e um layout de duas colunas legível no desktop e no celular.",
      images: [
        {
          alt: "Coluna sobre do site pessoal",
          caption: "Sobre",
        },
        {
          alt: "Galeria de projetos do site pessoal",
          caption: "Galeria",
        },
        {
          alt: "Seletor de idioma entre inglês e português",
          caption: "i18n",
          span: "md:col-span-2",
        },
      ],
    },
  ],
  mosaic: {
    // Layout is the intended mosaic — restore each placeholder with
    // `kind: "project"` and the `projectId` noted below. Screenshots are not
    // ready yet; placeholders keep the grid from collapsing on launch.
    //
    // Legion Sabers and Saber Builder (both 2x2) anchor the band; Wotan and
    // Fulfillment follow as full-width strips. Fills a 4x3 grid exactly on
    // md+, 2x4 on mobile. Stand It Up stays off the home page on purpose.
    work: [
      {
        id: "tile-legion-sabers",
        kind: "project",
        projectId: "legion-sabers",
        span: "col-span-2 row-span-2",
      },
      {
        id: "tile-saber-builder",
        kind: "project",
        projectId: "saber-builder",
        span: "col-span-2 row-span-2",
      },
      {
        id: "tile-wotan-brindes", // projectId: "wotan-brindes"
        kind: "inProgress",
        span: "col-span-2",
      },
      {
        id: "tile-fulfillment", // projectId: "fulfillment"
        kind: "inProgress",
        span: "col-span-2",
      },
    ],
    // Brickfig (2x2) + two portraits: the droid stays live; CAD is a
    // placeholder until its shots land. Fills a 4x2 grid exactly on md+,
    // and stacks into a 2x4 grid on mobile.
    maker: [
      {
        id: "tile-brickfig",
        kind: "project",
        projectId: "brickfig",
        span: "col-span-2 row-span-2",
      },
      {
        id: "tile-r2d2",
        kind: "r2d2",
        span: "col-span-1 row-span-2",
      },
      {
        id: "tile-parametric-engine",
        kind: "project",
        projectId: "parametric-engine",
        span: "col-span-1",
      },
      {
        id: "tile-cad-pipeline", // projectId: "cad-pipeline"
        kind: "inProgress",
        span: "col-span-1",
      },
    ],
    // Anchor + cluster: map is a 2x2 anchor, the four widgets form a 2x2
    // cluster beside it, and the project closes the band full width.
    // Fills a 4x3 grid exactly on md+, and a 2x5 grid exactly on mobile.
    fun: [
      {
        id: "tile-map",
        kind: "map",
        span: "col-span-2 row-span-2",
      },
      {
        id: "tile-status",
        kind: "status",
        span: "col-span-1",
      },
      {
        id: "tile-local-time",
        kind: "localTime",
        span: "col-span-1",
      },
      {
        id: "tile-coffee",
        kind: "coffee",
        span: "col-span-1",
      },
      {
        id: "tile-weather",
        kind: "weather",
        span: "col-span-1",
      },
    ],
  },
}

export default ptBR
