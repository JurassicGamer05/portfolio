// Update these data objects to personalize the portfolio without changing the UI logic.
window.PORTFOLIO_DATA = {
  projects: [
    {
      id: "montage", category: "professional", label: "Photoshop Montage", title: "Breaking through the fourth dimension",
      image: "assets/images/uni-projects/montage.jpg", year: "2025", stack: ["Photoshop"],
      description: "This montage grew out of a creative challenge to explore Adobe Photoshop's toolset by designing an image that captures my personality and passions. Already comfortable with Photoshop, I used the opportunity to experiment with the Flood2 plugin from FlamingPear.",
      youtube: "", link: ""
    },
    {
      id: "game-idea-teaser", category: "professional", label: "Game Concept Teaser", title: "Outta Hell - Concept Teaser",
      image: "assets/images/uni-projects/outta-hell-cover.png", year: "2025", stack: ["Premiere Pro", "After Effects"],
      description: "A teaser trailer for a game concept developed as part of a university assignment. Created using Adobe Premiere Pro and After Effects, the video captures the concept and atmosphere of Outta Hell, a 3D horror RPG in which a father must navigate a nightmarish world in search of a way back to his daughter from the depths of Hell.",
      youtube: "https://www.youtube.com/shorts/Scm4Cadhv5g", link: ""
    },
    {
      id: "camping-anim", category: "professional", label: "Vector Animation", title: "Camping Animation",
      image: "assets/images/uni-projects/camping-anim.png", year: "2025", stack: ["After Effects", "Illustrator"],
      description: "A short vector animation created as part of a university assignment. The project involved designing and animating a camping scene with a day-night change using Adobe Illustrator and After Effects.",
      youtube: "https://www.youtube.com/watch?v=3vFIyfxa6-o", link: ""
    },
    {
      id: "saber", category: "professional", label: "Logo Animation", title: "Logo Bolt",
      image: "assets/images/uni-projects/logo-anim.png", year: "2026", stack: ["After Effects", "Illustrator"],
      description: "A logo animation created as part of a university assignment. The project involved designing and animating a logo using Adobe Illustrator and After Effects. I used this opportunity to experiment with the Saber plugin.",
      youtube: "https://youtu.be/ewtSCiMTdic", link: ""
    },
    {
      id: "angry-grandma", category: "professional", label: "Game Development", title: "Angry Grandma Simulator",
      image: "assets/images/uni-projects/grandma.png", year: "2025-2026", stack: ["Unity", "C#", "Blender", "Photoshop"],
      description: "Developed as a semester-long team assignment, Angry Grandma Simulator is a humorous third-person Unity game where I pushed my existing engine skills to create the funniest ragdoll physics possible. You guide an elderly lady through a chaotic supermarket to finish her shopping list before crowded aisles fill her Rage Meter and unleash pure chaos - all while avoiding watchful store security. While building another team game was fun, it also taught me that working with people who don't care about what they're creating is exhausting. When I start a project, I put every opportunity I have into it from start to finish.",
      youtube: "", link: "https://student2026.itch.io/angry-grandma-simulator"
    },
    {
      id: "gpse", category: "professional", label: "Game Jam", title: "GPS-E",
      image: "assets/images/uni-projects/gpse.png", year: "2025-2026", stack: ["Unity", "C#", "Blender", "Photoshop"],
      description: "Developed in 36 hours with colleagues during the 2025 Hagenberg Game Jam, GPS-E was my first game jam - an extraordinary, fun experience where I sharpened my 3D Unity development skills. You play as a taxi driver racing to pick up and drop off as many passengers at their desired buildings as possible while guided by GPS-E (Global Positioning System - Eventually), a female AI navigator with a sharp tongue and unapologetically snarky commentary. Though technically helpful, her sarcastic attitude turns every drive into an unpredictable challenge to survive before her guidance lands you in a coffin.",
      youtube: "", link: "https://hagenberg-gamejam.at/2025/gps-e"
    },
    // personal projects
    {
      id: "skull-knight", category: "personal", label: "Game Development", title: "Skull Knight",
      image: "assets/images/personal-projects/skull-knight.jpg", year: "2025 - ONGOING", stack: ["Unity", "C#", "Photoshop"],
      description: "Started as a small year-long project during my time at HTL-Perg, Skull Knight quickly became my personal passion project or like I call it - my baby. This 2D pixel art fantasy game features a variety of exciting mechanics that I implemented myself with heart and soul. Unfortunately, I had to put development on hold due to time constraints. However, I've recently started working on the next major update, which will overhaul most of the game's visuals, the weapon and combat system while introducing a range of new Features including taming, blacksmithing and brewing. A full Steam release as well as an overhaul of the website is also planned for the future, whenever time allows. To my sorrow, the original team members are now busy with their own lifes, so development is currently a one-person effort. While the current release may still reflect my early skills as a developer and come with the occasional bug, I'm still incredibly proud of what we've created. Skull Knight remains a great project that I'm excited to continue developing!",
      youtube: "https://www.youtube.com/watch?v=h1CIIrXzpsM", link: "https://schokobananastudios.github.io/Skull-Knight/"
    },
    {
      id: "toa", category: "personal", label: "Game Development", title: "Tribes Of Areus",
      image: "assets/images/personal-projects/toa-cover.png", year: "ONGOING", stack: ["Unity", "C#", "Illustrator", "Photoshop"],
      description: "What started as an experiment with procedural generation eventually became Tribes of Areus. After spending quite some time working on Skull Knight, I wanted to explore something new. I've always loved collecting randomly generated items and creatures in games, so I decided to experiment with procedural generation myself. The original concept was inspired by the board game 'Catan' and became my first real experience with 3D development. However, I soon ran into a major issue: since the game was intended for mobile devices, the 3D models were too demanding in terms of performance. Eventually, I dumped the entire project. About a year later, I wanted to give the idea another shot – this time in 2D. Since there are already countless mobile games set in medieval fantasy worlds, I decided to go much further back in time: approximately 10.000 years, to the Stone Age. More specifically, the setting combines elements of the Paleolithic, Mesolithic, and Neolithic periods. I also wanted to take procedural generation beyond just creating random assets. This led to the idea of the Recruitment System, inspired by the system featured in 'Middle-Earth: Shadow of War'. The idea is that players can defeat and recruit enemy chieftains to expand their own tribe. Every recruit – as well as every tamed Ice Age creature – brings individual traits and abilities that influence the player's experience. Combined with procedurally generated appearances, this should make every playthrough feel unique. Once again (and sadly), I'm doing this project as a solo developer. Most developers I've met already have their own passion projects, so finding people to join the team hasn't been easy. Time has also been rather limited recently, meaning development is currently on hold, with only smaller improvements and experiments happening occasionally. Nevertheless, I'm really excited to see how far I can push procedural generation and what I can create with these algorithms. Tribes of Areus is still a project I'm very eager to bring to life!",
      youtube: "", link: ""
    },
    {
      id: "schokobanana-studios", category: "personal", label: "Game Development / Website Hosting", title: "Schokobanana-Studios",
      image: "assets/images/personal-projects/schokobananastudios-logo.png", year: "2024 - ONGOING", stack: ["HTML", "CSS", "JavaScript", "GitHub Pages", "Illustrator", "Photoshop", "After Effects"],
      description: "Although this isn't a project itself, I wanted to give it its own place in my Portfolio. During my time at HTL Perg, a few friends and I started developing 'Skull Knight'. At the same time, we wanted to take things a step further and create our own indie game studio. And after a long, philosophical hour (during our lunch break - lol), Schokobanana-Studios was born! Quite some time has passed since that legendary lunch break, and I've continuously worked on improving our online presence. Over the years, I've updated both the studio website and our YouTube channel several times. With the announcement of 'Tribes of Areus' currently planned for 2027, I've decided to give the entire studio brand another makeover. The goal is to create a central homepage that introduces the studio and directs visitors to our individual games. While the original 'Skull Knight' website is still online, I plan to eventually merge it into the new Schokobanana Studios website. I also have a Discord server waiting in the wings, which I'd like to use for future community activities and discussions. Currently, our games are available exclusively on itch.io. However, one of my long-term goals is to release my own games on Steam someday – once I'm truly satisfied with the final results... Schokobanana Studios started as a spontaneous idea between friends, but it's something I'd love to grow into a proper indie game studio someday.",
      youtube: "https://www.youtube.com/@Schokobanana-Studios", link: "https://schokobananastudios.github.io"
    },
  ],
  skills: [
    { id: "ai", eyebrow: "01 / MODERN WORKFLOWS", title: "AI & Workflow Skills", items: ["Prompt Engineering", "LLM Integration", "AI-Assisted Development", "Agentic Coding", "Rapid Prototyping", "Research & Iteration"] },
    { id: "hard", eyebrow: "02 / TECHNICAL", title: "Hard Skills", items: ["C#", "Java", "Photoshop", "Illustrator", "After Effects", "Premiere Pro", "TypeScript", "HTML, CSS & JavaScript", "Unity", "Angular", "React (Basics)", "SQL", "MongoDB (Basics)", "Figma", "Inno Setup (~Pascal Script)"] },
    { id: "soft", eyebrow: "03 / COLLABORATION", title: "Soft Skills", items: ["System Thinking", "Problem Solving", "Communication", "Adaptability", "Teaching & Mentoring", "Team Collaboration", "Self-directed Learning", "Passionate Development"] }
  ],

  career: [
    {
      id: "foundations",
      date: "EARLY YEARS",
      title: "Curiosity & Foundations",
      heading: "Where my curiosity began",
      image: "assets/images/career-placeholder.svg",
      description: "My interest in technology started with a fascination for video games and the worlds behind them. I still remember playing ARK as an 11-year-old and wondering how developers could bring dinosaurs back to life in a game. That curiosity eventually grew into a passion for understanding how software and interactive experiences are created."
    },
    {
      id: "htl",
      date: "2020 – 2025",
      title: "HTL Perg – Diploma",
      heading: "Software Engineering @ HTL Perg",
      image: "assets/images/career-placeholder.svg",
      description: "Coming from a rather creative background, attending HTL Perg was my first real introduction to software engineering. During five years of education, I developed a solid technical foundation, discovered my passion for programming and explored different areas of technology. This period also challenged me in unexpected ways, from navigating the COVID pandemic to experiencing the emergence of AI tools like ChatGPT."
    },
    {
      id: "voestalpine",
      date: "SUMMER 2023",
      title: "Internship @ voestalpine",
      heading: "IT Support & Enterprise IT",
      image: "assets/images/career-placeholder.svg",
      description: "During my internship at voestalpine group-IT, I gained practical experience in an enterprise IT environment. I supported the IT support team, worked with the company's ticketing system and gained insights into internal IT structures, workflows and support processes."
    },
    {
      id: "programmierfabrik",
      date: "SUMMER 2024",
      title: "Internship @ Programmierfabrik",
      heading: "Full-Stack Development & Diploma Project",
      image: "assets/images/career-placeholder.svg",
      description: "As part of my internship at Programmierfabrik GmbH, I worked on the development of an internal management system for employees, company locations and projects. Using .NET and React, I gained hands-on experience in full-stack development and applied the knowledge from my software engineering education to a real-world business application. The project also formed my diploma thesis."
    },
    {
      id: "fh",
      date: "2025 - NOW",
      title: "University of Applied Sciences",
      heading: "Media Technology & Design",
      image: "assets/images/career-placeholder.svg",
      description: "Since 2025, I have been studying Media Technology & Design at the University of Applied Sciences Upper Austria. The programme allows me to combine my technical background with creative thinking while exploring new fields such as interactive media, game development and emerging technologies. I'm excited to learn from inspiring people, collaborate on projects and continue growing as a developer."
    },
    {
      id: "next",
      date: "UP NEXT",
      title: "What's next",
      heading: "More things to build",
      image: "assets/images/career-placeholder.svg",
      description: "Looking ahead to new professional opportunities, internships and collaborative projects. I'm motivated to keep expanding my technical skills, explore new technologies and contribute to meaningful software and game development projects."
    }
  ],

  slides: [
    { image: "assets/images/about/brussels.jpeg", alt: "Me in front of a giant Iguanodon statue in Brussels", caption: "Me in front of the Natural History Museum in Brussels (#Dino-Nerd)" },
    { image: "assets/images/about/project-award.png", alt: "Me presenting Skull Knight at the HTL-Leonding: Project Award", caption: "Me presenting Skull Knight at the HTL-Leonding: Project Award" },
    { image: "assets/images/about/skull-knight-team.png", alt: "The team of Skull Knight posing for a photo posted on the meinbezirk.at website.", caption: "Skull Knight Team - Posing for an article on meinbezirk.at" },
    { image: "assets/images/about/london.png", alt: "Checking out the Big Ben in London", caption: "Checking out the Big Ben in London" },
    { image: "assets/images/about/thecat.png", alt: "David's Cat Fluffy", caption: "The Cat" },
  ]
};
