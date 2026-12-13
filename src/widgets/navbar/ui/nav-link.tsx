"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

type NavLinkProps = {
  href: string;
  children: ReactNode;
};

export const NavLink = ({ children, href }: NavLinkProps) => {
  const pathname = usePathname();
  const isActive = pathname?.includes(href);
  return (
    <li className="text-sm uppercase">
      <Link
        className={`px-4 py-2 rounded-md text-gray-700 hover:text-orange-400 transition-colors cursor-pointer ${isActive ? "text-orange-400" : ""}`}
        href={href}
      >
        {children}
      </Link>
    </li>
  );
};
