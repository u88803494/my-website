"use client";

import { type NavRoute } from "@packages/shared/types";
import { cn } from "@packages/shared/utils";
import { Menu } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import type { NavigationMode } from "@/types/route.types";

interface MobileNavbarProps {
  isActivePage: (href: string) => boolean;
  navigationMode?: NavigationMode;
  routes: NavRoute[];
}

const MENU_ID = "mobile-navigation";

const MobileNavbar: React.FC<MobileNavbarProps> = ({ isActivePage, navigationMode = "client", routes }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <div className={cn("dropdown lg:hidden", isOpen && "dropdown-open")} ref={containerRef}>
      <button
        aria-controls={isOpen ? MENU_ID : undefined}
        aria-expanded={isOpen}
        aria-label="Menu"
        className="btn btn-ghost btn-circle btn-md"
        onClick={() => setIsOpen((previous) => !previous)}
        ref={buttonRef}
        type="button"
      >
        <Menu aria-hidden="true" className="h-5 w-5" />
      </button>
      {isOpen && (
        <ul
          className="menu menu-compact dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 text-base font-medium shadow md:text-lg"
          id={MENU_ID}
        >
          {routes.map((route) => {
            const className = cn(
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
              {
                "active bg-primary text-primary-content": isActivePage(route.href),
              },
            );

            return (
              <li key={route.href}>
                {navigationMode === "document" ? (
                  <a className={className} href={route.href} onClick={closeMenu}>
                    {route.label}
                  </a>
                ) : (
                  <Link className={className} href={route.href} onClick={closeMenu}>
                    {route.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default MobileNavbar;
