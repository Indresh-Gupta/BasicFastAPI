import { FaGraduationCap } from "react-icons/fa";

interface NavbarProps {
  title: string;
}

function Navbar({ title }: NavbarProps) {
  return (
    <nav className="navbar">
      <FaGraduationCap aria-hidden="true" />
      <span>{title}</span>
    </nav>
  );
}

export default Navbar;