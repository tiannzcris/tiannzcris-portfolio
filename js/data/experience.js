/*
 * js/data/experience.js
 * ------------------------------------------------------------------
 * DITO KA MAGDADAGDAG ng Experience / OJT / Work roles mo.
 *
 * Ilagay ang PINAKABAGO sa pinakataas ng array.
 * I-set ang `current: true` para lumabas ang "Now" badge at accent dot.
 */

export const experiences = [
  {
    role: "Developer",
    organization: "E-LIKAS (in partnership with CSWDO Ligao City)",
    period: "2026 – Present",
    current: true,
    type: "Capstone Project",
    summary:
      "Built and maintain the Ligao City disaster evacuation management system across a public web portal, offline desktop registrar, and Android resident app.",
    link: "https://e-likasligao.online/"
  }

  /*
   * TEMPLATE — copy, uncomment, and paste at the TOP when you start an OJT or job:
   * {
   *   role: "IT Intern",
   *   organization: "Company Name",
   *   period: "Month 2027 – Present",
   *   current: true,
   *   type: "OJT Internship",
   *   summary: "Short, honest description of what you worked on.",
   *   link: "https://company-website.com/" // Optional — remove line if none
   * },
   */
];
