"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import clsx from "clsx";

type MenuItemProps = {
  href: string;
  label: string;
};

export const MenuItem = ({ href, label }: MenuItemProps) => {
  const pathname = usePathname();

  const isActive = pathname === href;

  return (
    <li>
      <Link
        href={href}
        className={clsx(
          "text-base font-medium transition-colors duration-200",
          isActive ? " text-gray-800" : "text-gray-600 hover:underline"
        )}
      >
        {label}
      </Link>
    </li>
  );
};
