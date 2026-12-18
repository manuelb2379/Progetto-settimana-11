import logo from '../../assets/logo.png';

/* immagine del logo e scritta spotifake */
const Logo = () => {
  return (
    <span className="d-inline-flex align-items-center gap-2">
      <img src={logo} alt="" width="36" height="36" />
      <span className="fs-4 fw-bold">Spotifake</span>
    </span>
  );
};

export default Logo;