import React from 'react';
import { Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

// Custom Line-Art Brand Icons strictly matching the UI Design
function WhatsappIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

function LinkedinIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

export { WhatsappIcon, LinkedinIcon, GithubIcon };

export default function ConnectPlatforms({ className = '', showLabel = false }) {
  const { personal } = portfolioData;

  const whatsappUrl =
    personal.whatsapp ||
    'https://wa.me/918778503021?text=Hi%20Mukesh%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect.';

  return (
    <div className={`connect-platforms-block ${className}`}>
      {showLabel && <span className="socials-label font-mono">CONNECT ACROSS PLATFORMS</span>}
      <div className="contact-social-icons">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon-btn"
          aria-label="Mukesh Kumaran WhatsApp Chat"
          title="WhatsApp"
        >
          <WhatsappIcon size={20} />
        </a>

        <a
          href={personal.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon-btn"
          aria-label="Mukesh Kumaran LinkedIn Profile"
          title="LinkedIn"
        >
          <LinkedinIcon size={20} />
        </a>

        <a
          href={personal.github}
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon-btn"
          aria-label="Mukesh Kumaran GitHub Profile"
          title="GitHub"
        >
          <GithubIcon size={20} />
        </a>

        <a
          href={`mailto:${personal.email}`}
          className="social-icon-btn"
          aria-label="Send direct email"
          title="Email"
        >
          <Mail size={20} />
        </a>
      </div>
    </div>
  );
}

