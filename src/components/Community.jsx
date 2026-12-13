import { COMMUNITY } from '../constants';
import SectionHead from './SectionHead';

const Community = () => (
  <section id="community" className="section">
    <div className="container section__inner">
      <SectionHead index="05" title="Beyond code" />
      <ul className="community">
        {COMMUNITY.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Community;
