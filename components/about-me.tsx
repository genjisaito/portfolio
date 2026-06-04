"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Calendar, MapPin, Building2 } from "lucide-react"

const timelineData = [
  {
    id: 1,
    company: "Freelance",
    role: "Junior Web Developer",
    period: "2016 – 2018",
    location: "Remote",
    type: "Freelance",
    logo: "/Freelance.png",
    skills: ["React", "ASP.NET", "REST APIs", "MySQL", "RabbitMQ", "AWS"],
    summary: "Worked with startup clients and independent businesses to develop web applications, data-driven platforms, and custom business systems using JavaScript, PHP, MySQL, and cloud hosting solutions.",
    highlights: [
      "Developed and maintained lottery analytics and prediction platform features for AgentLotto.",
      "Built automated data collection pipelines and statistical analysis modules.",
      "Implemented a prediction workflow that reduced manual analysis time by 68%.",
      "Optimized backend database performance, reducing average page response times by 63%.",
      "Increased user engagement by 27% through improved data visualization and dashboard functionality.",
    ],
  },
  {
    id: 2,
    company: "Future Corporation",
    role: "Senior Full Stack & AI Developer",
    period: "2018 – 2024",
    location: "Tokyo, Japan",
    type: "Full-time",
    logo: "/Future%20Corporation.png",
    skills: ["React", "Node.js", "Python", "PostgreSQL", "Docker", "Kubernetes", "AWS", "GitHub Actions", "Demucs", "Deep Learning"],
    summary: "Led a cross-functional team of 6 engineers, including frontend, backend, AI, and DevOps developers, delivering cloud-native applications and AI-powered solutions for domestic and international clients.",
    highlights: [
      "Led a team of 4 engineers responsible for map editor performance, asset management, and platform scalability for Inkarnate.",
      "Engineered a high-performance interactive map editor using React and HTML5 Canvas, enabling real-time drag-and-drop asset placement and multi-layer rendering.",
      "Reduced content creation time by 61% through intelligent asset recommendation systems.",
      "Improved rendering performance by 43% through frontend optimization and cloud-based asset delivery.",
      "Supported platform scalability for over 100,000 monthly active users.",
      "Led a team of 5 engineers responsible for AI inference infrastructure and cloud operations for VocalRemover.org.",
      "Reduced audio processing latency by 57% using GPU-accelerated inference pipelines.",
      "Increased daily processing capacity by 220%.",
      "Reduced cloud processing costs by 29% through infrastructure optimization and workload scheduling improvements.",
    ],
  },
  {
    id: 3,
    company: "LeapMind",
    role: "Senior Full Stack & AI Developer",
    period: "2024 – Present",
    location: "Tokyo, Japan",
    type: "Full-time",
    logo: "/LeapMind.png",
    skills: ["JoyAI-Image", "Python", "Node.js", "React", "TypeScript", "OpenAI API", "RAG", "PostgreSQL", "Docker", "Kubernetes", "AWS", "GitHub Actions"],
    summary: "Providing AI engineering, cloud architecture, and full-stack development services for startups and SaaS businesses worldwide. Specializing in Large Language Models, AI agents, workflow automation, and Retrieval-Augmented Generation systems.",
    highlights: [
      "Customized the JoyAI-Image model for domain-specific image generation by retraining and optimizing it on proprietary datasets for Quibaro.",
      "Optimized inference performance through quantization and model-serving improvements, reducing generation latency by 42%.",
      "Fine-tuned the JoyAI-Image model using LoRA-based training techniques, improving visual consistency by 47% and reducing prompt failure rates by 38%.",
      "Integrated AI image generation with business workflows through REST APIs and event-driven microservices.",
    ],
  },
]

const skillsData = {
  "Programming Languages": [
    { name: "JavaScript", proficiency: 90 },
    { name: "HTML", proficiency: 80 },
    { name: "CSS", proficiency: 80 },
  ],
  Frameworks : [
    { name: "React", proficiency: 95 },
    { name: "Next.js", proficiency: 65 },
    { name: "Vite", proficiency: 90 },
    { name: "Node.js", proficiency: 75 },
    { name: "Express.js", proficiency: 80 },
  ],
  Libraries : [
    { name: "Bootstrap", proficiency: 80 },
    { name: "Material UI", proficiency: 85 },
    { name: "Ant Design", proficiency: 75 },
    { name: "Tailwind CSS", proficiency: 70 },
  ],
  Databases: [
    { name: "MongoDB", proficiency: 80 },
    { name: "Redis", proficiency: 70 },
    { name: "FireStore", proficiency: 80 },
  ],
  Tools: [
    { name: "Github", proficiency: 85 },
    { name: "NPM", proficiency: 85 },
    { name: "Docker", proficiency: 80 },
    { name: "Postman", proficiency: 80 },
    { name: "Stripe", proficiency: 55 },
    { name: "Cloudinary", proficiency: 70 },
    { name: "Firebase", proficiency: 85 },
  ],
  Deployment: [
    { name: "Netlify", proficiency: 80 },
    { name: "Vercel", proficiency: 85 },
    { name: "Railway", proficiency: 75 },
  ],
};


export default function AboutMe() {
  return (
      <section id="about-me" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
              About Me
            </span>
          </h2>
          {/* Profile Section */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-8 mb-16">
            <div className="md:w-1/3">
              <div className="relative w-64 h-64 mx-auto">
                <Image
                  src="/GS.png"
                  alt="Genji Saito portrait"
                  fill
                  className="rounded-lg object-cover shadow-lg"
                />
              </div>
            </div>
            <div className="md:w-2/3">
              <div className="prose prose-invert max-w-none text-center md:text-left">
                {/* Mobile description */}
                <p className="text-lg leading-relaxed md:hidden">
                  I'm Genji Saito, a Full Stack & AI Developer with 10+ years of experience building scalable web applications, cloud systems, and AI-powered solutions.
                </p>
                {/* Desktop description */}
                <div className="hidden md:block">
                  <p className="text-xl mb-4">
                    <strong>Genji Saito</strong>
                  </p>
                  <p className="mb-4">
                    I design and deploy reliable full-stack products, optimize system performance, and integrate Large Language Models and automation into production-ready platforms used by modern teams.
                  </p>
                  <p className="mb-4">
                    My experience spans frontend, backend, DevOps, and AI integrations, with a strong focus on clean architecture, team leadership, and measurable business impact.
                  </p>
                  <p className="mb-4">
                    I am passionate about building products that are elegant, scalable, and practical for real-world customers across global markets.
                  </p>
                  <p>
                    Let's <strong>connect</strong> to build intelligent, high-performance solutions that create real value.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Timeline Section */}
          <div className="mb-20">
            <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
                Experience              </span>
            </h3>
            <div className="relative">
              {/* Vertical Line (only visible on larger screens) */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-purple-500 to-pink-500 hidden md:block"></div>

              {/* Timeline Items */}
              <div className="space-y-8">
                {timelineData.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 relative`}
                  >
                    {/* Content */}
                    <div className="md:w-1/2 p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-gray-950 via-gray-900 to-black shadow-2xl shadow-purple-950/20 transition duration-300 hover:-translate-y-1 hover:border-purple-400/40">
                      <div className="flex flex-col md:flex-row items-center gap-4">
                        <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-purple-500/15 to-pink-500/10 p-1 shadow-lg shadow-purple-900/30 mb-4 md:mb-0 mx-auto md:mx-0">
                          <Image
                            src={item.logo || "/placeholder.svg"}
                            alt={item.company}
                            width={64}
                            height={64}
                            sizes="64px"
                            className="h-full w-full rounded-xl object-contain"
                          />
                        </div>
                        <div className="text-center md:text-left">
                          <p className="text-xs uppercase tracking-[0.35em] text-purple-200/80">Experience</p>
                          <h3 className="text-xl font-bold text-white">{item.role}</h3>
                          <h4 className="text-lg text-purple-400">{item.company}</h4>
                          <div className="flex items-center justify-center md:justify-start gap-2 text-gray-400 mt-1">
                            <Calendar className="w-4 h-4" />
                            <span className="text-sm">{item.period}</span>
                          </div>
                          <div className="flex items-center justify-center md:justify-start gap-2 text-gray-400">
                            <MapPin className="w-4 h-4" />
                            <span className="text-sm">{item.location}</span>
                          </div>
                          <div className="flex items-center justify-center md:justify-start gap-2 text-gray-400">
                            <Building2 className="w-4 h-4" />
                            <span className="text-sm">{item.type}</span>
                          </div>
                        </div>
                      </div>
                      <p className="mt-4 text-sm text-gray-300/90 text-center md:text-left">{item.summary}</p>
                      {item.skills.length > 0 && (
                        <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-4">
                          {item.skills.map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              className="px-3 py-1 text-sm rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 text-purple-300 border border-purple-500/20"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Timeline Point (hidden on mobile) */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full hidden md:block"></div>

                    {/* Timeline Connector (hidden on mobile) */}
                    {index < timelineData.length - 1 && (
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: "100%" }}
                        transition={{ duration: 0.5, delay: (index + 1) * 0.1 }}
                        className="absolute left-1/2 transform -translate-x-1/2 w-0.5 bg-gradient-to-b from-purple-500 to-pink-500 hidden md:block"
                        style={{ top: "100%", height: "100px" }}
                      ></motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
                Skills
              </span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {Object.entries(skillsData).map(([category, skills]) => (
                <div key={category} className="p-6 bg-gray-900/50 rounded-xl backdrop-blur-sm border border-gray-800">
                  <h4 className="text-xl font-bold mb-4 text-purple-400 text-center md:text-left">{category}</h4>
                  {skills.map((skill) => (
                    <SkillBar key={skill.name} name={skill.name} proficiency={skill.proficiency} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function SkillBar({ name, proficiency }: { name: string; proficiency: number }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-gray-300">{name}</span>
        <span className="text-gray-400">{proficiency}%</span>
      </div>
      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${proficiency}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
        />
      </div>
    </div>
  )
}

