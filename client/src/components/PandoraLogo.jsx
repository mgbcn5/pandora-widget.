
import logo from '../assets/pandora-logo.svg';

function PandoraLogo({ size = 29 }) {
  return (
    <img
      src={logo}
      alt=""
      aria-hidden="true"
      className="pandora-logo"
      style={{ width: size, height: 'auto' }}
    />
  );
}

export default PandoraLogo;
