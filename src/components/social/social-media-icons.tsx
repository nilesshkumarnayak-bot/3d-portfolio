"use client";

import { useInView } from "framer-motion";
import React, { useRef } from "react";
import { Mail } from "lucide-react";
import { SiGithub, SiTelegram } from "react-icons/si";
import { Button } from "../ui/button";
import { config } from "@/data/config";
import Link from "next/link";

const BUTTONS = [
  {
    name: "Telegram",
    href: config.social.telegram,
    icon: <SiTelegram size={"22"} color={"#fff"} />,
  },
  {
    name: "GitHub",
    href: config.social.github,
    icon: <SiGithub size={"22"} color={"#fff"} />,
  },
  {
    name: "Email",
    href: config.social.email,
    icon: <Mail size={22} color={"#fff"} />,
  },
];

const SocialMediaButtons = () => {
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true });
  return (
    <div ref={ref} className="z-10 flex items-center gap-1">
      {show &&
        BUTTONS.map((button) => (
          <Link href={button.href} key={button.name} target="_blank" aria-label={button.name}>
            <Button variant={"ghost"} size="icon">
              {button.icon}
            </Button>
          </Link>
        ))}
    </div>
  );
};

export default SocialMediaButtons;
