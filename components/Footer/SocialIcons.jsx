import React from "react";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaDiscord, FaTelegram, FaTiktok } from "react-icons/fa";

const socialLinks = [
  { name: "Facebook", href: "https://facebook.com", icon: <FaFacebook /> },
  { name: "Twitter", href: "https://twitter.com", icon: <FaTwitter /> },
  { name: "LinkedIn", href: "https://linkedin.com", icon: <FaLinkedin /> },
  { name: "Instagram", href: "https://instagram.com", icon: <FaInstagram /> },
  { name: "Discord", href: "https://discord.com", icon: <FaDiscord /> },
  { name: "Telegram", href: "https://telegram.org", icon: <FaTelegram /> },
  { name: "TikTok", href: "https://tiktok.com", icon: <FaTiktok /> },
];

const SocialIcons = ({ className = "" }) => {
  return (
    <ul className={`flex gap-4 ${className}`}>
      {socialLinks.map(({ name, href, icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit our ${name} page`}
            className="block text-white text-xl hover:scale-110 hover:text-purple-SECONDARY transition-all duration-200"
          >
            {icon}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default SocialIcons;
