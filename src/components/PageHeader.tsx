import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
  dark?: boolean;
  children?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  dark = false,
  children,
}: PageHeaderProps) {
  return (
    <section
      className={`w-full py-14 sm:py-20 px-5 sm:px-8 ${
        dark ? "bg-[#000000] text-[#f5f5f7]" : "bg-[#f5f5f7] text-[#1d1d1f]"
      }`}
    >
      <div className="max-w-[980px] mx-auto">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className={`flex flex-wrap items-center gap-1.5 text-[12px] mb-5 ${
              dark ? "text-white/60" : "text-black/55"
            }`}
          >
            <Link
              href="/"
              className={dark ? "hover:text-white" : "hover:text-[#0066cc]"}
            >
              Home
            </Link>
            {breadcrumbs.map((crumb) => (
              <React.Fragment key={crumb.label}>
                <ChevronRight className="h-3.5 w-3.5 opacity-50" />
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className={
                      dark ? "hover:text-white" : "hover:text-[#0066cc]"
                    }
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className={dark ? "text-white/90" : "text-[#1d1d1f]"}>
                    {crumb.label}
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        {eyebrow && (
          <p
            className={`text-[12px] font-semibold uppercase tracking-[0.08em] mb-2.5 ${
              dark ? "text-[#2997ff]" : "text-[#0066cc]"
            }`}
          >
            {eyebrow}
          </p>
        )}

        <h1 className="text-[32px] sm:text-[44px] lg:text-[52px] font-semibold leading-[1.08] tracking-[-0.015em]">
          {title}
        </h1>

        {subtitle && (
          <p
            className={`mt-4 text-[17px] sm:text-[21px] leading-[1.38] max-w-3xl ${
              dark ? "text-white/75" : "text-black/65"
            }`}
          >
            {subtitle}
          </p>
        )}

        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}

