import Link from "next/link";
import { NavLink } from "./nav-link";

export const Navbar = () => {
  return (
    <header className="bg-white w-full">
      <nav className="flex justify-between px-6 py-4 pr-2">
        <Link href="/">
          <div className="relative cursor-pointer">
            <img
              src="/img/printforge-logo.svg"
              alt="PrintForge Logo"
              className="hidden md:block w-[200px] h-auto"
            />

            <img
              src="/img/printforge-logo-icon.svg"
              alt="PrintForge Logo"
              className="md:hidden block w-[40px] h-auto"
            />
          </div>
        </Link>
        <ul className="flex items-center gap-1.5">
          <NavLink href="/3d-models">3D Models</NavLink>
          <NavLink href="/about">About</NavLink>
        </ul>
      </nav>
    </header>
  );
};
