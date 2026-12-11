"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  X,
  Menu,
  ChevronDown,
  ChevronRight,
  FileText,
  ArrowUpRight,
  Phone,
  GraduationCap,
  Lock,
} from "lucide-react";
import {
  MAIN_NAV_CATEGORIES,
  UTILITY_INFO_FOR,
  UTILITY_QUICK_LINKS,
  UTILITY_PORTALS,
  SITE_BRAND,
  TopNavCategory,
} from "@/data/navigation";
import { DEPARTMENTS } from "@/data/homepage";
import { SITE_DOCUMENTS } from "@/data/pdfs";
import { usePdfViewer } from "./PdfViewerContext";

type OpenDropdown =
  | { kind: "main"; id: string }
  | { kind: "utility"; id: "info" | "quick" | "portals" }
  | null;

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<OpenDropdown>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const headerRef = useRef<HTMLElement>(null);
  const { openDocument } = usePdfViewer();

  const currentMainMenu: TopNavCategory | undefined = useMemo(() => {
    if (openMenu?.kind !== "main") return undefined;
    return MAIN_NAV_CATEGORIES.find((c) => c.id === openMenu.id);
  }, [openMenu]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on outside click
  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, []);

  // Cmd+K / Ctrl+K & Escape keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        setOpenMenu(null);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setOpenMenu(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    const seenHrefs = new Set<string>();
    const allNavLinks = MAIN_NAV_CATEGORIES.flatMap((cat) =>
      (cat.columns ?? []).flatMap((col) =>
        col.items.map((item) => ({
          ...item,
          group: `${cat.label} · ${col.heading}`,
        }))
      )
    ).filter((item) => {
      if (seenHrefs.has(item.href)) return false;
      seenHrefs.add(item.href);
      return true;
    });

    if (!q) {
      return {
        pages: allNavLinks.slice(0, 6),
        departments: DEPARTMENTS.slice(0, 4),
        documents: SITE_DOCUMENTS.slice(0, 5),
      };
    }

    return {
      pages: allNavLinks
        .filter(
          (i) =>
            i.label.toLowerCase().includes(q) ||
            i.group.toLowerCase().includes(q)
        )
        .slice(0, 8),
      departments: DEPARTMENTS.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.code.toLowerCase().includes(q) ||
          d.degree.toLowerCase().includes(q)
      ).slice(0, 6),
      documents: SITE_DOCUMENTS.filter(
        (doc) =>
          doc.title.toLowerCase().includes(q) ||
          doc.category.toLowerCase().includes(q)
      ).slice(0, 8),
    };
  }, [query]);

  const useDarkOverlay = isHome && !scrolled && !openMenu && !searchOpen;

  const toggleMain = (id: string) => {
    setSearchOpen(false);
    setOpenMenu((prev) =>
      prev?.kind === "main" && prev.id === id ? null : { kind: "main", id }
    );
  };

  const toggleUtility = (id: "info" | "quick" | "portals") => {
    setSearchOpen(false);
    setOpenMenu((prev) =>
      prev?.kind === "utility" && prev.id === id
        ? null
        : { kind: "utility", id }
    );
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          useDarkOverlay
            ? "bg-gradient-to-b from-black/80 via-black/45 to-transparent text-white"
            : "bg-white/95 backdrop-blur-xl border-b border-black/[0.08] text-[#1d1d1f] shadow-xs"
        }`}
      >
        {/* TIER 1: Slim University Utility & Audience Bar (Desktop lg+) */}
        <div
          className={`hidden xl:block transition-colors ${
            useDarkOverlay
              ? "border-b border-white/15"
              : "bg-[#1d1d1f] text-white"
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-5 h-8 flex items-center justify-between text-[12px]">
            {/* Left institutional context */}
            <div className="flex items-center gap-3 text-white/80">
              <span className="font-medium text-white">
                UGC &amp; KTU Autonomous
              </span>
              <span className="text-white/30">·</span>
              <span>Silver Jubilee 2002–2027</span>
              <span className="text-white/30">·</span>
              <a
                href="tel:+918078925111"
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                <Phone className="h-3 w-3" />
                <span>+91 8078 925 111</span>
              </a>
            </div>

            {/* Right 6-item USF-style Utility Controls */}
            <div className="flex items-center gap-4">
              {/* Info For */}
              <div className="relative">
                <button
                  type="button"
                  aria-expanded={
                    openMenu?.kind === "utility" && openMenu.id === "info"
                  }
                  onClick={() => toggleUtility("info")}
                  className="inline-flex items-center gap-1 font-medium text-white/90 hover:text-white py-1 transition-colors"
                >
                  <span>Info For</span>
                  <ChevronDown className="h-3.5 w-3.5 opacity-75" />
                </button>
                {openMenu?.kind === "utility" && openMenu.id === "info" && (
                  <div className="absolute right-0 top-full mt-2 w-64 rounded-xl bg-white text-[#1d1d1f] shadow-2xl border border-black/[0.08] py-2 z-50">
                    {UTILITY_INFO_FOR.map((item) =>
                      item.external ? (
                        <a
                          key={item.label}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center justify-between px-4 py-2 text-[13px] font-medium hover:bg-[#f5f5f7] hover:text-[#0066cc]"
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                        </a>
                      ) : (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center justify-between px-4 py-2 text-[13px] font-medium hover:bg-[#f5f5f7] hover:text-[#0066cc]"
                        >
                          <span>{item.label}</span>
                          <ChevronRight className="h-3.5 w-3.5 opacity-40" />
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>

              {/* Quick Links */}
              <div className="relative">
                <button
                  type="button"
                  aria-expanded={
                    openMenu?.kind === "utility" && openMenu.id === "quick"
                  }
                  onClick={() => toggleUtility("quick")}
                  className="inline-flex items-center gap-1 font-medium text-white/90 hover:text-white py-1 transition-colors"
                >
                  <span>Quick Links</span>
                  <ChevronDown className="h-3.5 w-3.5 opacity-75" />
                </button>
                {openMenu?.kind === "utility" && openMenu.id === "quick" && (
                  <div className="absolute right-0 top-full mt-2 w-64 rounded-xl bg-white text-[#1d1d1f] shadow-2xl border border-black/[0.08] py-2 z-50">
                    {UTILITY_QUICK_LINKS.map((item) =>
                      item.external ? (
                        <a
                          key={item.label}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center justify-between px-4 py-2 text-[13px] font-medium hover:bg-[#f5f5f7] hover:text-[#0066cc]"
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                        </a>
                      ) : (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center justify-between px-4 py-2 text-[13px] font-medium hover:bg-[#f5f5f7] hover:text-[#0066cc]"
                        >
                          <span>{item.label}</span>
                          <ChevronRight className="h-3.5 w-3.5 opacity-40" />
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>

              <Link
                href="/documents"
                onClick={() => setOpenMenu(null)}
                className="font-medium text-white/90 hover:text-white transition-colors"
              >
                PDFs &amp; Notices
              </Link>

              <button
                type="button"
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setOpenMenu(null);
                }}
                aria-label="Search site and documents"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-2.5 py-1 text-[12px] text-white transition-colors"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Search</span>
              </button>

              {/* MySJCET Portals */}
              <div className="relative">
                <button
                  type="button"
                  aria-expanded={
                    openMenu?.kind === "utility" && openMenu.id === "portals"
                  }
                  onClick={() => toggleUtility("portals")}
                  className="inline-flex items-center gap-1.5 rounded border border-white/60 hover:border-white px-2.5 py-0.5 text-[12px] font-semibold text-white transition-colors"
                >
                  <Lock className="h-3 w-3" />
                  <span>MySJCET</span>
                </button>
                {openMenu?.kind === "utility" && openMenu.id === "portals" && (
                  <div className="absolute right-0 top-full mt-2 w-64 rounded-xl bg-white text-[#1d1d1f] shadow-2xl border border-black/[0.08] py-2 z-50">
                    {UTILITY_PORTALS.map((item) =>
                      item.external ? (
                        <a
                          key={item.label}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center justify-between px-4 py-2 text-[13px] font-medium hover:bg-[#f5f5f7] hover:text-[#0066cc]"
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                        </a>
                      ) : (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center justify-between px-4 py-2 text-[13px] font-medium hover:bg-[#f5f5f7] hover:text-[#0066cc]"
                        >
                          <span>{item.label}</span>
                          <ChevronRight className="h-3.5 w-3.5 opacity-40" />
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>

              <a
                href="https://sjcetpalai.ac.in/admissionportal/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded bg-white hover:bg-[#f5f5f7] text-[#1d1d1f] px-3 py-0.5 text-[12px] font-semibold transition-colors"
              >
                <span>Apply</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* TIER 2: Main Institutional Nav (6 Clean Categories on Desktop + Compact Mobile Bar) */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5 h-12 sm:h-[52px] flex items-center justify-between gap-4">
          {/* Logo Lockup (wrapped in h2 so hero owns h1) */}
          <h2 className="m-0">
            <Link
              href="/"
              onClick={() => {
                setOpenMenu(null);
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2.5 shrink-0 hover:opacity-85 transition-opacity"
            >
              <img
                src={SITE_BRAND.faviconUrl}
                alt="SJCET Crest"
                className="h-8 w-8 rounded-md object-contain bg-white/95 p-0.5 shadow-xs"
              />
              <div className="leading-tight">
                <span className="block text-[15px] sm:text-[16px] font-bold tracking-[-0.015em]">
                  SJCET PALAI
                </span>
                <span
                  className={`hidden sm:block text-[10.5px] font-medium tracking-wide uppercase ${
                    useDarkOverlay ? "text-white/75" : "text-black/55"
                  }`}
                >
                  Autonomous · Est. 2002
                </span>
              </div>
            </Link>
          </h2>

          {/* Desktop 6-Item Institutional Navigation (Click-triggered for zero hover frustration) */}
          <nav
            aria-label="Primary Institutional Navigation"
            className="hidden xl:flex items-center gap-0.5"
          >
            {MAIN_NAV_CATEGORIES.map((cat) => {
              const isActive =
                openMenu?.kind === "main" && openMenu.id === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => toggleMain(cat.id)}
                  className={`inline-flex items-center gap-1 px-2 py-1.5 2xl:px-3 rounded-full text-[13px] 2xl:text-[14px] font-semibold tracking-[-0.01em] transition-colors whitespace-nowrap ${
                    isActive
                      ? useDarkOverlay
                        ? "bg-white text-[#1d1d1f]"
                        : "bg-[#1d1d1f] text-white"
                      : useDarkOverlay
                      ? "text-white/95 hover:bg-white/15"
                      : "text-[#1d1d1f]/85 hover:bg-black/[0.05] hover:text-[#1d1d1f]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <ChevronDown
                    className={`h-3 w-3 transition-transform duration-200 ${
                      isActive ? "rotate-180" : "opacity-70"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Mobile Right Controls (<1024px) */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setMobileMenuOpen(false);
              }}
              aria-label="Search site"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                useDarkOverlay
                  ? "bg-white/15 text-white hover:bg-white/25"
                  : "bg-black/[0.06] text-[#1d1d1f] hover:bg-black/[0.1]"
              }`}
            >
              <Search className="h-4 w-4" />
            </button>
            <a
              href="https://sjcetpalai.ac.in/admissionportal/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[12px] font-semibold px-3.5 py-1.5"
            >
              Apply
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen((prev) => !prev);
                setSearchOpen(false);
              }}
              aria-label="Open main navigation"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                useDarkOverlay
                  ? "bg-white/15 text-white hover:bg-white/25"
                  : "bg-black/[0.06] text-[#1d1d1f] hover:bg-black/[0.1]"
              }`}
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Full-Width Click-Triggered Institutional Mega Drawer */}
        {currentMainMenu && !searchOpen && (
          <div className="hidden xl:block max-h-[calc(100dvh-84px)] overflow-y-auto bg-white/95 backdrop-blur-2xl text-[#1d1d1f] border-t border-black/[0.08] border-b border-black/[0.1] shadow-2xl">
            <div className="max-w-[1360px] mx-auto px-4 sm:px-5 py-7">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-black/[0.08]">
                <h3 className="text-[22px] font-semibold tracking-tight text-[#1d1d1f]">
                  {currentMainMenu.label}
                </h3>
                <button
                  type="button"
                  onClick={() => setOpenMenu(null)}
                  className="inline-flex items-center gap-1 rounded-full bg-black/[0.06] hover:bg-black/[0.12] px-3 py-1 text-[12px] font-medium text-[#1d1d1f]"
                >
                  Close <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div
                className={`grid gap-8 ${
                  (currentMainMenu.columns?.length ?? 1) === 3
                    ? "grid-cols-3"
                    : "grid-cols-2 max-w-4xl"
                }`}
              >
                {currentMainMenu.columns?.map((col) => (
                  <div key={col.heading}>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-black/45 mb-3">
                      {col.heading}
                    </p>
                    <ul className="space-y-1.5">
                      {col.items.map((item) => {
                        if (item.isPdf) {
                          return (
                            <li key={item.label}>
                              <button
                                type="button"
                                onClick={() => {
                                  openDocument({
                                    title: item.label,
                                    url: item.href,
                                  });
                                  setOpenMenu(null);
                                }}
                                className="group flex items-center gap-2 text-left text-[13.5px] font-medium text-[#1d1d1f]/85 hover:text-[#0066cc] transition-colors py-1"
                              >
                                <FileText className="h-3.5 w-3.5 shrink-0 text-[#0071e3]/80" />
                                <span>{item.label}</span>
                              </button>
                            </li>
                          );
                        }
                        if (item.external) {
                          return (
                            <li key={item.label}>
                              <a
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setOpenMenu(null)}
                                className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#1d1d1f]/85 hover:text-[#0066cc] transition-colors py-1"
                              >
                                <span>{item.label}</span>
                                <ArrowUpRight className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100" />
                              </a>
                            </li>
                          );
                        }
                        return (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={() => setOpenMenu(null)}
                              className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[#1d1d1f]/85 hover:text-[#0066cc] transition-colors py-1"
                            >
                              <span>{item.label}</span>
                              <ChevronRight className="h-3.5 w-3.5 opacity-30" />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Spotlight Full-Width Search Drawer */}
        {searchOpen && (
          <div className="bg-white/98 backdrop-blur-2xl text-[#1d1d1f] border-t border-black/[0.08] border-b border-black/[0.1] shadow-2xl">
            <div className="max-w-[860px] mx-auto px-4 sm:px-6 py-6">
              <div className="flex items-center gap-3 pb-3 border-b border-black/[0.1]">
                <Search className="h-5 w-5 text-black/45 shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search SJCET departments, admissions, exam results, PDFs, or pages..."
                  className="w-full bg-transparent text-[17px] text-[#1d1d1f] placeholder:text-black/40 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="rounded-full p-1 text-black/50 hover:text-black hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-5 max-h-[60vh] overflow-y-auto">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-black/45 mb-2.5">
                    Pages &amp; Portals
                  </p>
                  <ul className="space-y-1.5">
                    {searchResults.pages.map((p) => (
                      <li key={`${p.group}-${p.href}`}>
                        {p.external || p.isPdf ? (
                          <a
                            href={p.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center justify-between text-[13px] text-[#1d1d1f] hover:text-[#0066cc] py-1"
                          >
                            <span className="truncate">{p.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-50" />
                          </a>
                        ) : (
                          <Link
                            href={p.href}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center justify-between text-[13px] text-[#1d1d1f] hover:text-[#0066cc] py-1"
                          >
                            <span className="truncate">{p.label}</span>
                            <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-40" />
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-black/45 mb-2.5">
                    Departments
                  </p>
                  <ul className="space-y-1.5">
                    {searchResults.departments.map((d) => (
                      <li key={d.slug}>
                        <Link
                          href={`/${d.slug}`}
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center gap-2 text-[13px] text-[#1d1d1f] hover:text-[#0066cc] py-1"
                        >
                          <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#0071e3]" />
                          <span className="truncate">{d.shortName}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-black/45 mb-2.5">
                    Official PDFs &amp; Notices
                  </p>
                  <ul className="space-y-1.5">
                    {searchResults.documents.map((doc) => (
                      <li key={doc.id}>
                        <button
                          type="button"
                          onClick={() => {
                            openDocument({ title: doc.title, url: doc.url });
                            setSearchOpen(false);
                          }}
                          className="flex items-center gap-2 text-left text-[13px] text-[#1d1d1f] hover:text-[#0066cc] py-1 w-full"
                        >
                          <FileText className="h-3.5 w-3.5 shrink-0 text-[#0071e3]" />
                          <span className="truncate">{doc.title}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Dimming Scrim Behind Open Mega Drawer / Search */}
      {(currentMainMenu || searchOpen) && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-xs"
          onClick={() => {
            setOpenMenu(null);
            setSearchOpen(false);
          }}
        />
      )}

      {/* Accessible Full-Screen Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 top-12 sm:top-[52px] z-40 bg-[#1d1d1f] text-white overflow-y-auto px-5 py-6 xl:hidden"
        >
          <div className="space-y-1">
            {MAIN_NAV_CATEGORIES.map((cat) => {
              const expanded = mobileExpanded === cat.id;
              return (
                <div key={cat.id} className="border-b border-white/15">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() =>
                      setMobileExpanded(expanded ? null : cat.id)
                    }
                    className="w-full flex items-center justify-between py-3.5 text-[22px] font-semibold text-white"
                  >
                    <span>{cat.label}</span>
                    <ChevronRight
                      className={`h-5 w-5 text-white/60 transition-transform ${
                        expanded ? "rotate-90" : ""
                      }`}
                    />
                  </button>
                  {expanded && (
                    <div className="pb-4 pl-2 space-y-4">
                      {cat.columns?.map((col) => (
                        <div key={col.heading}>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2997ff] mb-2">
                            {col.heading}
                          </p>
                          <ul className="space-y-2">
                            {col.items.map((item) => (
                              <li key={item.label}>
                                {item.isPdf ? (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      openDocument({
                                        title: item.label,
                                        url: item.href,
                                      });
                                      setMobileMenuOpen(false);
                                    }}
                                    className="text-[14.5px] text-white/85 hover:text-white text-left"
                                  >
                                    {item.label}
                                  </button>
                                ) : item.external ? (
                                  <a
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[14.5px] text-white/85 hover:text-white"
                                  >
                                    {item.label} ↗
                                  </a>
                                ) : (
                                  <Link
                                    href={item.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-[14.5px] text-white/85 hover:text-white"
                                  >
                                    {item.label}
                                  </Link>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 space-y-3">
            <Link
              href="/documents"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl bg-white/10 px-4 py-3 text-[15px] font-semibold text-white"
            >
              Official PDFs &amp; Disclosures Vault
            </Link>
            <Link
              href="/directory"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl bg-white/10 px-4 py-3 text-[15px] font-semibold text-white"
            >
              Complete Site Directory (All Pages &amp; Flipbooks)
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <a
              href="https://sjcetpalai.etlab.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/30 py-3 text-center text-[14px] font-semibold text-white"
            >
              MySJCET (etlab)
            </a>
            <a
              href="https://sjcetpalai.ac.in/admissionportal/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[#0071e3] py-3 text-center text-[14px] font-semibold text-white"
            >
              Apply Now ›
            </a>
          </div>
        </div>
      )}
    </>
  );
}

