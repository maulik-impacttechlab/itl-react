import Link from "next/link";
import { wpUrlToNextPath } from "../../lib/url";


export default function FooterMenu({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <ul className="footer-nav">
      {items.items.map((item) => {
        const href = wpUrlToNextPath(item.url);

        // External link
        if (href.startsWith("http")) {
          return (
            <li key={item.ID}>
              <a
                href={href}
                target={item.target || "_blank"}
                rel="noopener noreferrer"
              >
                {item.title}
              </a>
            </li>
          );
        }

        // Internal (Next.js route)
        return (
          <li key={item.ID}>
            <Link href={href}>
              {item.title}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
