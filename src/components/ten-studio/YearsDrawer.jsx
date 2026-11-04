import { FaTimes } from 'react-icons/fa';
import { sound } from '../../utils/audio';

const YearsDrawer = ({ isOpen, onClose, currentSpread, onSelectSpread, spreadsData }) => {
  if (!isOpen) return null;

  return (
    <div className="ten-modal-overlay" onClick={onClose} role="presentation">
      <div className="ten-modal-dialog years-drawer" onClick={(e) => e.stopPropagation()} role="dialog">
        <div className="ten-modal-header">
          <div className="modal-title-wrap">
            <span className="modal-kicker">STUDIO POOJAN CHRONOLOGY</span>
            <h2 className="modal-title">SELECT A CHAPTER</h2>
          </div>
          <button
            type="button"
            className="ten-modal-close"
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            aria-label="Close years menu"
          >
            <FaTimes />
          </button>
        </div>

        <div className="years-grid">
          {spreadsData.map((item, index) => (
            <div
              key={item.id}
              className={`year-card-item ${currentSpread === index ? 'is-active' : ''}`}
              onClick={() => {
                sound.playClick();
                sound.playPageTurn();
                onSelectSpread(index);
                onClose();
              }}
              onMouseEnter={() => sound.playHover()}
            >
              <div className="year-card-top">
                <span className="year-card-roman">{item.romanOrNum}</span>
                <span className="year-card-year">{item.year}</span>
              </div>
              <h3 className="year-card-title">{item.label}</h3>
              <p className="year-card-caption">{item.caption}</p>
              <div className="year-card-action">
                <span>{currentSpread === index ? 'CURRENT VIEW' : 'JUMP TO PAGE ▶'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default YearsDrawer;
