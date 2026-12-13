import { logo, STACK } from '../constants';

// Logos used on project cards that are not in the Stack section.
const EXTRA_NAMES = { threejs: 'Three.js', payload: 'Payload CMS', shopify: 'Shopify', whatsapp: 'WhatsApp Cloud API', i18next: 'i18next' };
const nameOf = (id) => STACK.find((t) => t.id === id)?.name ?? EXTRA_NAMES[id] ?? id;

const SectionHead = ({ index, title, note }) => (
  <div className="section-head">
    <span className="section-head__index">{index}</span>
    <h2>{title}</h2>
    {note && <p className="section-head__note">{note}</p>}
  </div>
);

export const LogoChip = ({ id, size = 20 }) => (
  <span className="logo-chip" title={nameOf(id)}>
    <img src={logo(id)} alt={nameOf(id)} width={size} height={size} loading="lazy" />
  </span>
);

export const LogoRow = ({ ids, size }) => (
  <div className="logo-row">
    {ids.map((id) => (
      <LogoChip key={id} id={id} size={size} />
    ))}
  </div>
);

export default SectionHead;
