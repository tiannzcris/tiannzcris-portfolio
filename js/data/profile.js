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
  status: "Philippines — Open to roles & projects",

  headline:
    "Software developer building web and mobile apps with strong fundamentals.",
  subtext:
    "I build practical web and mobile software across C# (.NET), PHP (Laravel), the MERN stack, and Flutter. Even with AI tools around, I focus on understanding how systems work under the hood—across software engineering, IT networking, and AI.",

  aboutHeading:
    "Strong fundamentals first, practical systems over hype.",
  aboutParagraphs: [
    "I've worked hands-on across multiple stacks—building web systems with Laravel, ASP.NET MVC, and MERN, as well as mobile apps with .NET MAUI and Flutter. Rather than relying on black-box shortcuts, I keep sharpening core fundamentals in HTML, CSS, JavaScript, C#, PHP, and Python.",
    "Alongside software development, I study computer networking to maintain a solid, well-rounded IT foundation—whether working on web and AI engineering projects or hands-on IT infrastructure roles like shipboard IT. I'm open to software roles, IT opportunities, and client collaborations."
  ],

  // Replace with your personal email anytime
  email: "cristianponce628@gmail.com",
  contactHeading: "Have a role or project in mind?",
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
