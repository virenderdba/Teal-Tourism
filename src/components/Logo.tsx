import { Link } from "react-router-dom";
import logoImg from "@/assets/logo-pro-10.png";

const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`}>
      <img
        src={logoImg}
        alt="Teal Tourism logo"
        className="h-10 w-10 rounded-full object-cover flex-shrink-0"
      />
      <div className="flex flex-col leading-none">
        <span className="text-lg font-serif font-bold tracking-wide text-foreground">
          Teal Tourism
        </span>
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-sans">
          Travel Deeper
        </span>
      </div>
    </Link>
  );
};

export default Logo;
