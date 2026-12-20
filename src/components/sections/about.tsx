"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Smartphone, Sparkles } from "lucide-react";
import { assetUrl } from "@/lib/utils";
import { CAPABILITIES } from "@/data/constants";
import { config } from "@/data/config";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

const AboutSection = () => {
  return (
    <SectionWrapper
      id="about"
      className="flex flex-col items-center justify-center min-h-[140vh] py-24 md:py-32 z-10 relative"
    >
      <div className="w-full max-w-6xl px-4 md:px-8 mx-auto space-y-20">
        <SectionHeader
          id="about"
          title="About Me"
          desc="Turning ideas into reality through code and creativity."
          className="mb-8 md:mb-12 mt-0"
        />

        {/* Intro & Portrait Grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
        >
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden border border-border shadow-xl bg-card">
              <Image
                src={assetUrl("/assets/me.jpg")}
                alt={config.author}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 288px, 320px"
              />
            </div>
          </div>

          <Card className="md:col-span-7 bg-card/85 backdrop-blur-md border-border shadow-md">
            <CardHeader>
              <Badge variant="secondary" className="w-fit mb-2 font-mono text-xs">
                Web &amp; Android Developer
              </Badge>
              <CardTitle className="text-2xl md:text-3xl font-bold">
                Hello! I&apos;m {config.author}.
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                I&apos;m a passionate <strong className="text-foreground">Web &amp; Android Developer</strong> who loves building modern websites and powerful Android applications. I focus on creating clean UI designs, smooth user experiences, and innovative digital solutions.
              </p>
              <p>
                I develop responsive websites and modern Android applications with a focus on performance, functionality, and attractive UI. My goal is to help individuals and businesses build their digital presence through creative and reliable development solutions.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="rounded-lg border border-border/70 bg-secondary/20 p-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Code2 className="w-4 h-4 text-primary" /> Web Craft
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    HTML, CSS, JS, React &amp; Responsive UI/UX
                  </p>
                </div>
                <div className="rounded-lg border border-border/70 bg-secondary/20 p-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Smartphone className="w-4 h-4 text-primary" /> Android Apps
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Kotlin, Java, Android SDK &amp; Optimization
                  </p>
                </div>
                <div className="rounded-lg border border-border/70 bg-secondary/20 p-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Sparkles className="w-4 h-4 text-primary" /> Cloud &amp; APIs
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Firebase, REST APIs &amp; Backend Sync
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-3">
                <Link href="/#contact">
                  <Button size="sm">Let&apos;s Build Something Amazing</Button>
                </Link>
                <Link href={config.telegram} target="_blank">
                  <Button variant="outline" size="sm" className="gap-1.5">
                    Telegram <ArrowUpRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Web & Android Development Capabilities Grid */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl md:text-4xl font-bold tracking-tight">
              Web &amp; Android Development
            </h3>
            <p className="text-sm md:text-base text-muted-foreground">
              End-to-end capabilities focused on performance, clean design, and practical digital products.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {CAPABILITIES.map((cap, idx) => (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                viewport={{ once: true, margin: "-40px" }}
              >
                <Card className="h-full bg-card/80 backdrop-blur-sm border-border hover:border-primary/40 transition-colors">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="outline" className="font-mono text-[11px]">
                        {cap.tag}
                      </Badge>
                      <span className="font-mono text-xs text-muted-foreground">
                        0{cap.id}
                      </span>
                    </div>
                    <CardTitle className="text-base md:text-lg pt-2 leading-snug">
                      {cap.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {cap.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Focus Highlight */}
          <Card className="bg-card/85 backdrop-blur-md border-border">
            <CardContent className="p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Current Focus
                </span>
                <p className="text-base md:text-lg font-medium text-foreground">
                  Building practical projects, learning new technologies, and delivering better digital experiences.
                </p>
              </div>
              <Link href="/#projects" className="shrink-0">
                <Button variant="secondary" size="sm" className="gap-1.5">
                  Explore Projects <ArrowUpRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
