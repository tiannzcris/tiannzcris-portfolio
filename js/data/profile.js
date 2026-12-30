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
    "I'm Cristian Ponce, a developer building web and mobile applications across the technologies I work with and continue to learn. I focus on strengthening my fundamentals, learning new tools along the way, and exploring software, networking, and AI.",

  aboutHeading: "About me",
  aboutParagraphs: [
    "I enjoy building web and mobile applications and taking the time to understand how things actually work, not just getting them to run. I'm still growing as a developer, and I'm willing to learn more on the job, adapt to new tools and workflows, and take feedback well.",
    "Aside from software development, I'm studying computer networking to build a wider IT background. I'm open to junior developer roles, IT positions, or project collaborations where I can contribute and keep improving."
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

  footerNote: "Built with HTML, CSS & JavaScript"
};
