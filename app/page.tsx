"use client"

import type React from "react"
import Image from 'next/image';
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Github } from "lucide-react"
import { Link as ScrollLink } from "react-scroll"
import Navbar from "@/components/navbar"
import SocialIcon from "@/components/social-icon"
import { Button } from "@/components/ui/button"
import AboutMe from "@/components/about-me"
import Loading from "@/components/loading"
import InteractiveShapes from "@/components/InteractiveShapes"
import AnimatedBoxes from "@/components/AnimatedBoxes"
const a1 = "/1736509356512.png";
const a2 = "/1736509356517.png"
const a3 = "/1736509356523.png"
const a4 = "/1736509356527.png"
const a5 = "/1736509356533.png"
const a6 = "/1736509356537.png"
const a7 = "/1736509356541.png"
const a8 = "/1736509356546.png"
const a9 = "/1736509356550.png"
const a12 = "/1738488717320.png"
const a11 = "/1738488717329.png"
const a10 = "/qr.png"
export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2000) // Show loading for 2 seconds

    return () => clearTimeout(timer)
  }, [])

  if (!mounted) return null
  if (loading) return <Loading />

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;

    const recipient = "genjisaito@outlook.com";
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href = `mailto:?to=${encodeURIComponent(recipient)}&subject=${subject}&body=${body}`;
  };
  const cardsData = [
    {
      id: 1,
      title: "WinTrillions",
      description: "Data-driven lottery and prediction platform with automated insights and performance analytics.",
      image: "/WinTrillions.png",
      site: "https://www.wintrillions.com/",
      highlights: [
        "Placed in charge of developing and maintaining the Mega Millions section of the platform.",
        "Built automated data collection pipelines and statistical analysis modules.",
        "Implemented a prediction workflow that reduced manual analysis time by 68%.",
        "Optimized backend database performance, reducing average page response times by 63%.",
        "Increased user engagement by 27% through improved data visualization and dashboard functionality.",
      ],
      tags: ["Analytics", "Automation", "Web"],
    },
    {
      id: 2,
      title: "Inkarnate",
      description: "Interactive map editing platform built for fast, collaborative world-building and asset management.",
      image: "/Inkarnate.png",
      site: "https://inkarnate.com/",
      highlights: [
        "Led a team of 4 engineers responsible for map editor performance, asset management, and platform scalability.",
        "Engineered a high-performance interactive map editor using React and HTML5 Canvas, enabling real-time drag-and-drop asset placement and multi-layer rendering.",
        "Reduced content creation time by 61% through intelligent asset recommendation systems.",
        "Improved rendering performance by 43% through frontend optimization and cloud-based asset delivery.",
        "Supported platform scalability for over 100,000 monthly active users.",
      ],
      tags: ["React", "Canvas", "UI"],
    },
    {
      id: 3,
      title: "VocalRemover.org",
      description: "AI audio-processing platform focused on fast, high-quality stem separation and scalable inference.",
      image: "/Vocalremover.png",
      site: "https://vocalremover.org/",
      highlights: [
        "Led a team of 5 engineers responsible for AI inference infrastructure and cloud operations.",
        "Led optimization of AI audio-processing infrastructure for production workloads.",
        "Reduced audio processing latency by 57% using GPU-accelerated inference pipelines.",
        "Increased daily processing capacity by 220%.",
        "Reduced cloud processing costs by 29% through infrastructure optimization and workload scheduling improvements.",
      ],
      tags: ["AI", "Audio", "GPU"],
    },
    {
      id: 4,
      title: "Quibaro",
      description: "AI-powered image generation and workflow automation for domain-specific creative production.",
      image: "/Quibaro.png",
      site: "https://quibaro.com/",
      highlights: [
        "Customized the JoyAI-Image model for domain-specific image generation by retraining and optimizing it on proprietary datasets.",
        "Optimized inference performance through quantization and model-serving improvements, reducing generation latency by 42%.",
        "Fine-tuned the JoyAI-Image model using LoRA-based training techniques, improving visual consistency by 47% and reducing prompt failure rates by 38%.",
        "Integrated AI image generation with business workflows through REST APIs and event-driven microservices.",
      ],
      tags: ["AI", "Image Generation", "LLM"],
    },
  ];
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <Navbar />
      <InteractiveShapes />

      {/* Hero Section with Animated Boxes */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <AnimatedBoxes />
        <div className="container relative z-10 px-4 mx-auto">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <p className="mb-4 text-sm uppercase tracking-[0.35em] text-purple-300/90">Portfolio • Next.js</p>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
                Hey! It's Genji Saito
              </h1>
              <h2 className="text-xl md:text-2xl mb-8 text-gray-300">
                🚀 Full Stack and AI Developer with 10+ years of experience designing, developing, and deploying scalable web applications, cloud-based systems, and AI-powered solutions.
              </h2>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <ScrollLink to="work" smooth={true} duration={500}>
                  <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg shadow-purple-500/20">
                    View Projects
                  </Button>
                </ScrollLink>
                <ScrollLink to="contact" smooth={true} duration={500}>
                  <Button
                    variant="outline"
                    className="bg-transparent border-2 border-purple-500 text-white hover:bg-purple-500 hover:text-white transition-all duration-300"
                  >
                    Contact Me
                  </Button>
                </ScrollLink>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.1 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-sm rounded-[28px] border border-white/10 bg-white/5 p-3 shadow-2xl shadow-purple-950/40 backdrop-blur-xl">
                <div className="absolute -inset-1 rounded-[30px] bg-gradient-to-r from-purple-500/20 via-pink-500/15 to-red-500/20 blur-xl" />
                <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-black/70">
                  <Image
                    src="/Genji.png"
                    alt="Genji Saito portrait"
                    width={480}
                    height={620}
                    priority
                    className="h-[420px] w-full object-cover md:h-[520px]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/75 to-transparent p-5">
                    <p className="text-xs uppercase tracking-[0.35em] text-purple-200/90">Featured Photo</p>
                    <p className="mt-1 text-lg font-semibold text-white">Genji Portrait</p>
                    <p className="text-sm text-gray-200/90">A polished visual introduction for the portfolio homepage.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container px-4 mx-auto">
          <AboutMe />
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 border-y border-white/5 bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.08),_transparent_30%),linear-gradient(180deg,#040404_0%,#08090d_50%,#030507_100%)]">
        <div className="container px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
                Education
              </span>
            </h2>
            <div className="mx-auto flex max-w-6xl flex-col gap-8">
              <div className="text-center">
                <p className="text-sm uppercase tracking-[0.35em] text-purple-200/80">Academic Foundation</p>
                <h3 className="mt-3 text-2xl md:text-3xl font-semibold text-white">A rigorous education in computer science, systems design, and applied AI.</h3>
                <p className="mx-auto mt-3 max-w-2xl text-sm md:text-base text-gray-300/90">Each milestone reflects deep technical training, research rigor, and a strong foundation for building modern, scalable products.</p>
              </div>
              <div className="grid gap-8 md:grid-cols-1">
                <article className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(135deg,rgba(17,24,39,0.98),rgba(8,10,16,0.98),rgba(30,27,75,0.95))] p-8 shadow-[0_24px_60px_-20px_rgba(168,85,247,0.45)] transition duration-300 hover:-translate-y-1 hover:border-purple-400/50">
                  <div className="absolute -top-16 right-10 h-32 w-32 rounded-full bg-purple-500/12 blur-3xl" />
                  <div className="absolute bottom-0 left-0 h-24 w-24 rounded-full bg-pink-500/10 blur-3xl" />
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-400/80 to-transparent" />
                  <div className="relative flex flex-col gap-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-purple-100">Master of Engineering</span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-gray-200">2018</span>
                    </div>
                    <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
                      <div>
                        <h4 className="text-2xl font-semibold text-white">Computer Science</h4>
                        <p className="mt-2 text-sm uppercase tracking-[0.25em] text-purple-200/80">The University of Tokyo</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-gray-200">Research • AI Systems • Advanced Algorithms</div>
                    </div>
                    <p className="text-purple-100/95 italic">Thesis: Adaptive Retrieval-Augmented Generation for Domain-Specific Knowledge Systems Using Large Language Models</p>
                    <p className="text-sm leading-6 text-gray-200/95">Focused on advanced AI systems, information retrieval, and scalable software design for real-world knowledge platforms.</p>
                  </div>
                </article>
                <article className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(135deg,rgba(17,24,39,0.98),rgba(8,10,16,0.98),rgba(88,28,135,0.95))] p-8 shadow-[0_24px_60px_-20px_rgba(236,72,153,0.35)] transition duration-300 hover:-translate-y-1 hover:border-pink-400/50">
                  <div className="absolute -top-16 left-8 h-32 w-32 rounded-full bg-pink-500/12 blur-3xl" />
                  <div className="absolute bottom-0 right-0 h-28 w-28 rounded-full bg-purple-500/10 blur-3xl" />
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pink-400/80 to-transparent" />
                  <div className="relative flex flex-col gap-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full border border-pink-400/30 bg-pink-500/10 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-pink-100">Bachelor of Engineering</span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-gray-200">2016</span>
                    </div>
                    <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
                      <div>
                        <h4 className="text-2xl font-semibold text-white">Computer Science</h4>
                        <p className="mt-2 text-sm uppercase tracking-[0.25em] text-purple-200/80">Osaka University</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-gray-200">Systems • Performance • Architecture</div>
                    </div>
                    <p className="text-purple-100/95 italic">Thesis: Design and Implementation of a Distributed Event-Driven Processing Framework for High-Concurrency Web Applications</p>
                    <p className="text-sm leading-6 text-gray-200/95">Built a strong foundation in distributed systems, performance engineering, and practical software architecture.</p>
                  </div>
                </article>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
                What I've Built
              </span>
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {cardsData.map((project) => (
                <ProjectCard
                  key={project.id}
                  title={project.title}
                  description={project.description}
                  tags={project.tags}
                  image={project.image}
                  site={project.site}
                  highlights={project.highlights}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-black">
        <div className="container px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
                Contact Me
              </span>
            </h2>
            <div className="max-w-3xl mx-auto">
              <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-400">
                      Name
                    </label>
                    <input
                      placeholder="Please enter your name"
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name || ""}
                      onChange={handleChange}
                      className="mt-1 block w-full rounded-md bg-gray-800 border-gray-700 text-white px-4 py-3"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-400">
                      Email
                    </label>
                    <input
                      placeholder="Enter your email"
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email || ""}
                      onChange={handleChange}
                      className="mt-1 block w-full rounded-md bg-gray-800 border-gray-700 text-white px-4 py-3"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-400">
                      Message
                    </label>
                    <textarea
                      placeholder="Enter your message here"
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message || ""}
                      onChange={handleChange}
                      className="mt-1 block w-full rounded-md bg-gray-800 border-gray-700 text-white px-4 py-3"
                      required
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-6 rounded-md"
                  >
                    Send Message via Outlook
                  </button>
                </form>

              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer with Social Links */}
      <footer className="py-12 bg-gradient-to-t from-gray-900 to-black">
        <div className="container px-4 mx-auto">
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <SocialIcon icon={<Github />} href="https://github.com/genjisaito" label="GitHub" />
          </div>
          <div className="text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} Genji Saito. All rights reserved.</p>
            <ContactEmail />
          </div>
        </div>
      </footer>
    </div>
  )
}

const ProjectCard = ({ title, description, tags, image, site, highlights }) => {
  return (
    <article className="group rounded-3xl border border-white/10 bg-gradient-to-br from-gray-950 via-gray-900 to-black p-6 shadow-2xl shadow-purple-950/20 transition duration-300 hover:-translate-y-1 hover:border-purple-400/50">
      <a href={site} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-2xl border border-white/10 bg-black/40">
        <img src={image} alt={title} className="h-52 w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
      </a>
      <div className="mt-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-purple-200/80">Key Project</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{title}</h3>
        </div>
        <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-purple-100">Featured</span>
      </div>
      <p className="mt-4 text-gray-300/90 leading-relaxed">{description}</p>
      {highlights && highlights.length > 0 && (
        <ul className="mt-4 space-y-2 text-sm text-gray-100/90 list-disc pl-5">
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag, index) => (
          <span key={index} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.25em] text-purple-100">{tag}</span>
        ))}
      </div>
      <div className="mt-6 border-t border-white/10 pt-4">
        <a href={site} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-purple-900/30 transition hover:opacity-95">Open Project</a>
      </div>
    </article>
  );
};

function ContactEmail() {
  return (
    <div className="mt-2">
      <a href="mailto:genjisaito@outlook.com" className="text-purple-400 hover:text-purple-300">
        genjisaito@outlook.com
      </a>
    </div>
  )
}

