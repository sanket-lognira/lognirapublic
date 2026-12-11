import { Link } from "react-router-dom";
import { Logo } from "@/components/common/Logo";
import { site } from "@/config/site";
import { footerIndustries, footerServices } from "@/data/navigation";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy text-slate-300">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent" />
      <div className="mx-auto grid max-w-[1400px] gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo light />
          <p className="mt-6 max-w-xs text-sm leading-7 text-slate-400">{site.secondaryTagline}</p>
          <div className="mt-6 space-y-2 text-sm">
            {site.email ? (
              <p>
                <a className="transition hover:text-white" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </p>
            ) : null}
            {site.phone ? <p>{site.phone}</p> : null}
            {site.address ? <p>{site.address}</p> : null}
            {!site.email && !site.phone && !site.address ? (
              <p className="text-slate-500">Business contact details are published here once they are configured.</p>
            ) : null}
          </div>
          {site.socials.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-4 text-sm">
              {site.socials.map((item) => (
                <li key={item.label}>
                  <a className="transition hover:text-white" href={item.href} rel="noreferrer">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div>
          <h2 className="text-xs font-semibold tracking-[0.16em] text-white uppercase">Company</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link className="transition hover:text-white" to="/about">About Us</Link></li>
            <li><Link className="transition hover:text-white" to="/services">Services</Link></li>
            <li><Link className="transition hover:text-white" to="/industries">Industries</Link></li>
            <li><Link className="transition hover:text-white" to="/projects">Projects</Link></li>
            <li><Link className="transition hover:text-white" to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold tracking-[0.16em] text-white uppercase">Services</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {footerServices.map((item) => (
              <li key={item.to}>
                <Link className="transition hover:text-white" to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold tracking-[0.16em] text-white uppercase">Industries</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {footerIndustries.map((item) => (
              <li key={item.to}>
                <Link className="transition hover:text-white" to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {year} Lognira IT Solutions. All rights reserved.</p>
          <div className="flex gap-5">
            <Link className="transition hover:text-white" to="/privacy">Privacy Policy</Link>
            <Link className="transition hover:text-white" to="/terms">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
