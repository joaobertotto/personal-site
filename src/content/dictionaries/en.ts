import type { Dictionary } from "@/content/types"

const en: Dictionary = {
  meta: {
    home: {
      title: "João Bertotto",
      description:
        "Front-end engineer building production web applications with React, TypeScript, and Next.js.",
    },
    portfolio: {
      title: "Portfolio · João Bertotto",
      description:
        "Selected work — storefronts, product tools, and experiments built with React, TypeScript, and Next.js.",
    },
    saberBuilder: {
      title: "Saber Builder · João Bertotto",
      description:
        "A 3D lightsaber configurator I built, took inside Legion Sabers as a real product, and rebuilt. The story, the stack, and what it taught me.",
    },
    contact: {
      title: "Contact · João Bertotto",
      description:
        "Get in touch about front-end roles, freelance work, or anything you saw on the site.",
    },
  },
  ui: {
    experience: "Experience",
    contact: "Contact",
    work: "Work",
    maker: "Maker",
    fun: "Fun",
    siteInfo: "Site information",
    projectGallery: "Project gallery",
    language: "Language",
    cv: "Download CV",
    project: "Project",
    visitProject: "Visit project",
    readStory: "Read the story",
    inProgress: {
      label: "In progress",
    },
    wipNotice: {
      title: "Still being built",
      body: "This site is live while I finish the work and maker case studies. Look around, and get in touch if you'd like to talk in the meantime.",
      action: "Got it",
    },
    weather: {
      label: "Weather",
      loading: "Loading weather…",
      error: "Weather unavailable",
      place: "Porto Alegre",
      conditions: {
        clear: "Clear",
        partlyCloudy: "Partly cloudy",
        fog: "Fog",
        drizzle: "Drizzle",
        rain: "Rain",
        snow: "Snow",
        showers: "Showers",
        thunderstorm: "Thunderstorm",
        mixed: "Mixed",
      },
    },
    map: {
      label: "Map",
      place: "Porto Alegre, Brazil",
      alt: "Map of Porto Alegre, Brazil",
    },
    status: {
      label: "Status",
      available: "Available",
      around: "Around",
      offline: "Offline",
    },
    localTime: {
      label: "Local time",
      timezone: "Porto Alegre · UTC−3",
    },
    coffee: {
      label: "Coffee",
      unit: "cups today",
      add: "Add a coffee",
    },
    r2d2: {
      label: "Droid",
      title: "R2-D2",
      hint: "Tap to wake him up",
      loading: "Spinning up the droid…",
      unavailable: "Droid offline",
      action: "Poke R2-D2",
    },
    nav: {
      home: "Home",
      portfolio: "Portfolio",
      contact: "Contact",
      label: "Primary",
    },
  },
  intro: {
    name: "João Bertotto",
    role: "Software Engineer",
    bio: "Five years building production web applications with React, TypeScript, and Next.js. Currently technical lead and sole developer of a U.S.-based D2C e-commerce operation — I own everything from the storefront to the systems that process orders and integrate suppliers. Four years of fully remote, async work with American teams.",
    portfolioBio:
      "I'm João, a software engineer based in Porto Alegre, working in design and code.",
    location: "Porto Alegre, Brazil (UTC−3) · Remote",
    avatarAlt: "Portrait of João Bertotto",
  },
  about: {
    heading: "Between product and systems",
    body: "I build production storefronts and the systems around them — React, TypeScript, and Next.js on the frontend, with Shopify, Node services, and Three.js when the product needs more than a page.",
  },
  contactPage: {
    heading: "Let's talk",
    body: "I'm open to front-end and full-stack roles, and to freelance work on storefronts, product tools, and 3D configurators. Anything you saw on this site is fair game too.",
    availability: {
      label: "Right now",
      replyTime: "I usually reply within a day.",
    },
    links: {
      label: "Elsewhere",
      email: "Email",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    form: {
      heading: "Send a message",
      subject: "Subject",
      subjectPlaceholder: "Front-end role at …",
      message: "Message",
      messagePlaceholder: "A little about the role, the project, or the idea.",
      send: "Open in email app",
      hint: "This opens your email app with the message ready to send — nothing is submitted to this site.",
    },
  },
  saberBuilder: {
    eyebrow: "Case study · 3D",
    title: "Saber Builder",
    tagline: "A 3D lightsaber configurator, from side project to real product, and back again.",
    openLive: "Open live builder",
    seeOriginal: "See the original",
    stackLabel: "Stack",
    liveUrl: "https://saberbuilder.joaobertotto.com",
    legacyUrl: "https://oldbuilder.joaobertotto.com",
    stack: [
      "Three.js",
      "TypeScript",
      "Blender (bone-rigged parts)",
      "State machine",
    ],
    sections: [
      {
        id: "origin",
        heading: "Origin",
        body: "I built the first Saber Builder on my own, a 3D lightsaber configurator, and put it online. It got me freelance work, including from Legion Sabers, who eventually hired me full-time.",
      },
      {
        id: "problem",
        heading: "Problem",
        body: "Inside Legion we decided to make it a real product, so every configuration had to be manufacturable. Customers pick each hilt part, its material, and the electronics inside, from a basic board up to premium.",
      },
      {
        id: "build",
        heading: "Build",
        body: "I redeveloped it from scratch. I designed real parts and worked with our manufacturer on what they could actually build. Every part is modeled in Blender and rigged with one bone, so swapping or moving a part in the app just drives its bone. The Three.js side works like a small game engine, driven by a state machine.",
      },
      {
        id: "aftermath",
        heading: "Aftermath",
        body: "The project was killed. Priced out, custom builds were so expensive that almost nobody would buy one. Add hosting and ongoing development, and it wasn't worth it for the company at that point, and AI tools weren't good enough yet to make building it much cheaper. The Legion version is preserved at oldbuilder.joaobertotto.com.",
      },
      {
        id: "lesson",
        heading: "Lesson",
        body: "A 3D product is only as good as the real object behind it. Cost and manufacturability belong in the data model from day one, not after the viewer looks nice.",
      },
      {
        id: "today",
        heading: "Today",
        body: "saberbuilder.joaobertotto.com is the new live version: rebuilt and live again.",
      },
    ],
    images: [
      {
        src: "/work/saber-builder/engine.png",
        alt: "Saber Builder engine: hilt parts laid out on the workbench, with the Components, Electronics and Blade tabs",
        caption: "Engine",
      },
      {
        src: "/work/saber-builder/new-stages.png",
        alt: "Saber Builder explaining its three stages: components, electronics, and blade",
        caption: "Three stages",
      },
    ],
  },
  experience: [
    {
      position: "Technical Lead & Software Engineer",
      company: "Legion Sabers",
      dates: "Jun 2023 – Present",
      location: "Portland, OR (Fully remote)",
      description:
        "Own the React and TypeScript frontend end to end — architecture, implementation, and production deploys — in a fully async routine across a four-hour time difference. Rebuilt the Shopify storefront, shipped a Three.js product configurator with a TypeScript rules engine, and built logistics automation that syncs the U.S. team, warehouse, and China manufacturing partner.",
    },
    {
      position: "Web Developer & 3D Modeling Specialist",
      company: "Stand It Up",
      dates: "Aug 2022 – May 2023",
      location: "Memphis, TN (Fully remote)",
      description:
        "Built the company website from scratch and designed the product catalog UI across desktop and mobile. Produced 300+ production-ready 3D models and set CAD conventions for consistent output at scale.",
    },
    {
      position: "Developer",
      company: "Connect Smart Data",
      dates: "Aug 2021 – Aug 2022",
      location: "Porto Alegre, Brazil",
      description:
        "Built internal dashboards and client-facing tools with React and Node.js. Implemented analytics instrumentation, backend automation, and shipped updates to the company’s iOS and Android applications.",
    },
  ],
  work: [
    {
      id: "legion-sabers",
      title: "Legion Sabers",
      description:
        "Sole developer of a direct-to-consumer lightsaber store on Shopify, rebuilt and run end to end — theme, product architecture and checkout. The catalog runs past a hundred sabers, from starter hilts to screen-accurate replicas, so browsing follows how fans actually shop: by era (Prequels, Originals, Sequels, Games, Shows), by saber type, and by the electronics inside. Most sabers pair a sound board (Xeno or Proffie) with a blade type (Baselit or Pixel), and the product pages and help guides explain that choice in plain words before it reaches the cart. The store sells worldwide in local currency and is also the online face of Docking Bay 45, the brand's 3,000 sq ft in-universe venue in Portland.",
      href: "https://legionsabers.com",
      images: [
        {
          src: "/work/legion-sabers/storefront.png",
          alt: "Legion Sabers home page with the New arrivals hero and featured collections",
          caption: "Storefront",
          span: "md:col-span-2",
        },
        {
          src: "/work/legion-sabers/product.png",
          alt: "Product page for The Fracture with blade and hilt specs, style options and add to cart",
          caption: "Product page",
        },
        {
          src: "/work/legion-sabers/mobile.png",
          alt: "Mobile home page showing the Docking Bay 45 banner and featured collections",
          caption: "Mobile",
        },
        {
          src: "/work/legion-sabers/collections.png",
          alt: "All Sabers collection with price, saber type and appearance filters",
          caption: "Collections",
          span: "md:col-span-2",
        },
      ],
    },
    {
      id: "wotan-brindes",
      title: "Wotan Brindes",
      description:
        "Corporate gifting and branded merchandise site for a Brazilian client, built end to end at Pegasus Digital Services — the studio I co-founded. Catalog and product pages feed a WhatsApp-first enquiry flow, because that is how the business actually closes deals.",
      href: "https://wotanbrindes.com.br",
      images: [
        {
          src: "/work/wotan-brindes/home.png",
          alt: "Wotan Brindes home page",
          caption: "Home",
          span: "md:col-span-2",
        },
        {
          src: "/work/wotan-brindes/catalog.png",
          alt: "Product catalog browsing",
          caption: "Catalog",
        },
        {
          src: "/work/wotan-brindes/product.png",
          alt: "Product detail page",
          caption: "Product page",
        },
        {
          src: "/work/wotan-brindes/mobile.png",
          alt: "Mobile layout of the Wotan Brindes site",
          caption: "Mobile",
          span: "md:col-span-2",
        },
      ],
    },
    {
      id: "fulfillment",
      title: "Fulfillment automation",
      description:
        "Internal tooling that puts the U.S. team, the warehouse, and a manufacturing partner in China on one source of truth. Replaced a spreadsheet handoff — orders now leave the storefront and reach the right facility without anyone re-keying them.",
      images: [
        {
          src: "/work/fulfillment/orders.png",
          alt: "Order sync dashboard overview",
          caption: "Orders dashboard",
          span: "md:col-span-2",
        },
        {
          src: "/work/fulfillment/warehouse.png",
          alt: "Warehouse status view",
          caption: "Warehouse",
        },
        {
          src: "/work/fulfillment/manufacturing.png",
          alt: "Manufacturing handoff flow",
          caption: "Manufacturing",
        },
      ],
    },
    {
      id: "stand-it-up",
      title: "Stand It Up",
      description:
        "Company site and product catalog built from nothing — marketing pages, catalog UI, and a CAD pipeline that turned raw product data into 300+ production-ready 3D models without hand-modelling each one.",
      images: [
        {
          src: "/work/stand-it-up/home.png",
          alt: "Stand It Up marketing home page",
          caption: "Home",
          span: "md:col-span-2",
        },
        {
          src: "/work/stand-it-up/catalog.png",
          alt: "Product catalog grid",
          caption: "Catalog",
        },
        {
          src: "/work/stand-it-up/mobile.png",
          alt: "Mobile catalog browsing",
          caption: "Mobile catalog",
        },
        {
          src: "/work/stand-it-up/models.png",
          alt: "3D product model examples",
          caption: "3D models",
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
        "A web app that turns a character's artwork into a print-ready, multicolor brick figure. Upload the pictures, pick the plastic, and it picks the filament palette and paints every part — the 3MF files open in Bambu Studio or OrcaSlicer already colored, laid out on your printer's beds. Born from commissions for giant figures: hours of hand-painting in the slicer, now a few clicks. A Photo Studio poses the figure for renders.",
      images: [
        {
          src: "/work/brickfig/design.png",
          alt: "Brickfig Creator design view with a painted figure and part picker",
          caption: "Design",
          span: "md:col-span-2",
        },
        {
          src: "/work/brickfig/photo-studio.png",
          alt: "Photo Studio with pose presets for the figure",
          caption: "Photo Studio",
        },
        {
          src: "/work/brickfig/print.png",
          alt: "3D print step showing print beds and filament colors per part",
          caption: "Ready to print",
        },
      ],
    },
    {
      id: "parametric-engine",
      title: "Parametric Engine",
      description:
        "CAD in the browser for print-ready parts you can resize. Each model is a short JavaScript file — replicad on OpenCascade WASM, drawn with three.js — and its parameters show up as sliders, toggles and font pickers. Set your sizes, measure the result, then download a 3MF laid out on the bed, an STL, or SVG/DXF for the laser cutter. Card frames that print in place, display risers that clip together, a record shelf with your own text: designs that started in Fusion 360, now resized in seconds instead of remodeled.",
      cover: {
        src: "/work/parametric-engine/omni-frame.png",
        alt: "The Omni Frame: a print-in-place frame for cards, slabs and comics, shown in the Parametric Engine viewport",
        caption: "Omni Frame",
      },
      images: [
        {
          src: "/work/parametric-engine/design.png",
          alt: "Parametric Engine showing a Now Playing record shelf with text, font and size settings",
          caption: "Design",
          span: "md:col-span-2",
        },
        {
          src: "/work/parametric-engine/picker.png",
          alt: "Model picker with rendered thumbnails grouped by collection",
          caption: "Model picker",
        },
        {
          src: "/work/parametric-engine/display-riser.png",
          alt: "Display riser with a Voronoi surface pattern and its size settings",
          caption: "Surface patterns",
        },
        {
          src: "/work/parametric-engine/card-frame.png",
          alt: "Print-in-place card frame with fold-out legs",
          caption: "Print in place",
          span: "md:col-span-2",
        },
      ],
    },
    {
      id: "saber-builder",
      title: "Saber Builder",
      description:
        "A 3D lightsaber configurator: first built on my own, redeveloped inside Legion Sabers as a manufacturable product, and now rebuilt and live again. Parts, materials, and electronics, rendered in Three.js.",
      href: "https://saberbuilder.joaobertotto.com",
      pagePath: "/portfolio/saber-builder",
      images: [
        {
          src: "/work/saber-builder/engine.png",
          alt: "Saber Builder engine: hilt parts laid out on the workbench, with the Components, Electronics and Blade tabs",
          caption: "Engine",
          span: "md:col-span-2",
        },
        {
          src: "/work/saber-builder/new-stages.png",
          alt: "Saber Builder explaining its three stages: components, electronics, and blade",
          caption: "Three stages",
        },
      ],
    },
    {
      id: "cad-pipeline",
      title: "CAD conventions",
      description:
        "Modeling standards and naming conventions so a large library of product assets stays consistent — the unglamorous systems work that makes 3D usable at scale.",
      images: [
        {
          alt: "CAD naming and layer conventions diagram",
          caption: "Conventions",
          span: "md:col-span-2",
        },
        {
          alt: "Batch of production-ready 3D assets",
          caption: "Asset batch",
        },
      ],
    },
  ],
  fun: [
    {
      id: "personal-site",
      title: "This site",
      description:
        "A bilingual personal site in Next.js — Accept-Language routing, en / pt-BR dictionaries, and a two-column layout that stays readable on both desktop and phone.",
      images: [
        {
          alt: "Personal site about column",
          caption: "About",
        },
        {
          alt: "Personal site project gallery",
          caption: "Gallery",
        },
        {
          alt: "Language switcher between English and Portuguese",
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

export default en
