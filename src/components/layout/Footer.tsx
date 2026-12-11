import { Link } from "react-router-dom";
import { Logo } from "@/components/common/Logo";
import { site } from "@/config/site";
import { footerIndustries, footerServices } from "@/data/navigation";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-6">{site.secondaryTagline}</p>
          <div className="mt-5 space-y-2 text-sm">
            {site.email ? (
              <p>
                <a className="hover:text-white" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </p>
            ) : null}
            {site.phone ? <p>{site.phone}</p> : null}
            {site.address ? <p>{site.address}</p> : null}
            {!site.email && !site.phone && !site.address ? (
              <p>Business contact details are published here once they are configured.</p>
            ) : null}
          </div>
          {site.socials.length > 0 ? (
            <ul className="mt-5 flex flex-wrap gap-3 text-sm">
              {site.socials.map((item) => (
                <li key={item.label}>
                  <a className="hover:text-white" href={item.href} rel="noreferrer">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white uppercase">Company</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-white" to="/about">About Us</Link></li>
            <li><Link className="hover:text-white" to="/services">Services</Link></li>
            <li><Link className="hover:text-white" to="/industries">Industries</Link></li>
            <li><Link className="hover:text-white" to="/projects">Projects</Link></li>
            <li><Link className="hover:text-white" to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white uppercase">Services</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {footerServices.map((item) => (
              <li key={item.to}>
                <Link className="hover:text-white" to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white uppercase">Industries</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {footerIndustries.map((item) => (
              <li key={item.to}>
                <Link className="hover:text-white" to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {year} Lognira IT Solutions. All rights reserved.</p>
          <div className="flex gap-4">
            <Link className="hover:text-white" to="/privacy">Privacy Policy</Link>
            <Link className="hover:text-white" to="/terms">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
