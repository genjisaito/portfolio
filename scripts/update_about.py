from pathlib import Path
import re

p = Path(r"E:\my portfolio\Next.js-Portfolio\components\about-me.tsx")
t = p.read_text(encoding="utf-8")

t = re.sub(r'src="data:image/jpeg;base64,[^"]+"', 'src="/Genji.png"', t)
t = t.replace('                  alt="Genji Saito"\n', '                  alt="Genji Saito portrait"\n')

t = t.replace(
    "                  Full Stack Developer 💻 with a passion for crafting seamless user experiences and robust backend solutions. Let's build the future together! 🚀\n",
    "                  I'm Genji Saito, a Full Stack & AI Developer with 10+ years of experience building scalable web applications, cloud systems, and AI-powered solutions.\n",
)
t = t.replace(
    "                    🚀 <strong>Hey, I'm Genji Saito!</strong>\n",
    "                    <strong>Genji Saito</strong>\n",
)
t = t.replace(
    "                    A <strong>Full Stack Developer 💻</strong> with a knack for transforming complex problems into elegant solutions. With expertise in both front-end and back-end technologies, I specialize in creating applications that are as visually appealing as they are functional.\n",
    "                    I design and deploy reliable full-stack products, optimize system performance, and integrate Large Language Models and automation into production-ready platforms used by modern teams.\n",
)
t = t.replace(
    "                    My journey in development has equipped me with a diverse skill set, allowing me to adapt and thrive in various project environments. I am committed to continuous learning and staying updated with the latest industry trends to deliver cutting-edge solutions.\n",
    "                    My experience spans frontend, backend, DevOps, and AI integrations, with a strong focus on clean architecture, team leadership, and measurable business impact.\n",
)
t = t.replace(
    "                    When I'm not coding, I enjoy exploring new technologies, contributing to open-source projects, and sharing knowledge with the developer community.\n",
    "                    I am passionate about building products that are elegant, scalable, and practical for real-world customers across global markets.\n",
)
t = t.replace(
    "                    Let's <strong>connect and collaborate</strong> to build innovative solutions that make a difference! 🚀\n",
    "                    Let's <strong>connect</strong> to build intelligent, high-performance solutions that create real value.\n",
)

p.write_text(t, encoding="utf-8")
print("Updated about-me.tsx")
