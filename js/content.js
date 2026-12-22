/* =============================================================================
   CONTENT FILE: the main file you edit.
   -----------------------------------------------------------------------------
   Everything shown on the home page comes from here: your name, intro, links,
   skills, about section, and the list of projects (cards + image carousels).
   The long write-ups live in projects/*.html; the image lists and short
   summaries for each project live here so they are only written once.
   ============================================================================= */

/* ---------- Site-wide info ---------- */
const SITE = {
  name: "Jason Konecnik",
  status: "Seeking a Summer 2027 internship in systems & robotics software",  // leave "" to hide the green pill
  tagline: "I build software for autonomous and robotic systems.",
  intro:
    "Computer science student at Virginia Tech. I work on perception and simulation for a Level 4 " +
    "autonomous vehicle, and on research that tests how well AI can read difficult documents.",

  // Contact / profile links. Leave a value as "" and its button disappears.
  email: "kjason06@vt.edu",
  github: "",                       // e.g. "https://github.com/your-username"
  linkedin: "",                     // e.g. "https://www.linkedin.com/in/your-name"
  resume: "",                       // e.g. "assets/resume.pdf" (put a PDF without your home address/phone there)

  // Top navigation (hrefs are relative to the site root).
  nav: [
    { label: "Projects", href: "index.html#projects" },
    { label: "Skills",   href: "index.html#skills" },
    { label: "About",    href: "index.html#about" },
    { label: "Contact",  href: "index.html#contact" },
  ],

  // While true, yellow "TODO" notes on project pages are visible.
  // Set to false before you publish to hide them all at once.
  showTodos: true,
};

/* ---------- About section ---------- */
const ABOUT = {
  paragraphs: [
    "I'm a computer science student at Virginia Tech, and I like the places where software meets real " +
    "hardware: sensors, simulators, networks, and the bugs that only show up when they all run together.",
    "Outside of project work I taught coding to kids as an instructor at iD Tech, and I enjoy explaining " +
    "technical ideas clearly. That habit carries into how I document my projects.",
  ],
  facts: [
    { label: "Education", value: "B.S. Computer Science, Virginia Tech (Dec 2027)" },
    { label: "Focus",     value: "Autonomous systems, perception, systems software" },
    { label: "Also",      value: "iD Tech instructor · CyberStart America (2023, 2024)" },
  ],
};

/* ---------- Skills (each group becomes a card) ---------- */
const SKILLS = [
  { group: "Languages",           items: ["Python", "C", "C++", "Java", "SQL"] },
  { group: "Robotics & autonomy", items: ["ROS 2", "Perception", "Sensor fusion", "Simulink", "AURELION", "RTMaps", "Control integration"] },
  { group: "Machine learning",    items: ["Deep learning", "LLM reasoning", "OCR / HTR", "CER evaluation"] },
  { group: "Tools",               items: ["Linux", "Git", "Wireshark", "Debugging", "Testing"] },
];

/* ---------- Projects ----------
   Order here = order on the home page. To add a project:
     1. Add an entry below.
     2. Copy projects/_template.html to projects/<id>.html and set data-project="<id>".
     3. Put images in assets/img/<id>/ and list them in `images`.
   Image paths are relative to the site root. */
const PROJECTS = [
  {
    id: "hevt",                                   // must match data-project in the page
    page: "projects/hevt.html",
    kicker: "Autonomous vehicles",
    title: "Sensor Simulation for a Level 4 Autonomous Vehicle",
    role: "Perception & autonomy software, Virginia Tech HEVT",
    dates: "Ongoing",                             // TODO: add start date, e.g. "Aug 2025 – present"
    summary:
      "Building the autonomy stack for a Level 4 Chevrolet Blazer in the EcoCAR competition. I connect " +
      "dSPACE AURELION sensor simulation to Simulink and RTMaps, debug the networking between machines, " +
      "and configure lidar, radar, and camera models for perception testing.",
    tags: ["C++", "Python", "ROS 2", "Simulink", "AURELION", "RTMaps", "V-ESI"],
    links: [],                                    // optional: [{ label: "Team site", href: "https://..." }]
    images: [
      { src: "assets/img/hevt/1.svg", alt: "Placeholder for an AURELION camera view", caption: "AURELION camera output streamed through V-ESI" },
      { src: "assets/img/hevt/2.svg", alt: "Placeholder for a Wireshark capture",     caption: "Packet capture used to find the loopback streaming address" },
      { src: "assets/img/hevt/3.svg", alt: "Placeholder for a Simulink model",        caption: "Simulink model with the AURELION setup block" },
    ],
  },
  {
    id: "ocr",
    page: "projects/ocr.html",
    kicker: "Research",
    title: "LLM-Assisted OCR for Difficult Document Layouts",
    role: "Researcher (Python)",
    dates: "Sep 2025 – May 2026",
    summary:
      "A custom OCR system that pairs deep learning with LLM reasoning to read documents with challenging " +
      "layouts. I wrote the reasoning prompts and tested the system on 100+ document samples; the results " +
      "support a research publication.",
    tags: ["Python", "Deep learning", "LLM reasoning", "OCR", "Evaluation"],
    links: [],
    images: [
      { src: "assets/img/ocr/1.svg", alt: "Placeholder for a document with detected layout regions", caption: "Example document with detected layout regions" },
      { src: "assets/img/ocr/2.svg", alt: "Placeholder for a pipeline diagram",                      caption: "System pipeline: detection, OCR, LLM reasoning" },
      { src: "assets/img/ocr/3.svg", alt: "Placeholder for a results chart",                          caption: "Accuracy comparison across prompt versions" },
    ],
  },
  {
    id: "htr",
    page: "projects/htr.html",
    kicker: "Research",
    title: "Handwritten Text Recognition on Historical Court Records",
    role: "Researcher (Python)",
    dates: "Ongoing",                             // TODO: add dates
    summary:
      "An evaluation of the DTrOCR model on historical handwritten court records. I score its output with " +
      "character error rate across line- and paragraph-level crops, including faded and darkened variants, " +
      "running on a GPU cluster.",
    tags: ["Python", "DTrOCR", "Jupyter", "GPU cluster", "CER"],
    links: [],
    images: [
      { src: "assets/img/htr/1.svg", alt: "Placeholder for a handwritten line crop", caption: "Sample handwritten line crop from a court record" },
      { src: "assets/img/htr/2.svg", alt: "Placeholder for augmented crops",          caption: "Original vs. faded and darkened variants" },
      { src: "assets/img/htr/3.svg", alt: "Placeholder for a CER chart",              caption: "Character error rate by condition" },
    ],
  },
];
