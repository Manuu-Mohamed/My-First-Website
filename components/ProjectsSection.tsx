"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { BookOpenText, Coffee, ExternalLink, Palette } from "lucide-react"

import { Button } from "@/components/ui/button"
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid"

const projects = [
  {
    title: "Mocha Cafe | Social Media Menu",
    description:
      "An elegant, visual menu designed for social media. This asset combines moody lifestyle photography and clear typography to showcase product offerings and pricing, maintaining a premium brand aesthetic for digital engagement.",
    image: "/1.png",
    link: "https://canva.link/gocdhmelpj51w8o",
    icon: Coffee,
  },
  {
    title: "The Grand Cafe | Social Identity",
    description:
      "A premium social media campaign and visual identity for a specialty coffee brand. I developed a high-contrast, editorial aesthetic that blends lifestyle photography with sophisticated typography to communicate the brand's slow-living and ethical values.",
    image: "/2.png",
    link: "https://canva.link/25u4twqo8p3kimb",
    icon: Palette,
  },
  {
    title: "THE GRAND CAFE | Brand Identity & Concept Design",
    description:
      "Designed and conceptualized for a modern Kenyan coffee house. The project explores the intersection of premium specialty coffee and community building. Through intentional typography and a chapter-based storytelling approach, I created a brand experience that feels less like a shop and more like a well-loved book.",
    image: "/3.pdf",
    link: "https://canva.link/azm8kbw8x5bxp1p",
    icon: BookOpenText,
  },
]

export default function ProjectsSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8"
    >
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">My Projects</h2>
        <p className="mt-3 text-sm text-foreground/70 sm:text-base">
          Selected visual identity and design projects.
        </p>
      </div>

      <BentoGrid>
        {projects.map((project, index) => {
          const Icon = project.icon

          return (
            <BentoGridItem
              key={project.title}
              className={index === 2 ? "md:col-span-2" : ""}
              title={project.title}
              description={
                <div className="space-y-4">
                  <p>{project.description}</p>
                  <Button variant="outline" asChild className="w-full justify-center">
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      View Project
                      <ExternalLink className="ml-1 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              }
              icon={<Icon className="h-5 w-5 text-primary" />}
              header={
                <div className="relative h-48 w-full overflow-hidden rounded-lg border border-border/40">
                  {project.image.endsWith(".pdf") ? (
                    <object
                      data={project.image}
                      type="application/pdf"
                      aria-label={`${project.title} preview`}
                      className="h-full w-full transition-transform duration-500 group-hover/bento:scale-[1.03]"
                    />
                  ) : (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover/bento:scale-[1.03]"
                    />
                  )}
                </div>
              }
            />
          )
        })}
      </BentoGrid>
    </motion.section>
  )
}

