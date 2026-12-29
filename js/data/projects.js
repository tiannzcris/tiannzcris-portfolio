/*
 * js/data/projects.js
 * ------------------------------------------------------------------
 * DITO KA MAGDADAGDAG ng bagong project card sa homepage.
 *
 * Steps pag may bago kang project:
 * 1. Ilagay ang screenshot sa /assets/images/projects/<slug>/preview.png
 * 2. Copy-paste ang commented template sa dulo ng array at palitan ang values.
 * 3. (Optional) Copy /templates/project-template.html → /projects/<slug>.html
 *    para sa detailed case study page.
 */

export const projects = [
  {
    slug: "e-likas",
    featured: true,
    badge: "E",
    title: "E-LIKAS",
    subtitle: "Ligao City Evacuation System",
    status: "Live",
    tag: "Civic",
    year: "2026",
    stack: ["Web Portal", "Leaflet & Protomaps", "Desktop Sync App", "Android APK"],
    summary:
      "Disaster evacuation management system built in partnership with CSWDO Ligao City covering 55 barangays and 72 evacuation centers, with a public map portal, offline desktop registrar, and Android resident app.",
    image: "/assets/images/projects/e-likas/preview.jpg",
    imageAlt:
      "E-LIKAS staff login page showing Ligao City Hall, Albay and CSWDO Ligao City partnership",
    caseStudyUrl: "/projects/e-likas.html",
    liveUrl: "https://e-likasligao.online/"
  },
  {
    slug: "zinity-solutions",
    featured: true,
    badge: "Z",
    title: "Zinity Solutions",
    subtitle: "Web Hub & Dev Services",
    status: "Live",
    tag: "Services",
    year: "2026",
    stack: ["React", "Vite", "Tailwind CSS", "Vercel"],
    summary:
      "A services and developer hub I built for clients needing web or mobile apps, BSIT capstone teams looking for architecture and code reviews, and open-source MIT developer skills on GitHub.",
    image: "/assets/images/projects/zinity-solutions/preview.png",
    imageAlt:
      "Zinity Solutions landing page showcasing web, mobile, and open-source developer tools",
    caseStudyUrl: "/projects/zinity-solutions.html",
    liveUrl: "https://zinity-solutions.vercel.app/",
    repoUrl: "https://github.com/tiannzcris"
  }

  /*
   * TEMPLATE — copy, uncomment, and fill out for a new project:
   * ,{
   *   slug: "my-new-project",
   *   featured: true, // Set to false to show only on /projects
   *   badge: "M",
   *   title: "My New Project",
   *   subtitle: "Short Subtitle",
   *   status: "Live",
   *   tag: "Web App",
   *   year: "2027",
   *   stack: ["HTML", "CSS", "JavaScript"],
   *   summary: "One clear sentence explaining what it does and who uses it.",
   *   image: "/assets/images/projects/my-new-project/preview.png",
   *   imageAlt: "Short description of the screenshot",
   *   caseStudyUrl: "/projects/my-new-project.html",
   *   liveUrl: "https://example.com/",
   *   repoUrl: "https://github.com/tiannzcris/my-new-project"
   * }
   */
];
