"use client";

import { useRef } from "react";
import { FacebookIcon, type FacebookIconHandle } from "@/components/ui/facebook-icon";
import { InstagramIcon, type InstagramIconHandle } from "@/components/ui/instagram-icon";

const linkClass =
  "flex size-12 items-center justify-center rounded-xl bg-brand-white/10 transition-colors hover:bg-brand-white/20";

// Footer social links (icons only): hovering the button plays the icon animation.
export function SocialLinks() {
  const instagram = useRef<InstagramIconHandle>(null);
  const facebook = useRef<FacebookIconHandle>(null);

  return (
    <>
      <li>
        <a
          href="https://www.instagram.com/topmedia.wtf/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="TopMedia on Instagram"
          className={linkClass}
          onMouseEnter={() => instagram.current?.startAnimation()}
          onMouseLeave={() => instagram.current?.stopAnimation()}
        >
          <InstagramIcon ref={instagram} aria-hidden size={26} className="text-brand-lime" />
        </a>
      </li>
      <li>
        {/* shortcut: Facebook page not live yet, so the link goes nowhere; put the page URL in href when it exists. */}
        <a
          href="#"
          aria-label="TopMedia on Facebook"
          className={linkClass}
          onMouseEnter={() => facebook.current?.startAnimation()}
          onMouseLeave={() => facebook.current?.stopAnimation()}
        >
          <FacebookIcon ref={facebook} aria-hidden size={26} className="text-brand-lime" />
        </a>
      </li>
    </>
  );
}
