import type { Lang, ProjectId } from "@/lib/content";

const previewCopy = {
  en: {
    soon: "Coming soon",
    milarenKicker: "Fine jewelry for your smart ring",
    milarenLine: "Smart inside. Fine jewelry outside.",
    pave: "Slim Pavé",
    dome: "Ribbed Dome",
    wait: "Join the founding list",
    notify: "Notify me",
    open: "Open now",
    salon: "Hair Salon",
    cut: "Cut & style",
    color: "Color",
    treatments: "Treatments",
    menu: "Menu",
    call: "Call",
    directions: "Directions",
    book: "Book",
    honey: "Local Honey",
    bookKicker: "A children's book",
    bookTitle: "My Abuelita and Me Working with the Bees",
    pickup: "Pickup · School visits",
    yard: "Yard 2",
    feeder: "Feeder",
    super: "Super",
    excluder: "Excluder",
    deep: "Deep",
    inspection: "Inspection",
    inspectionNote: "Photo · Queen seen · Feed",
    billMonth: "December",
    billTrial: "Trial reminder",
    billHeat: "Heatmap",
    billDays: ["M", "T", "W", "T", "F", "S", "S"],
  },
  es: {
    soon: "Próximamente",
    milarenKicker: "Joyería fina para tu anillo inteligente",
    milarenLine: "Inteligente por dentro. Joyería fina por fuera.",
    pave: "Pavé fino",
    dome: "Domo acanalado",
    wait: "Únete a la lista fundadora",
    notify: "Avísame",
    open: "Abierto",
    salon: "Salón",
    cut: "Corte y peinado",
    color: "Color",
    treatments: "Tratamientos",
    menu: "Menú",
    call: "Llamar",
    directions: "Cómo llegar",
    book: "Cita",
    honey: "Miel local",
    bookKicker: "Un libro infantil",
    bookTitle: "My Abuelita and Me Working with the Bees",
    pickup: "Recolección · Visitas escolares",
    yard: "Apiario 2",
    feeder: "Alimentador",
    super: "Alza",
    excluder: "Excluidora",
    deep: "Cría",
    inspection: "Inspección",
    inspectionNote: "Foto · Reina vista · Alimentar",
    billMonth: "Diciembre",
    billTrial: "Recordatorio de prueba",
    billHeat: "Mapa de calor",
    billDays: ["L", "M", "M", "J", "V", "S", "D"],
  },
} as const;

export function ProjectPreview({ id, lang }: { id: ProjectId; lang: Lang }) {
  if (id === "milaren") return <MilarenPreview lang={lang} />;
  if (id === "arcadia") return <ArcadiaPreview lang={lang} />;
  if (id === "honey") return <HoneyPreview lang={lang} />;
  if (id === "bills") return <BillsPreview lang={lang} />;
  return <HivePreview lang={lang} />;
}

function MilarenPreview({ lang }: { lang: Lang }) {
  const t = previewCopy[lang];
  return (
    <div className="preview preview-milaren" aria-hidden="true">
      <div className="device device-laptop">
        <div className="laptop-bar">
          <span />
          <span />
          <span />
        </div>
        <div className="milaren-screen">
          <div className="milaren-nav">
            <b>MILAREN</b>
            <em>{t.soon}</em>
          </div>
          <p className="milaren-kicker">{t.milarenKicker}</p>
          <h3>{t.milarenLine}</h3>
          <div className="milaren-stage">
            <svg viewBox="0 0 220 120" className="ring-art">
              <ellipse cx="110" cy="92" rx="62" ry="10" fill="rgba(212,176,112,0.18)" />
              <circle cx="110" cy="58" r="34" fill="none" stroke="#d4b070" strokeWidth="10" />
              <circle cx="110" cy="58" r="22" fill="none" stroke="#f0d7a4" strokeWidth="2" />
              <circle cx="110" cy="58" r="14" fill="#1a1612" />
              <circle cx="98" cy="46" r="2.2" fill="#f6e7c4" />
              <circle cx="110" cy="40" r="2.2" fill="#f6e7c4" />
              <circle cx="122" cy="46" r="2.2" fill="#f6e7c4" />
            </svg>
            <div className="milaren-votes">
              <span className="on">{t.pave}</span>
              <span>{t.dome}</span>
            </div>
          </div>
          <div className="milaren-wait">
            <span>{t.wait}</span>
            <b>{t.notify}</b>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArcadiaPreview({ lang }: { lang: Lang }) {
  const t = previewCopy[lang];
  return (
    <div className="preview preview-arcadia" aria-hidden="true">
      <div className="device device-phone">
        <div className="phone-notch" />
        <div className="arcadia-screen">
          <div className="arcadia-top">
            <strong>Arcadia</strong>
            <span className="open-badge">{t.open}</span>
          </div>
          <p className="arcadia-place">Watsonville · EN / ES</p>
          <div className="arcadia-hero-card">
            <span>4.6 ★</span>
            <b>{t.salon}</b>
          </div>
          <ul>
            <li>
              <span>{t.cut}</span>
              <em>{t.menu}</em>
            </li>
            <li>
              <span>{t.color}</span>
              <em>{t.menu}</em>
            </li>
            <li>
              <span>{t.treatments}</span>
              <em>{t.menu}</em>
            </li>
          </ul>
          <div className="arcadia-actions">
            <b>{t.call}</b>
            <b>{t.directions}</b>
            <b className="gold">{t.book}</b>
          </div>
        </div>
      </div>
    </div>
  );
}

function HoneyPreview({ lang }: { lang: Lang }) {
  const t = previewCopy[lang];
  return (
    <div className="preview preview-honey" aria-hidden="true">
      <div className="honey-board">
        <div className="honey-jar">
          <div className="jar-lid" />
          <div className="jar-glass">
            <span>E & I</span>
            <b>{t.honey}</b>
            <em>16 oz · $18</em>
          </div>
        </div>
        <div className="honey-book">
          <small>{t.bookKicker}</small>
          <strong>{t.bookTitle}</strong>
          <span>{t.pickup}</span>
        </div>
        <div className="honey-card">
          <b>E & I</b>
          <span>Salinas, CA</span>
        </div>
      </div>
    </div>
  );
}

function HivePreview({ lang }: { lang: Lang }) {
  const t = previewCopy[lang];
  return (
    <div className="preview preview-hive" aria-hidden="true">
      <div className="device device-phone hive-phone">
        <div className="phone-notch" />
        <div className="hive-screen">
          <div className="hive-top">
            <strong>Hive Journal</strong>
            <span>{t.yard}</span>
          </div>
          <svg viewBox="0 0 180 92" className="yard-map">
            <rect x="1" y="1" width="178" height="90" rx="12" fill="#efe6d2" />
            <path d="M18 70 C40 40, 70 78, 98 48 S150 30, 166 58" fill="none" stroke="#c9b48a" strokeWidth="2" />
            <g>
              <rect x="28" y="28" width="28" height="22" rx="3" fill="#c4a15a" />
              <rect x="32" y="22" width="20" height="8" rx="2" fill="#e7d3a1" />
            </g>
            <g>
              <rect x="78" y="40" width="28" height="28" rx="3" fill="#b8893e" />
              <rect x="82" y="32" width="20" height="10" rx="2" fill="#e7d3a1" />
              <rect x="84" y="26" width="16" height="8" rx="2" fill="#f3e6c4" />
            </g>
            <g>
              <rect x="128" y="24" width="26" height="18" rx="3" fill="#c4a15a" />
              <rect x="132" y="18" width="18" height="8" rx="2" fill="#e7d3a1" />
            </g>
          </svg>
          <div className="hive-stack">
            <span className="feeder">{t.feeder}</span>
            <span className="super">{t.super}</span>
            <span className="excluder">{t.excluder}</span>
            <span className="deep">{t.deep}</span>
          </div>
          <div className="hive-log">
            <b>{t.inspection}</b>
            <span>{t.inspectionNote}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const BILL_HEAT = [
  0, 1, 0, 2, 0, 3, 1, 0, 2, 0, 1, 3, 0, 2, 1, 0, 0, 2, 3, 1, 0, 2, 0, 1, 0, 3, 1, 0,
];

function BillsPreview({ lang }: { lang: Lang }) {
  const t = previewCopy[lang];
  return (
    <div className="preview preview-bills" aria-hidden="true">
      <div className="bill-desk">
        <div className="bill-spiral">
          {Array.from({ length: 9 }, (_, index) => (
            <span key={index} />
          ))}
        </div>
        <div className="bill-page">
          <div className="bill-curl" />
          <div className="bill-alert">
            <b>{t.billTrial}</b>
            <span>.ics</span>
          </div>
          <div className="bill-month">
            <strong>{t.billMonth}</strong>
            <em>2026</em>
          </div>
          <div className="bill-week">
            {t.billDays.map((day, index) => (
              <span key={day + "-" + index}>{day}</span>
            ))}
          </div>
          <div className="bill-grid">
            {BILL_HEAT.map((heat, index) => (
              <span key={index} className={"heat-" + heat}>
                {index + 1}
              </span>
            ))}
          </div>
          <div className="bill-legend">
            <b>{t.billHeat}</b>
            <i className="heat-1" />
            <i className="heat-2" />
            <i className="heat-3" />
          </div>
        </div>
      </div>
    </div>
  );
}
