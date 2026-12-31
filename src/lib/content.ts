export type Lang = "en" | "es";

export type NeedId =
  | "refresh"
  | "booking"
  | "ecommerce"
  | "app"
  | "marketing";

export type WorkFilter = "all" | "local" | "ecommerce" | "apps";

export type ProjectId = "milaren" | "arcadia" | "honey" | "hive" | "bills";

export const needs: { id: NeedId; en: string; es: string }[] = [
  { id: "refresh", en: "Website Refresh", es: "Renovación de sitio" },
  { id: "booking", en: "Website + Booking", es: "Sitio + citas" },
  { id: "ecommerce", en: "E-Commerce", es: "Tienda en línea" },
  { id: "app", en: "Custom Web App", es: "App web a medida" },
  { id: "marketing", en: "Marketing & Ads", es: "Marketing y anuncios" },
];

export const copy = {
  en: {
    skip: "Skip to content",
    brand: "Rogelio J. Rivera",
    domain: "rogeliojrivera.com",
    nav: {
      work: "Work",
      services: "Services",
      process: "Process",
      contact: "Contact",
      start: "Start a Project",
      menu: "Menu",
      close: "Close",
      language: "Language",
    },
    hero: {
      headline: "Websites, booking systems, and custom web apps — built fast for Central Coast businesses.",
      sub: "End-to-end execution — design, bilingual EN/ES builds, domain and DNS setup, and online booking without the tech headaches.",
      seeWork: "See Live Work",
      start: "Start a Project",
      trust: ["Central Coast, CA", "Bilingual EN / ES", "Launched in Days", "Full Setup Handled"],
    },
    work: {
      title: "Live sites and working products.",
      filters: {
        all: "All",
        local: "Local Business",
        ecommerce: "E-Commerce",
        apps: "Web Apps",
      },
      problem: "Problem",
      built: "What was built",
      visit: "Visit Live Site",
      demo: "View Live Demo",
      tryDemo: "Try live demo",
      study: "View Case Study",
      empty: "No projects in this filter yet.",
    },
    projects: {
      milaren: {
        title: "Milaren",
        tag: "E-Commerce · Luxury DTC",
        problem:
          "A luxury smart-ring jewelry brand needed a pre-launch presence that felt like fine jewelry, not a gadget store, and a way to collect founding-list demand before the first drop.",
        built:
          "A gold editorial storefront for 18K PVD waterproof covers made for the Oura Ring, with interactive style voting, waitlist signup, and an admin dashboard.",
      },
      arcadia: {
        title: "Arcadia Hair Salon",
        tag: "Local Business · Bilingual EN/ES",
        problem:
          "A 4.6-star Watsonville hair salon lost its old website. Clients needed hours, services, directions, and a way to request an appointment from their phone.",
        built:
          "A mobile-first bilingual salon site with a full categorized service menu, a live Pacific Time Open/Closed badge, tap-to-call, Google Maps directions, and 24/7 appointment requests.",
      },
      honey: {
        title: "E & I Local Honey & Children's Book",
        tag: "Local Business · Bilingual EN/ES",
        problem:
          "A Salinas honey producer and children's book author needed one place to sell jars, share the book, and take pickup and school-visit requests in English and Spanish.",
        built:
          "A bilingual storefront for $18 16 oz jars and the book My Abuelita and Me Working with the Bees, with pickup requests, school and library reading inquiries, plus a print-ready jar label and business card.",
      },
      hive: {
        title: "Hive Journal — Apiary Web App",
        tag: "Web Apps · Mobile PWA",
        problem:
          "Managing several bee yards on paper made inspections, hive changes, and harvest notes easy to lose between visits.",
        built:
          "A custom mobile-first web app for multi-location bee yards, with draggable visual yard maps, illustrated hive stacks, photo inspections, task reminders, and harvest logs.",
      },
      bills: {
        title: "Bill Calendar",
        tag: "Live Web App · Interactive Demo",
        problem:
          "Monthly subscriptions, bills, and free trials are easy to lose track of, and a plain list does not show which days cost the most or when a trial is about to renew.",
        built:
          "A live, mobile-first web app for tracking monthly subscriptions and bills, with a spiral desk calendar, page-curl month flips, a red spend-intensity heatmap, and free-trial cancel reminders with one-tap .ics alerts for Apple and Google Calendar. Free, local-first, and no login required.",
      },
    },
    cases: {
      honey: {
        kicker: "Case study",
        title: "E & I Local Honey",
        place: "Salinas, CA · Bilingual EN/ES",
        sections: [
          {
            heading: "The situation",
            body: "E & I sells local honey in 16 oz jars for $18 and shares a children's book, My Abuelita and Me Working with the Bees. Customers, schools, and libraries needed a clear bilingual page they could open on a phone — with a simple way to ask for pickup or a reading visit.",
          },
          {
            heading: "What was built",
            body: "A warm, mobile-first storefront in English and Spanish. Visitors can see the jar, the price, and the book, then send a pickup request or a school and library inquiry. The same identity carried into a print-ready jar label and business card, so the table, the jar, and the website match.",
          },
          {
            heading: "How it helps",
            body: "Orders and reading requests arrive as clear notes instead of scattered texts. The bilingual layout lets a Salinas family shop or ask a question in the language they prefer, without a second website to maintain.",
          },
        ],
        close: "Close",
      },
      hive: {
        kicker: "Case study",
        title: "Hive Journal",
        place: "Apiary web app · Mobile PWA",
        sections: [
          {
            heading: "The situation",
            body: "A beekeeper working more than one yard needed a record that travels: which boxes are on which stand, what was seen at the last inspection, what still needs doing, and what was harvested.",
          },
          {
            heading: "What was built",
            body: "A custom mobile web app. Each yard opens as a visual map the keeper can rearrange by dragging stands. Hive stacks are drawn as deeps, supers, queen excluders, and feeders. Inspections can include photos, tasks send reminders, and harvests are logged by yard.",
          },
          {
            heading: "How it helps",
            body: "The next visit starts from the last real state of the yard, not from memory. Because it is a web app, it opens on a phone in the field with no app-store install, and the same screens work on a laptop at home.",
          },
        ],
        close: "Close",
      },
    },
    services: {
      title: "Three clear ways to work together.",
      lede: "No agency packages and no locked-in price list. Every project starts with a free demo, then a custom quote.",
      items: [
        {
          name: "Local Website Refresh",
          body: "A mobile-first redesign with a bilingual EN/ES option, domain and DNS fix, tap-to-call, hours, and Google Maps.",
        },
        {
          name: "Website + Booking or Store",
          body: "Everything in Local Website Refresh, plus online appointment booking with Square, Booksy, or a custom request flow — or an e-commerce or waitlist launch. Links are tested on a phone.",
        },
        {
          name: "Custom Web Apps & Monthly Growth",
          body: "Tailored mobile web apps, ongoing site updates, social content, and local Meta ad campaigns.",
        },
      ],
    },
    process: {
      title: "From a short chat to a live site.",
      steps: [
        {
          num: "01",
          title: "Quick 10-Min Chat",
          body: "Share your business, goals, and what's currently broken or missing.",
        },
        {
          num: "02",
          title: "Live Demo in Days",
          body: "See a real working preview on your phone before committing to anything complicated.",
        },
        {
          num: "03",
          title: "Launch & Tech Handled",
          body: "Domain, DNS, mobile polish, and booking links connected cleanly.",
        },
      ],
    },
    contact: {
      title: "Tell me what you need.",
      lede: "A short note is enough. I reply with next steps, or we start with a free demo on your phone.",
      name: "Name",
      business: "Business / Brand",
      need: "What do you need?",
      needPlaceholder: "Choose one",
      contact: "Phone or Email",
      note: "Short Note",
      notePlaceholder: "What is broken, missing, or ready to launch?",
      submit: "Send Inquiry",
      sending: "Sending…",
      successTitle: "Inquiry received.",
      successBody: "Thank you. I will follow up at the phone or email you shared.",
      another: "Send another inquiry",
      error: "Please check the form and try again.",
      errorNeed: "Please choose what you need.",
      errorContact: "Please enter a valid email address or phone number.",
      errorSend: "Sorry, your inquiry couldn't be sent. Please try again, or email me directly at",
      direct: "Or reach me directly",
      email: "Email",
      tiktok: "TikTok",
    },
    footer: {
      line: "Rogelio J. Rivera · Central Coast, CA · rogeliojrivera.com",
      owner: "Owner Preview: Inquiries",
      legal: "Legal",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
    },
    owner: {
      title: "Inquiries on this device",
      lede: "Leads submitted from this phone or browser appear here, so you can show a live inquiry in the room. Other visitors cannot see this list.",
      empty: "No inquiries on this device yet. Submit the form, then open this preview.",
      close: "Close",
      sampleNote: "Saved for this device",
    },
  },
  es: {
    skip: "Saltar al contenido",
    brand: "Rogelio J. Rivera",
    domain: "rogeliojrivera.com",
    nav: {
      work: "Trabajo",
      services: "Servicios",
      process: "Proceso",
      contact: "Contacto",
      start: "Empezar un proyecto",
      menu: "Menú",
      close: "Cerrar",
      language: "Idioma",
    },
    hero: {
      headline: "Sitios web, sistemas de citas y apps a medida — hechos rápido para negocios de la Costa Central.",
      sub: "Ejecución de principio a fin — diseño, sitios bilingües EN/ES, dominio y DNS, y citas en línea sin dolores de cabeza técnicos.",
      seeWork: "Ver trabajo en vivo",
      start: "Empezar un proyecto",
      trust: ["Costa Central, CA", "Bilingüe EN / ES", "Lanzado en días", "Configuración completa"],
    },
    work: {
      title: "Sitios en vivo y productos que funcionan.",
      filters: {
        all: "Todos",
        local: "Negocio local",
        ecommerce: "Comercio electrónico",
        apps: "Apps web",
      },
      problem: "Problema",
      built: "Qué se construyó",
      visit: "Visitar sitio en vivo",
      demo: "Ver demo en vivo",
      tryDemo: "Probar demo en vivo",
      study: "Ver caso de estudio",
      empty: "Todavía no hay proyectos en este filtro.",
    },
    projects: {
      milaren: {
        title: "Milaren",
        tag: "Comercio electrónico · Lujo DTC",
        problem:
          "Una marca de joyería para anillos inteligentes necesitaba una presencia de prelanzamiento que se sintiera como joyería fina, no como una tienda de gadgets, y una forma de reunir demanda antes del primer lanzamiento.",
        built:
          "Una tienda editorial en dorado para cubiertas impermeables de PVD 18K hechas para el Oura Ring, con votación interactiva de estilos, lista de espera y un panel de administración.",
      },
      arcadia: {
        title: "Arcadia Hair Salon",
        tag: "Negocio local · Bilingüe EN/ES",
        problem:
          "Un salón de cabello en Watsonville con 4.6 estrellas perdió su sitio anterior. Los clientes necesitaban horario, servicios, cómo llegar y una forma de pedir cita desde el teléfono.",
        built:
          "Un sitio bilingüe pensado para el móvil, con menú de servicios por categoría, indicador de Abierto/Cerrado en hora del Pacífico, llamada con un toque, indicaciones en Google Maps y solicitudes de cita las 24 horas.",
      },
      honey: {
        title: "E & I Miel local y libro infantil",
        tag: "Negocio local · Bilingüe EN/ES",
        problem:
          "Una productora de miel en Salinas y autora de un libro infantil necesitaba un solo lugar para vender frascos, mostrar el libro y recibir pedidos de recolección y visitas escolares en inglés y español.",
        built:
          "Una tienda bilingüe para frascos de 16 oz a $18 y el libro My Abuelita and Me Working with the Bees, con solicitudes de recolección, consultas de escuelas y bibliotecas, además de una etiqueta de frasco y una tarjeta de presentación listas para imprimir.",
      },
      hive: {
        title: "Hive Journal — App de apiario",
        tag: "Apps web · PWA móvil",
        problem:
          "Llevar varios apiarios en papel hacía fácil perder inspecciones, cambios de colmena y notas de cosecha entre visitas.",
        built:
          "Una app web a medida, pensada para el móvil, para apiarios en varias ubicaciones, con mapas visuales que se pueden arrastrar, pilas de colmena ilustradas, inspecciones con foto, recordatorios de tareas y registros de cosecha.",
      },
      bills: {
        title: "Bill Calendar",
        tag: "App web en vivo · Demo interactiva",
        problem:
          "Las suscripciones, las cuentas y las pruebas gratis se pierden de vista con facilidad, y una lista simple no muestra qué días cuestan más ni cuándo una prueba está por renovarse.",
        built:
          "Una app web en vivo, pensada para el móvil, para seguir suscripciones y cuentas del mes, con un calendario de escritorio en espiral, cambio de mes con vuelta de página, un mapa de calor rojo según el gasto y recordatorios para cancelar pruebas gratis con alertas .ics de un toque para Apple y Google Calendar. Gratis, local y sin iniciar sesión.",
      },
    },
    cases: {
      honey: {
        kicker: "Caso de estudio",
        title: "E & I Miel local",
        place: "Salinas, CA · Bilingüe EN/ES",
        sections: [
          {
            heading: "La situación",
            body: "E & I vende miel local en frascos de 16 oz a $18 y comparte un libro infantil, My Abuelita and Me Working with the Bees. Clientes, escuelas y bibliotecas necesitaban una página bilingüe clara para abrir en el teléfono, con una forma sencilla de pedir recolección o una visita de lectura.",
          },
          {
            heading: "Qué se construyó",
            body: "Una tienda cálida, pensada para el móvil, en inglés y español. Se puede ver el frasco, el precio y el libro, y luego enviar una solicitud de recolección o una consulta de escuela o biblioteca. La misma identidad pasó a una etiqueta de frasco y una tarjeta de presentación listas para imprimir, para que la mesa, el frasco y el sitio coincidan.",
          },
          {
            heading: "Cómo ayuda",
            body: "Los pedidos y las solicitudes de lectura llegan como notas claras, en lugar de mensajes sueltos. El diseño bilingüe deja que una familia de Salinas compre o pregunte en el idioma que prefiera, sin mantener un segundo sitio.",
          },
        ],
        close: "Cerrar",
      },
      hive: {
        kicker: "Caso de estudio",
        title: "Hive Journal",
        place: "App de apiario · PWA móvil",
        sections: [
          {
            heading: "La situación",
            body: "Un apicultor con más de un apiario necesitaba un registro que viajara con él: qué cajas hay en cada base, qué se vio en la última inspección, qué falta hacer y qué se cosechó.",
          },
          {
            heading: "Qué se construyó",
            body: "Una app web a medida para el móvil. Cada apiario se abre como un mapa visual que se puede reordenar arrastrando las bases. Las pilas de colmena se dibujan como cámaras de cría, alzas, excluidoras y alimentadores. Las inspecciones pueden incluir fotos, las tareas envían recordatorios y las cosechas se registran por apiario.",
          },
          {
            heading: "Cómo ayuda",
            body: "La siguiente visita empieza desde el último estado real del apiario, no desde la memoria. Como es una app web, se abre en el teléfono en el campo sin instalar nada de una tienda de apps, y las mismas pantallas funcionan en una laptop en casa.",
          },
        ],
        close: "Cerrar",
      },
    },
    services: {
      title: "Tres formas claras de trabajar juntos.",
      lede: "Sin paquetes de agencia y sin una lista de precios cerrada. Cada proyecto empieza con una demo gratis y luego una cotización a medida.",
      items: [
        {
          name: "Renovación de sitio local",
          body: "Un rediseño pensado para el móvil, con opción bilingüe EN/ES, arreglo de dominio y DNS, llamada con un toque, horario y Google Maps.",
        },
        {
          name: "Sitio + citas o tienda",
          body: "Todo lo de la renovación local, más citas en línea con Square, Booksy o un flujo de solicitud a medida — o el lanzamiento de una tienda o lista de espera. Los enlaces se prueban en el teléfono.",
        },
        {
          name: "Apps web y crecimiento mensual",
          body: "Apps web a medida para el móvil, actualizaciones continuas del sitio, contenido para redes y campañas locales de anuncios en Meta.",
        },
      ],
    },
    process: {
      title: "De una charla corta a un sitio en vivo.",
      steps: [
        {
          num: "01",
          title: "Charla rápida de 10 minutos",
          body: "Cuéntame de tu negocio, tus metas y lo que hoy está roto o falta.",
        },
        {
          num: "02",
          title: "Demo en vivo en días",
          body: "Mira una vista previa real en tu teléfono antes de comprometerte con algo complicado.",
        },
        {
          num: "03",
          title: "Lanzamiento y la parte técnica",
          body: "Dominio, DNS, pulido en el móvil y enlaces de citas conectados con claridad.",
        },
      ],
    },
    contact: {
      title: "Cuéntame qué necesitas.",
      lede: "Una nota corta basta. Te respondo con los siguientes pasos, o empezamos con una demo gratis en tu teléfono.",
      name: "Nombre",
      business: "Negocio / Marca",
      need: "¿Qué necesitas?",
      needPlaceholder: "Elige una opción",
      contact: "Teléfono o correo",
      note: "Nota corta",
      notePlaceholder: "¿Qué está roto, qué falta o qué está listo para lanzar?",
      submit: "Enviar consulta",
      sending: "Enviando…",
      successTitle: "Consulta recibida.",
      successBody: "Gracias. Te contactaré al teléfono o correo que compartiste.",
      another: "Enviar otra consulta",
      error: "Revisa el formulario e inténtalo de nuevo.",
      errorNeed: "Elige qué necesitas.",
      errorContact: "Escribe un correo electrónico o número de teléfono válido.",
      errorSend: "Lo siento, no se pudo enviar tu consulta. Inténtalo de nuevo o escríbeme directamente a",
      direct: "O escríbeme directo",
      email: "Correo",
      tiktok: "TikTok",
    },
    footer: {
      line: "Rogelio J. Rivera · Costa Central, CA · rogeliojrivera.com",
      owner: "Vista del dueño: Consultas",
      legal: "Legal",
      privacy: "Política de privacidad",
      terms: "Términos y condiciones",
    },
    owner: {
      title: "Consultas en este dispositivo",
      lede: "Las consultas enviadas desde este teléfono o navegador aparecen aquí, para mostrar una consulta en vivo. Otros visitantes no pueden ver esta lista.",
      empty: "Todavía no hay consultas en este dispositivo. Envía el formulario y luego abre esta vista.",
      close: "Cerrar",
      sampleNote: "Guardada en este dispositivo",
    },
  },
} as const;

export const projectOrder: {
  id: ProjectId;
  filter: Exclude<WorkFilter, "all">;
  action: "live" | "demo" | "case";
  href?: string;
}[] = [
  { id: "milaren", filter: "ecommerce", action: "live", href: "https://milaren.com" },
  {
    id: "arcadia",
    filter: "local",
    action: "demo",
    href: "https://arcadia.rogeliojrivera.com",
  },
  { id: "honey", filter: "local", action: "case" },
  { id: "hive", filter: "apps", action: "case" },
  {
    id: "bills",
    filter: "apps",
    action: "demo",
    href: "https://subcal-d93.pages.dev",
  },
];
