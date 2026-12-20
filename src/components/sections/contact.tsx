"use client";
import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { SiTelegram } from "react-icons/si";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const ContactSection = () => {
  return (
    <SectionWrapper id="contact" className="min-h-screen max-w-7xl mx-auto py-24 md:py-32 px-4">
      <SectionHeader
        id="contact"
        title={
          <>
            LET&apos;S BUILD
            <br />
            SOMETHING AMAZING!
          </>
        }
        desc="Have a project idea or need a website or Android application? Let's work together and turn your ideas into reality."
        className="relative mb-12 md:mb-16 mt-0"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 z-[9999] items-start">
        <Card className="bg-white/80 dark:bg-black/75 backdrop-blur-md rounded-xl border-border">
          <CardHeader>
            <CardTitle className="text-3xl md:text-4xl">Get in Touch</CardTitle>
            <CardDescription className="text-sm md:text-base pt-1">
              Feel free to contact me for collaborations, freelance projects, or development services.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-wrap gap-3">
              <Link href={`mailto:${config.email}`}>
                <Button variant="outline" size="sm" className="gap-2">
                  <Mail className="w-4 h-4" />
                  {config.email}
                </Button>
              </Link>
              <Link href={config.telegram} target="_blank">
                <Button variant="outline" size="sm" className="gap-2">
                  <SiTelegram className="w-4 h-4" />
                  t.me/Developereeu
                </Button>
              </Link>
            </div>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};

export default ContactSection;
