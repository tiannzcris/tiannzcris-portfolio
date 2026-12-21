/*
 * js/data/profile.js
 * ------------------------------------------------------------------
 * DITO MO I-EEDIT ang personal info, bio, email, at social links mo.
 * Isang save lang dito, automatic update na sa buong homepage & footer.
 */

export const profile = {
  // Replace with your full name anytime
  name: "Tiannzcris",
  brand: "Tiannzcris",
  location: "Ligao City, Albay, Philippines",
  status: "BSIT Student — Open to internships & projects",

  headline:
    "BSIT student building web and mobile apps while mastering the fundamentals.",
  subtext:
    "I'm a BSIT student at Infotech Development System Colleges. Through coursework and personal builds, I've worked with C# (.NET), PHP (Laravel), the MERN stack, and Flutter. Even with AI tools around, I focus on understanding how things work under the hood—working toward software engineering, IT networking, or AI.",

  aboutHeading:
    "Learning the fundamentals first, building real tools along the way.",
  aboutParagraphs: [
    "In school and personal projects, I've had hands-on experience across different stacks—from web apps using Laravel, ASP.NET MVC, and MERN to mobile apps with .NET MAUI and Flutter. I don't claim to be an expert in all of them yet, so I spend my time sharpening the fundamentals in HTML, CSS, JavaScript, C#, PHP, and Python.",
    "Outside of coding, I'm also studying basic computer networking because I want a well-rounded IT foundation—whether my path leads to software and AI engineering or hands-on IT infrastructure roles like shipboard IT. I'm open to internships, junior roles, and collaborations where I can contribute and keep learning."
  ],

  // Replace with your personal email anytime
  email: "hello@zinitysolutions.dev",
  contactHeading: "Want to connect or talk about a project or internship?",
  contactSubtext:
    "Send an email directly or reach out through my links below. I usually reply within a day.",

  socials: [
    { label: "GitHub", url: "https://github.com/tiannzcris" },
    {
      label: "Facebook Page",
      url: "https://www.facebook.com/profile.php?id=61597403414852&mibextid=ZbWKwL"
    },
    {
      label: "TikTok",
      url: "https://www.tiktok.com/@tiannzinity?_r=1&_t=ZS-9CPAcdfj7PF"
    }
    // Kapag may LinkedIn link ka na, alisin lang ang "//" at ilagay ang URL mo:
    // ,{ label: "LinkedIn", url: "https://www.linkedin.com/in/your-username/" }
  ],

  footerNote: "Built with plain HTML, CSS & JS"
};
