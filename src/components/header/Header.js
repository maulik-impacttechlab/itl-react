import Image from "next/image";
import Link from "next/link";

export default function Header({ data }) {
  const logo = data?.acf?.logo;
  const menu = data?.acf?.header_menu || [];

  return (
    <header className="header">
      <div className="container">
        <div className="navbar">
          {/* Logo */}
          <Link href="/">
            {logo && (
              <Image
                src={logo.url}
                alt={logo.alt || "Logo"}
                width={160}
                height={160}
              />
            )}
          </Link>

          {/* Menu */}
          <nav className="menu">
            <ul className="main-menu">
              {menu.map((item, index) => (
                <li key={index}>
                  <a href={item.top_menu_item.url}>
                    {item.top_menu_item.title}
                  </a>

                  {/* Mega Menu */}
                  {item.menu_type === "mega-menu-cta" && (
                    <div className="sub-menu">
                      {/* Later we’ll map full mega menu */}
                      <p>Mega menu here</p>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
