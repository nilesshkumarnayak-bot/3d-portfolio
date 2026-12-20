"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import projects from "@/data/projects";

function Page() {
  return (
    <div className="container mx-auto px-4 md:px-[50px] xl:px-[150px] text-zinc-300 pt-24 pb-20">
      <h1 className="text-4xl font-bold mb-4">Projects</h1>
      <p className="text-zinc-400 mb-10 max-w-2xl">
        Selected Web &amp; Android applications crafted with clean UI, responsive layouts, Firebase integration, and reliable performance.
      </p>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <li
            className="border-[.5px] rounded-xl border-zinc-700 overflow-hidden bg-zinc-900/60 hover:border-zinc-500 transition-colors"
            key={project.id}
            style={{ backdropFilter: "blur(4px)" }}
          >
            <Link href={project.live} target="_blank" className="block">
              <div className="relative h-[200px] w-full bg-zinc-900">
                <Image
                  src={project.src}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
              </div>
              <div className="p-5 text-zinc-300">
                <span className="text-[11px] uppercase tracking-wider text-zinc-400">
                  {project.category}
                </span>
                <h2 className="text-xl font-semibold mt-1">{project.title}</h2>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                  {project.shortDesc}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Page;
