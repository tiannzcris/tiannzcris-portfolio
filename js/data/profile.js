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
  status: "Philippines · Open to work",

  headline: "Web & software developer building practical applications.",
  subtext:
    "I'm Cristian Ponce, a developer building web and mobile applications across the technologies I work with and continue to learn. I focus on writing clear, maintainable code and understanding how systems work end to end, from software and networking to AI.",

  aboutHeading: "About me",
  aboutParagraphs: [
    "I work across web and mobile projects using tools like HTML, CSS, JavaScript, C#, PHP, and Python. I don't claim to know everything yet, so I spend most of my time building real projects and learning how things fit together under the hood.",
    "Outside of writing code, I also study computer networking so I can handle both software development and hands-on IT work. If you have a project, a junior role, or an IT position where I can help, feel free to reach out."
  ],

  email: "cristianponce628@gmail.com",
  contactHeading: "Get in touch",
  contactSubtext:
    "You can email me directly or reach out through any of the links below.",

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

  footerNote: "HTML, CSS & JavaScript"
};
