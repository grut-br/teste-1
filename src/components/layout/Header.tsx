"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { StyledLink } from "@/components/ui/StyledLink";
import { cx } from "@/lib/utils/cx";
import type { ActionLink } from "@/types/sections";

type HeaderProps = {
  brand: string;
  links: Array<{ label: string; href: string; active?: boolean }>;
  action?: ActionLink;
  align?: "split" | "center";
};

export function Header({ brand, links, action, align = "split" }: HeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className={cx("site-header", `site-header--${align}`)}>
      <Container>
        <div className="site-header__bar">
          <StyledLink className="site-header__brand" href="/" aria-label={`${brand} — início`}>
            {brand}
          </StyledLink>
          <button
            className="site-header__toggle"
            type="button"
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
            <span aria-hidden="true">{open ? "×" : "Menu"}</span>
          </button>
          <nav
            id="primary-navigation"
            className={cx("site-header__nav", open && "site-header__nav--open")}
            aria-label="Navegação principal"
          >
            {links.map((link) => (
              <StyledLink key={link.href} href={link.href} aria-current={link.active ? "page" : undefined} onClick={() => setOpen(false)}>
                {link.label}
              </StyledLink>
            ))}
            {action ? <StyledLink className={cx("ds-button", `ds-button--${action.variant ?? "primary"}`, "ds-button--sm")} href={action.href}>{action.label}</StyledLink> : null}
          </nav>
        </div>
      </Container>
    </header>
  );
}
