import { STACK, logo } from '../constants';

// Endless strip of the core stack. The list is rendered twice so a -50% shift loops seamlessly.
const CORE = STACK.filter((t) => t.core);

const StackMarquee = () => (
  <div className="stack-marquee" aria-hidden="true">
    <div className="stack-marquee__track">
      {[...CORE, ...CORE].map((tool, i) => (
        <span key={`${tool.id}-${i}`} className="stack-marquee__item">
          <img src={logo(tool.id)} alt="" />
          {tool.name}
        </span>
      ))}
    </div>
  </div>
);

export default StackMarquee;
