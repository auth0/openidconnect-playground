"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import styles from "./mobile-header.module.scss";
import Image from "next/image";
import {
  getTrapTarget,
  MOBILE_MENU_MEDIA_QUERY,
} from "./mobile-header.utils";
import { linkPagesInfo } from "../header/utils";
import { ThemeSwitcherComponent } from "../theme-switcher/theme-switcher.component";

const MENU_ID = "mobile-menu";
const FOCUSABLE_SELECTOR = "a[href], button:not([disabled]), input:not([disabled])";
const SCROLL_LOCK_CLASS = "mobile-scroll-lock";

interface MobileHeaderComponentProps {
  theme: string;
}

export const MobileHeaderComponent: React.FC<MobileHeaderComponentProps> = ({
  theme,
}) => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Reset during render, not in an effect: an effect would flash the old open state first.
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setIsOpen(false);
  }

  const closeMobileMenu = useCallback(() => setIsOpen(false), []);

  const toggleMobileMenu = useCallback(() => setIsOpen((open) => !open), []);

  const handleLinkClick = useCallback(
    (isActive: boolean) => {
      if (isActive) {
        closeMobileMenu();
      }
    },
    [closeMobileMenu]
  );

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    document.body.classList.add(SCROLL_LOCK_CLASS);

    return () => document.body.classList.remove(SCROLL_LOCK_CLASS);
  }, [isOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia(MOBILE_MENU_MEDIA_QUERY);
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        closeMobileMenu();
      }
    };

    desktopQuery.addEventListener("change", handleChange);

    return () => desktopQuery.removeEventListener("change", handleChange);
  }, [closeMobileMenu]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMobileMenu();
        buttonRef.current?.focus();

        return;
      }

      if (event.key !== "Tab" || !containerRef.current) {
        return;
      }

      const focusable = Array.from(
        containerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      );
      const target = getTrapTarget(
        focusable.indexOf(document.activeElement as HTMLElement),
        focusable.length,
        event.shiftKey
      );

      if (target !== null) {
        event.preventDefault();
        focusable[target].focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeMobileMenu, isOpen]);

  return (
    <div ref={containerRef}>
      <header className={styles.bar}>
        <div className={styles.logo}>
          <Image
            src={"/images/openid-logo.svg"}
            alt="openid-connect logo"
            width={36}
            height={36}
            className={styles.logoImage}
          />
          <div className={styles.logoText}>
            <p className={styles.logoTitle}>OpenID Connect</p>
            <p className={styles.logoSmallTitle}>Playground</p>
          </div>
        </div>
        <div className={styles.actions}>
          <ThemeSwitcherComponent theme={theme} />
          <button
            ref={buttonRef}
            type="button"
            className={styles.menuButton}
            onClick={toggleMobileMenu}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls={MENU_ID}
          >
            <span className={styles.burgerIcon} aria-hidden="true" />
          </button>
        </div>
      </header>
      <nav
        id={MENU_ID}
        className={styles.menu}
        aria-label="Main"
        data-open={isOpen}
      >
        <ul className={styles.menuList}>
          {linkPagesInfo.map((link) => {
            const isActiveLink = pathname === link.pathname;

            return (
              <li key={link.id} className={styles.menuItem}>
                <Link
                  {...(link.isExternal
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  href={link.pathname}
                  className={styles.menuItemLink}
                  data-active={isActiveLink}
                  aria-current={isActiveLink ? "page" : undefined}
                  onClick={() => handleLinkClick(isActiveLink)}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};
