import Link from 'next/link';
import FooterMenu from "./FooterMenu";
import { wpUrlToNextPath } from "../../lib/url";



export default function Footer({ data }) {
  const acf = data?.acf || {};

  const email = acf.email || "";
  const indiaPhone = acf.india_phone_number || "";
  const usaPhone = acf.usa_phone_number || "";

  const usaTitle = acf.usa_address_title || "Cordova, USA (Head Office)";
  const usaAddress = acf.usa_address || "";

  const indiaTitle = acf.india_address_title || "Ahmedabad, India";
  const indiaAddress = acf.india_address || "";

  const footerLogo = acf.footer_logo || null;
  const socialIcons = acf.social_media_icon || [];
  const badges = acf.badges || [];
  const copyright =
    acf.copyright_text || "Impact Techlab, LLC. All right reserved";

  return (
    <footer className="footer">
      <div className="container">
        {/* TOP ROW */}
        <div className="row fotter-top-row">
          {/* Reach Us */}
          <div className="col-lg-3 col-sm-6">
            {(email || indiaPhone || usaPhone) && (
              <>
                <h2 className="footer-heading">Reach us</h2>
                <ul className="footer-contact">
                  {email && (
                    <li>
                      Email :{" "}
                      <a href={`mailto:${email}`} title={email}>
                        {email}
                      </a>
                    </li>
                  )}
                  {usaPhone && (
                    <li>
                      USA :{" "}
                      <a href={`tel:${usaPhone}`} title={usaPhone}>
                        {usaPhone}
                      </a>
                    </li>
                  )}
                  {indiaPhone && (
                    <li>
                      India :{" "}
                      <a href={`tel:${indiaPhone}`} title={indiaPhone}>
                        {indiaPhone}
                      </a>
                    </li>
                  )}
                </ul>
              </>
            )}

            {/* Social Media */}
            {socialIcons.length > 0 && (
              <>
                <h2 className="footer-heading">Follow us</h2>
                <ul className="footer-social">
                  {socialIcons.map((item, i) => (
                    <li key={i}>
                      <a
                        href={item.social_media_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={item.social_media_url}
                        dangerouslySetInnerHTML={{ __html: item.social_media_icon }}
                      >
                        
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {/* MENUS (will wire later) */}
          <div className="col-lg-3 col-sm-6">
            <h2 className="footer-heading">Company</h2>
            <FooterMenu items={data.companyMenu} />
          </div>

          <div className="col-lg-3 col-sm-6">
            <h2 className="footer-heading">Industry</h2>
            <FooterMenu items={data.industryMenu} />
          </div>

          <div className="col-lg-3 col-sm-6">
            <h2 className="footer-heading">Services</h2>
            <FooterMenu items={data.servicesMenu} />
          </div>
        </div>

        {/* BOTTOM ROW */}
        <div className="row fotter-bottom-row">
          {/* Footer Logo */}
          <div className="col-lg-3 col-sm-6">
            {footerLogo && (
              <div className="footer-logo">
                <Link href="/">
                  <img
                    src={footerLogo.url}
                    width="200"
                    alt={footerLogo.alt || "Footer Logo"}
                  />
                </Link>
              </div>
            )}
          </div>

          {/* USA Address */}
          <div className="col-lg-3 col-sm-6">
            <h2 className="footer-heading">{usaTitle}</h2>
            <div
              dangerouslySetInnerHTML={{ __html: usaAddress }}
            />
          </div>

          {/* India Address */}
          <div className="col-lg-3 col-sm-6">
            <h2 className="footer-heading">{indiaTitle}</h2>
            <div
              dangerouslySetInnerHTML={{ __html: indiaAddress }}
            />
          </div>

          {/* Badges */}
          <div className="col-lg-3 col-sm-6">
            {badges.length > 0 && (
              <ul className="certificate-list">
                {badges.map((badge, i) => {
                  const img = badge.upload_badge;
                  if (!img) return null;

                  return (
                    <li key={i}>
                      {badge.badge_url ? (
                        <a
                          href={badge.badge_url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <img
                            src={img.url}
                            width="84"
                            height="91"
                            alt={img.alt || img.title}
                          />
                        </a>
                      ) : (
                        <img
                          src={img.url}
                          width="84"
                          height="91"
                          alt={img.alt || img.title}
                        />
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="site-copyright">
        <div className="container">
          <div className="copyright-row d-flex align-items-center justify-content-between">
            <p className="copyright-text">
              Copyright © {new Date().getFullYear()} {copyright}
            </p>
            
            <ul className="policy-nav">
                {data.termsMenu.items?.map((item) => {
                    const href = wpUrlToNextPath(item.url);

                    return (
                    <li key={item.ID}>
                        {href.startsWith("http") ? (
                        <a href={href} target="_blank">
                            {item.title}
                        </a>
                        ) : (
                        <Link href={href}>
                            {item.title}
                        </Link>
                        )}
                    </li>
                    );
                })}
            </ul>

          </div>
        </div>
      </div>
    </footer>
  );
}
