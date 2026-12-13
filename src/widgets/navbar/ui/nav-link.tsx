import Link from "next/link";
import { ReactNode } from "react";

type NavLinkProps = {
  href: string;
  children: ReactNode;
};

export const NavLink = ({ children, href }: NavLinkProps) => {
  return (
    <li className="text-sm uppercase">
      <Link
        className="px-4 py-2 rounded-md text-gray-700 hover:text-orange-400 transition-colors cursor-pointer"
        href={href}
      >
        {children}
      </Link>
    </li>
  );
};
