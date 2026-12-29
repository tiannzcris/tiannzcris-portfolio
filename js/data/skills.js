/*
 * js/data/skills.js
 * ------------------------------------------------------------------
 * DITO MO I-EEDIT ang tech stack / skills mo.
 * Plain text/groups ang gamit (instead of external icon libraries)
 * para hindi mukhang cluttered, walang broken icons, at 1 line lang
 * ang kailangang i-edit kapag may bago kang tool na natutunan.
 */

export const skillGroups = [
  {
    group: "Core & Daily Practice",
    items: ["HTML", "CSS", "JavaScript", "Python", "C#", "PHP"]
  },
  {
    group: "Web & Mobile (Project Experience)",
    items: [
      "ASP.NET MVC",
      ".NET MAUI",
      "Laravel",
      "React & Node.js (MERN)",
      "Flutter",
      "Tailwind CSS",
      "Bootstrap"
    ]
  },
  {
    group: "Databases",
    items: [
      "MySQL",
      "Microsoft SQL Server (MS SQL)",
      "MongoDB",
      "Supabase (PostgreSQL)"
    ]
  },
  {
    group: "IT & Roadmap",
    items: [
      "Networking Basics",
      "Git & GitHub",
      "Vercel Deployment",
      "Software & AI Engineering Fundamentals"
    ]
  }
];

/*
 * Marquee (scrolling icon strip) sa homepage.
 * Para magdagdag o magbawas ng icon, i-edit lang ng 1 line dito.
 * Official SVG logos from Devicon (https://devicon.dev/).
 */
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

export const marqueeTech = [
  { name: "HTML5", icon: `${DEVICON}/html5/html5-original.svg` },
  { name: "CSS3", icon: `${DEVICON}/css3/css3-original.svg` },
  { name: "JavaScript", icon: `${DEVICON}/javascript/javascript-original.svg` },
  { name: "Python", icon: `${DEVICON}/python/python-original.svg` },
  { name: "C#", icon: `${DEVICON}/csharp/csharp-original.svg` },
  { name: ".NET", icon: `${DEVICON}/dotnetcore/dotnetcore-original.svg` },
  { name: "PHP", icon: `${DEVICON}/php/php-original.svg` },
  { name: "Laravel", icon: `${DEVICON}/laravel/laravel-original.svg` },
  { name: "React", icon: `${DEVICON}/react/react-original.svg` },
  { name: "Node.js", icon: `${DEVICON}/nodejs/nodejs-original.svg` },
  { name: "Flutter", icon: `${DEVICON}/flutter/flutter-original.svg` },
  { name: "Tailwind CSS", icon: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
  { name: "Bootstrap", icon: `${DEVICON}/bootstrap/bootstrap-original.svg` },
  { name: "MySQL", icon: `${DEVICON}/mysql/mysql-original.svg` },
  {
    name: "MS SQL",
    icon: `${DEVICON}/microsoftsqlserver/microsoftsqlserver-original.svg`
  },
  { name: "MongoDB", icon: `${DEVICON}/mongodb/mongodb-original.svg` },
  { name: "PostgreSQL", icon: `${DEVICON}/postgresql/postgresql-original.svg` },
  { name: "Supabase", icon: `${DEVICON}/supabase/supabase-original.svg` },
  { name: "Git", icon: `${DEVICON}/git/git-original.svg` }
];
