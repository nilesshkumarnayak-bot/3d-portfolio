import { cn } from "@/lib/utils";
import React from "react";
import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowDownRight, Mail } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiTelegram } from "react-icons/si";
import { config } from "@/data/config";
import SectionWrapper from "../ui/section-wrapper";

const HeroSection = () => {
  const { isLoading } = usePreloader();
  const nameParts = config.author.split(" ");
  const firstLine = nameParts.slice(0, 2).join(" ");
  const secondLine = nameParts.slice(2).join(" ");

  return (
    <SectionWrapper id="hero" className={cn("relative w-full min-h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "min-h-[calc(100dvh-3rem)] md:min-h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-28 pb-16 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          {!isLoading && (
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <div>
                <BlurIn delay={0.1}>
                  <p
                    className={cn(
                      "md:self-start mt-4 font-thin text-md text-slate-500 dark:text-zinc-400",
                      "cursor-default font-display sm:text-xl md:text-xl whitespace-nowrap bg-clip-text"
                    )}
                  >
                    Hello! I&apos;m
                  </p>
                </BlurIn>

                <BlurIn delay={0.2}>
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <h1
                        className={cn(
                          "md:-ml-[6px] leading-[0.95] font-thin text-transparent text-slate-800",
                          "text-5xl sm:text-6xl md:text-7xl lg:text-8xl",
                          "cursor-default text-edge-outline font-display"
                        )}
                      >
                        {firstLine}
                        {secondLine && (
                          <>
                            <br />
                            {secondLine}
                          </>
                        )}
                      </h1>
                    </TooltipTrigger>
                    <TooltipContent
                      side="top"
                      className="dark:bg-white dark:text-black"
                    >
                      Nilesh Dev · Web &amp; Android Developer
                    </TooltipContent>
                  </Tooltip>
                </BlurIn>

                <BlurIn delay={0.3}>
                  <p
                    className={cn(
                      "md:self-start mt-4 font-thin text-base sm:text-xl text-slate-600 dark:text-zinc-300",
                      "cursor-default font-display"
                    )}
                  >
                    Web &amp; Android Developer
                  </p>
                </BlurIn>

                <BlurIn delay={0.4}>
                  <p className="mt-2 max-w-md text-sm sm:text-base text-slate-500 dark:text-zinc-400 leading-relaxed">
                    Turning ideas into reality through code and creativity — building modern websites and powerful Android applications.
                  </p>
                </BlurIn>
              </div>

              <div className="mt-8 flex flex-col gap-3 w-fit">
                <div className="flex-1">
                  <BoxReveal delay={0.5} width="100%">
                    <Link href="/#about" className="block w-full">
                      <Button className="flex items-center justify-center gap-2 w-full">
                        <span>Explore About &amp; Services</span>
                        <ArrowDownRight size={18} />
                      </Button>
                    </Link>
                  </BoxReveal>
                </div>

                <div className="md:self-start flex flex-wrap items-center gap-3">
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <Link href="/#contact">
                        <Button variant={"outline"} className="overflow-hidden">
                          Hire Me
                        </Button>
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p>Let&apos;s Build Something Amazing!</p>
                    </TooltipContent>
                  </Tooltip>

                  <div className="flex items-center h-full gap-2">
                    <Link href={config.social.telegram} target="_blank" aria-label="Telegram">
                      <Button variant={"outline"} size="icon">
                        <SiTelegram size={20} />
                      </Button>
                    </Link>
                    <Link href={config.social.github} target="_blank" aria-label="GitHub">
                      <Button variant={"outline"} size="icon">
                        <SiGithub size={20} />
                      </Button>
                    </Link>
                    <Link href={config.social.email} aria-label="Email">
                      <Button variant={"outline"} size="icon">
                        <Mail size={20} />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
