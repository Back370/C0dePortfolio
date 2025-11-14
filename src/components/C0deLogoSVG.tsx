import logo from '../C0deLogo.svg';

interface C0deLogoSVGProps {
  className?: string;
}

const C0deLogoSVG = ({ className }: C0deLogoSVGProps) => {
  return (
    <img src={logo} alt="COde Logo" className={className} />
  );
};

export default C0deLogoSVG;
