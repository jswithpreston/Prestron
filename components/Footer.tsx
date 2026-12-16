import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="grid12 site-footer__top">
          <div className="site-footer__mark">
            <Image src="/prestron-mark.png" alt="Prestron" width={29} height={32} />
          </div>
          <div className="site-footer__col site-footer__col--a">
            <h2 className="mono">Company</h2>
            <ul>
              <li>
                <Link className="link-quiet" href="/what-we-build">
                  What We Build
                </Link>
              </li>
              <li>
                <Link className="link-quiet" href="/approach">
                  Approach
                </Link>
              </li>
              <li>
                <Link className="link-quiet" href="/faq">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
          <div className="site-footer__col site-footer__col--b">
            <h2 className="mono">Contact</h2>
            <ul>
              <li>
                <a className="link-quiet" href="mailto:contact@prestron.com">
                  contact@prestron.com
                </a>
              </li>
              <li>Kampala, Uganda</li>
            </ul>
          </div>
          <div className="site-footer__col site-footer__col--c">
            <h2 className="mono">Legal</h2>
            <ul>
              <li>
                <Link className="link-quiet" href="/privacy">
                  Privacy
                </Link>
              </li>
              <li>
                <Link className="link-quiet" href="/terms">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="site-footer__bottom mono">
          <span>© {new Date().getFullYear()} Prestron</span>
          <span>Built to matter.</span>
        </div>
      </div>
    </footer>
  );
}
