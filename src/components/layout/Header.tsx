import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { Logo } from "@/components/common/Logo";
import { mainNav } from "@/data/navigation";
import { cn } from "@/lib/cn";

function isCurrent(pathname: string, to: string): boolean {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function Header() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const isHome = location.pathname === "/";
  const overlay = isHome && !scrolled && !open;

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  const linkIdle = overlay ? "text-white/80 hover:text-white" : "text-ink/85 hover:text-accent";
  const linkActive = overlay ? "text-white" : "text-accent";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition duration-300",
        overlay
          ? "border-b border-transparent bg-transparent"
          : "border-b border-line/70 bg-white/95 shadow-[0_1px_0_rgb(15_23_42_/_0.03)] backdrop-blur-xl",
      )}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Lognira IT Solutions, home" className="shrink-0 rounded-md">
          <Logo light={overlay} />
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          {mainNav.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <Link
                  to={item.to}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-md px-3 py-2 text-[13px] font-medium tracking-wide transition",
                    isCurrent(location.pathname, item.to) ? linkActive : linkIdle,
                  )}
                  aria-haspopup="true"
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                </Link>
                <div className="invisible absolute left-0 top-full z-20 w-[36rem] pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="grid grid-cols-2 gap-1 rounded-xl border border-line bg-white p-3 shadow-[0_24px_48px_rgb(15_23_42_/_0.14)] ring-1 ring-navy/5">
                    <Link
                      to={item.to}
                      className="col-span-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-navy hover:bg-mist"
                    >
                      View all {item.label.toLowerCase()}
                    </Link>
                    {item.children.map((child) => (
                      <Link
                        key={child.to}
                        to={child.to}
                        className="rounded-lg px-3 py-2.5 text-sm text-ink/90 transition hover:bg-mist hover:text-accent"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "rounded-md px-3 py-2 text-[13px] font-medium tracking-wide transition",
                    isActive ? linkActive : linkIdle,
                  )
                }
                end={item.to === "/"}
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink
            to="/contact"
            variant={overlay ? "light" : "primary"}
            className="hidden min-h-11 px-5 py-2.5 sm:inline-flex"
          >
            Get a Quote
          </ButtonLink>
          <button
            type="button"
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-md border lg:hidden",
              overlay ? "border-white/25 text-white" : "border-line text-navy",
            )}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-navigation" className="border-t border-line bg-white lg:hidden">
          <nav aria-label="Mobile" className="max-h-[calc(100vh-4.5rem)] overflow-y-auto px-4 py-4">
            {mainNav.map((item) =>
              item.children ? (
                <div key={item.label} className="border-b border-mist-2 py-2">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-2 text-left text-base font-medium text-navy"
                    aria-expanded={expanded === item.label}
                    onClick={() => setExpanded((current) => (current === item.label ? null : item.label))}
                  >
                    {item.label}
                    <ChevronDown className={cn("h-4 w-4 transition", expanded === item.label && "rotate-180")} />
                  </button>
                  {expanded === item.label ? (
                    <div className="grid gap-1 pb-2">
                      <Link to={item.to} className="rounded-md px-2 py-2 text-sm font-semibold text-accent">
                        View all {item.label.toLowerCase()}
                      </Link>
                      {item.children.map((child) => (
                        <Link key={child.to} to={child.to} className="rounded-md px-2 py-2 text-sm text-ink">
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className="block border-b border-mist-2 py-3 text-base font-medium text-navy"
                  end={item.to === "/"}
                >
                  {item.label}
                </NavLink>
              ),
            )}
            <ButtonLink to="/contact" className="mt-4 w-full">
              Get a Quote
            </ButtonLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
