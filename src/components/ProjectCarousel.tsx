
"use client"

import Link from "next/link"
import { useRef, useEffect, useState } from "react"

const projects = [
  { title: "Construction Company", image: "/img/projects/buildwellz.jpg", url: "https://www.buildwellz.in" },
  { title: "Soft Drinks Company", image: "/img/projects/guava-fizz.jpg", url: "https://www.squeezeberriez.in/" },
  { title: "Wedding Events", image: "/img/projects/wedding-events.jpg", url: "https://crystalknotfilms.com/" },
  { title: "Sports", image: "/img/projects/mangrove-moments.jpg", url: "https://www.mangrovemoments.com/" },
  { title: "Entertainment", image: "/img/projects/mangrove-spot.jpg", url: "https://www.mangrovespot.in/" },
]

const inHouseProjects = [
  { title: "Kerala Sellers", image: "/img/projects/kerala-sellers.jpg", url: "/kerala-sellers", upcoming: false },
  { title: "KPSC Master EdTech SaaS", image: "/img/projects/kerala-psc.jpg", url: "/work/kpsc-master", upcoming: false },
]

type Project = { title: string; image: string; url: string }

function ProjectThumbnail({ project, sizes, className }: { project: Project; sizes: string; className: string }) {
  const key = project.image.split("/").at(-1)?.replace(/\.jpg$/, "")
  const path = `/img/project-thumbnails/${key}`
  return (
    // eslint-disable-next-line @next/next/no-img-element -- Responsive WebP is pre-built for static export.
    <img
      src={`${path}-640.webp`}
      srcSet={`${path}-320.webp 320w, ${path}-640.webp 640w`}
      sizes={sizes}
      alt={project.title}
      width={640}
      height={640}
      loading="lazy"
      decoding="async"
      className={`absolute inset-0 h-full w-full ${className}`}
    />
  )
}

function InfiniteCarousel(props: { items: Project[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const pausedRef = useRef<boolean>(false)
  const [hovered, setHovered] = useState<boolean>(false)

  useEffect(() => {
    pausedRef.current = hovered
  }, [hovered])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const root = track.parentElement
    let animId = 0
    let pos = 0
    let visible = true
    const speed = 0.5

    function step() {
      const singleWidth = track!.scrollWidth / 2
      if (!pausedRef.current && visible && singleWidth > 0) {
        pos += speed
        if (pos >= singleWidth) pos -= singleWidth
        track!.style.transform = "translateX(-" + pos + "px)"
      }
      if (visible) animId = requestAnimationFrame(step)
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) animId = requestAnimationFrame(step)
      else cancelAnimationFrame(animId)
    })
    if (root) io.observe(root)
    animId = requestAnimationFrame(step)
    return () => {
      cancelAnimationFrame(animId)
      io.disconnect()
    }
  }, [])

  const looped = [...props.items, ...props.items]

  return (
    <div
      className="overflow-hidden w-full"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div ref={trackRef} className="flex gap-4 w-max will-change-transform">
        {looped.map((project, i) => (
          <a
            key={i}
            href={project.url}
            target={project.url.startsWith("/") ? undefined : "_blank"}
            rel={project.url.startsWith("/") ? undefined : "noopener noreferrer"}
            aria-hidden={i >= props.items.length ? true : undefined}
            tabIndex={i >= props.items.length ? -1 : undefined}
            className="relative group overflow-hidden rounded-2xl shadow-lg flex-shrink-0 w-56 h-56 md:w-72 md:h-72 block"
          >
            <ProjectThumbnail
              project={project}
              sizes="(min-width: 768px) 288px, 224px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <p className="text-white text-sm md:text-base font-semibold text-center">
                {project.title}
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}

export default function ProjectGrid() {
  return (
    <section className="relative py-16 overflow-hidden bg-white">

      {/* 🌈 Background Blobs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute w-[900px] h-[900px] bg-gradient-to-r from-blue-400/30 to-cyan-300/20 rounded-full blur-3xl top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2" />

        <div className="absolute w-[900px] h-[900px] bg-gradient-to-r from-purple-400/30 to-pink-300/20 rounded-full blur-3xl top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* 🔝 Title */}
      <div className="container mx-auto px-4 mb-10 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-12">
          Our Projects
        </h2>
      </div>

      {/* 🎯 Carousel */}
      <div className="relative z-10">
        <InfiniteCarousel items={projects} />
      </div>

      {/* 📦 In-house */}
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-12 mt-16">
          In-House Projects
        </h2>

        <div className="w-full flex justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
            {inHouseProjects.map((project) => {
              const card = (
                <div
                  className={
                    "relative group overflow-hidden rounded-2xl shadow-lg aspect-square w-60 md:w-64 bg-gray-100 transition-all " +
                    (project.upcoming
                      ? "cursor-default grayscale opacity-80"
                      : "hover:shadow-2xl")
                  }
                >
                  <ProjectThumbnail
                    project={project}
                    sizes="(min-width: 768px) 256px, 240px"
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-4">
                    <p className="text-sm md:text-base text-center font-semibold">
                      {project.title}
                    </p>
                    {project.upcoming && (
                      <p className="text-[10px] uppercase tracking-widest text-yellow-500 text-center mt-1">
                        Coming Soon
                      </p>
                    )}
                  </div>
                </div>
              )

              if (project.upcoming) {
                return <div key={project.title}>{card}</div>
              }

              if (project.url.startsWith("/")) {
                return (
                  <Link key={project.title} href={project.url}>
                    {card}
                  </Link>
                )
              }

              return (
                <a
                  key={project.title}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {card}
                </a>
              )
            })}
          </div>
        </div>

        <nav aria-label="Official in-house project websites and LinkedIn pages" className="mt-8">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-gray-700">
            {[
              { name: "Kerala Sellers", website: "https://www.keralasellers.in/", linkedin: "https://www.linkedin.com/showcase/kerala-sellers/" },
              { name: "KPSC Master", website: "https://www.kpscmaster.in/", linkedin: "https://in.linkedin.com/showcase/kpsc-master/" },
              { name: "DPS Gaming Hub", website: "https://gaming.digitalproductsolutions.in/", linkedin: "https://in.linkedin.com/showcase/dps-gaming-hub/" },
            ].map(({ name, website, linkedin }) => (
              <li key={name} className="text-center">
                <a href={website} target="_blank" rel="noopener noreferrer" className="font-semibold text-gray-900 underline underline-offset-2 hover:text-blue-600">{name}</a>
                <span className="mx-2" aria-hidden="true">·</span>
                <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${name} on LinkedIn`} className="underline underline-offset-2 hover:text-blue-600">LinkedIn</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="/portfolio"
            className="inline-block bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition"
          >
            View All Client Projects
          </a>
        </div>
      </div>
    </section>
  )
}