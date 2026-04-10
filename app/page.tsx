"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mail, MapPin, Phone, CheckSquare2 } from "lucide-react"
import { Spotlight } from "@/components/ui/spotlight"
import { ContainerTextFlip } from "@/components/ui/container-text-flip"
import ProjectsSection from "@/components/ProjectsSection"

const skills = [
  "Networking",
  "Web Development",
  "Linux",
  "Design",
  "CCTV",
  "Next.js",
]

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.14),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(236,72,153,0.12),_transparent_26%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[length:40px_40px] bg-[image:linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)]" />
      <Spotlight className="-top-40 left-1/2 h-[120%] w-[120%] -translate-x-1/2 opacity-70" fill="white" />

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative mx-auto flex min-h-screen max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="grid w-full gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            <Badge className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.14)] animate-pulse" />
              Available for work
            </Badge>

            <div className="space-y-6">
              <h1 className="text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                Hi, I&apos;m <span className="text-foreground">Manuu</span>
              </h1>
              <div className="flex flex-wrap items-center gap-2 text-xl font-medium text-foreground/80">
                <span>I know</span>
                <ContainerTextFlip
                  words={skills}
                  className="inline-block !rounded-none !pt-1 !pb-1.5 px-3 !text-[3rem] !md:text-[3rem] font-semibold leading-none text-foreground"
                  textClassName="text-[3rem] font-semibold leading-none text-foreground"
                  interval={2800}
                  animationDuration={600}
                />
              </div>
              <p className="max-w-2xl text-base leading-8 text-foreground/75 sm:text-lg">
                I&apos;m a passionate developer who builds polished, accessible digital experiences. I blend networking, Linux, and modern web development to deliver reliable portfolio projects and thoughtful designs.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="outline" className="rounded-xl bg-background/60 backdrop-blur-sm" asChild>
                  <Link href="#" aria-label="GitHub">
                    GitHub
                  </Link>
                </Button>
                <Button variant="outline" className="rounded-xl bg-background/60 backdrop-blur-sm" asChild>
                  <Link href="#" aria-label="LinkedIn">
                    LinkedIn
                  </Link>
                </Button>
                <Button variant="outline" className="rounded-xl bg-background/60 backdrop-blur-sm" asChild>
                  <Link href="#" aria-label="Twitter">
                    Twitter
                  </Link>
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm text-foreground/75">
                <span className="inline-flex items-center gap-2 rounded-xl border border-border/50 bg-background/60 px-3 py-2 backdrop-blur-sm">
                  <Phone className="h-4 w-4 text-foreground/70" />
                  <span className="font-medium text-foreground/80">+254723221212</span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl border border-border/50 bg-background/60 px-3 py-2 backdrop-blur-sm">
                  <Mail className="h-4 w-4 text-foreground/70" />
                  <span className="font-medium text-foreground/80">manuumohamed@gmail.com</span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl border border-border/50 bg-background/60 px-3 py-2 backdrop-blur-sm">
                  <MapPin className="h-4 w-4 text-foreground/70" />
                  <span className="font-medium text-foreground/80">Mombasa, KE (Remote)</span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl border border-border/50 bg-background/60 px-3 py-2 backdrop-blur-sm">
                  <CheckSquare2 className="h-4 w-4 text-emerald-500" />
                  <span className="font-medium text-foreground/80">open</span>
                </span>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative w-full max-w-[550px] aspect-square mx-auto order-1 lg:order-2"
          >
            {/* Subtle glow behind image */}
            <div className="absolute inset-0 bg-primary/10 rounded-2xl blur-3xl -z-10 scale-95" />

            {/* Online badge */}
            <div className="absolute top-4 right-4 z-10">
              <Badge className="bg-background/80 backdrop-blur-sm border border-border/40 flex items-center gap-1.5 px-2 py-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-xs font-medium">Online</span>
              </Badge>
            </div>

            <Image
              src="/IMG_0648.jpg.jpeg"
              alt="Profile Photo"
              fill
              priority
              className="object-cover object-top rounded-2xl shadow-2xl border border-border/40
               hover:scale-[1.02] transition-transform duration-500"
            />
          </motion.div>
        </div>
      </motion.section>
      <ProjectsSection />

    </main>
  )
}
