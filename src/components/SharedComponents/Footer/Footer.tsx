import logo from '/assets/imgs/logo.png'

import './Footer.css'
import type { FooterProps } from '../../../types';
import { FadeIn } from '../../../Animation/FadeIn';
const Footer = ({ navData, contactItems, socialLinks, legalLinks }: FooterProps) => {
  return (
    <FadeIn>
      <footer className="footer__wrapper">
        <div className="footer__grid">

          <div className="footer__brand">
            <img src={logo} alt="Logo" className="footer__logo" />
            <p className="footer__desc">
              We believe in the power of play to foster creativity and imagination.
            </p>

            <div className="footer__contact">
              {contactItems.map((item, index) => (
                <div className="contact-info" key={index}>
                  <div className="icon-box">
                    <img src={item.icon} alt={item.type} />
                  </div>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="footer__links-container">
            {navData.map((group) => (
              <div key={group.id} className="footer__links-group">
                <h4>{group.title}</h4>
                <ul>
                  {group.links.map((link, index) => (
                    <li key={index}><a href={link.href}>{link.label}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__legal">
            {legalLinks.map((link, index) => (
              <>
                <a key={index} href={link.href}>{link.label}</a>
              </>
            ))}
          </div>

          <div className="footer__social">
            {socialLinks.map((social, index) => (
              <a key={index} href={social.href} className="social-box" target="_blank" rel="noopener noreferrer">
                <img src={`./assets/imgs/${social.platform}.png`} alt={social.platform} />
              </a>
            ))}
          </div>
        </div >

        <p className="footer__copyright">
          Copyright © 2026 Little Learners Academy.
          <br />
          <small>(Created By Eng. Hayyan Sayyed)</small>
        </p>
      </footer >
    </FadeIn>

  );
};


export default Footer
