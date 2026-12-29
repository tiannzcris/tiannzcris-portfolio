/*
 * js/data/profile.js
 * ------------------------------------------------------------------
 * DITO MO I-EEDIT ang personal info, photo, bio, email, at social links mo.
 * Isang save lang dito, automatic update na sa buong homepage & footer.
 */

export const profile = {
  name: "Cristian Ponce",
  brand: "Cristian Ponce",
  handle: "@tiannzcris",
  photo: "/assets/images/profile/cristian-ponce.jpg",
  photoAlt: "Cristian Ponce wearing a black suit and tie",
  photoCaption: "Cristian Ponce · Philippines",
  location: "Philippines",
  status: "Philippines — Open to roles & collaborations",

  headline:
    "Web & software developer building practical applications for real-world use.",
  subtext:
    "I'm Cristian Ponce, a developer working across C# (.NET), PHP (Laravel), the MERN stack, and Flutter. I focus on writing clear, maintainable code and continuously learning how systems work end to end—across software development, IT networking, and AI.",

  aboutHeading: "Behind the code",
  aboutParagraphs: [
    "I've built web and mobile projects across several stacks—including Laravel, ASP.NET MVC, MERN, .NET MAUI, and Flutter. I'm still learning and refining my craft every day, focusing on clean structure and readable code in HTML, CSS, JavaScript, C#, PHP, and Python.",
    "Alongside software development, I'm building my foundation in computer networking so I can stay adaptable across both software/AI engineering and hands-on IT infrastructure roles. I'm open to developer roles, IT opportunities, and meaningful collaborations."
  ],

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
