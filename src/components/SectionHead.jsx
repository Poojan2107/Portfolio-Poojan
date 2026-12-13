import { logo, STACK } from '../constants';

const nameOf = (id) => STACK.find((t) => t.id === id)?.name ?? id;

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
