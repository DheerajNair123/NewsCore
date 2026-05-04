/**
 * NewsCore - Footer Component
 *
 * Application footer with logo, links, and copyright information.
 * Common navigation and utility links.
 */

'use client';

import React from 'react';

/**
 * Footer - Application footer
 */
export const Footer: React.FC = () => {
  const links = ['About', 'Privacy', 'Terms', 'Contact'] as const;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-logo">NewsCore</div>

      <nav className="footer-links" aria-label="Footer navigation">
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={(e) => {
              e.preventDefault();
              // Handle navigation
            }}
          >
            {link}
          </a>
        ))}
      </nav>

      <div className="footer-copy">
        © {currentYear} NewsCore. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
