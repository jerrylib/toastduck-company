import PropTypes from 'prop-types';

export default function Arrow({ direction = 'right' }) {
  const angle = { right: 0, external: -45, down: 90, up: -90 }[direction];
  return (
    <svg className="direction-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path transform={`rotate(${angle} 12 12)`} d="M3 12h18m-7-7 7 7-7 7"
        fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

Arrow.propTypes = { direction: PropTypes.oneOf(['right', 'down', 'up', 'external']) };
