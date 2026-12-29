/*
 * js/data/certificates.js
 * ------------------------------------------------------------------
 * DITO KA MAGDADAGDAG ng bagong certificate / award / seminar.
 *
 * Steps pag may bago kang certificate:
 * 1. Ilagay ang image sa /assets/images/certificates/<file-name>.jpg
 * 2. Copy-paste ang commented template sa dulo ng array at palitan ang values.
 */

export const certificates = [
  {
    id: "web-dev-champion-2025",
    title: "Champion — Web Development Competition",
    year: "2025",
    date: "April 23, 2025",
    type: "Certificate of Recognition",
    issuer:
      "Infotech Development Systems Colleges, Inc. — College of Information Technology",
    details:
      "Awarded Champion during IT Days 2025 (Theme: 3Cs: Cybersecurity, Community, and Camaraderie).",
    image: "/assets/images/certificates/web-dev-champion-2025.jpg"
  },
  {
    id: "devcon-sui-codecamp-2026",
    title: "DEVCON Legazpi × Sui Code Camp",
    year: "2026",
    date: "July 30, 2026",
    type: "Certificate of Completion",
    issuer:
      "DEVCON Legazpi, Sui & Infotech Development Systems Colleges, Inc.",
    details:
      "Completed hands-on code camp focused on software development and blockchain technology.",
    image: "/assets/images/certificates/devcon-sui-codecamp-2026.jpg"
  },
  {
    id: "image-editing-3rd-2026",
    title: "3rd Place — Image Editing Competition",
    year: "2026",
    date: "April 6, 2026",
    type: "Certificate of Recognition",
    issuer: "Infotech Development Systems Colleges, Inc. — CITO",
    details:
      "3rd Place recognition during IT Days 2026 (Theme: LEVEL IT UP: Advancing Knowledge, Competence and Collaboration).",
    image: "/assets/images/certificates/image-editing-3rd-2026.jpg"
  },
  {
    id: "cloud-computing-seminar-2024",
    title: "Cloud Computing & Web Services Seminar",
    year: "2024",
    date: "November 13, 2024",
    type: "Certificate of Participation",
    issuer: "Infotech Development Systems Colleges, Inc. & PSITE Region V",
    details:
      "IT Seminar on Future of Cloud Computing: Exploring Emerging Trends and Spearheading the Future of Web Services.",
    image: "/assets/images/certificates/cloud-computing-seminar-2024.jpg"
  },
  {
    id: "animation-appdev-seminar-2024",
    title: "Animation & Application Development Seminar",
    year: "2024",
    date: "November 13, 2024",
    type: "Certificate of Participation",
    issuer: "Infotech Development Systems Colleges, Inc. — IT Department",
    details:
      "IT Seminar covering Animation & Application Development Best Practices Tools and Character Animation & Motion Capture.",
    image: "/assets/images/certificates/animation-appdev-seminar-2024.jpg"
  }

  /*
   * TEMPLATE — copy, uncomment, and fill out for a new certificate:
   * ,{
   *   id: "new-certificate-2027",
   *   title: "Certificate Title",
   *   year: "2027",
   *   date: "Month Day, 2027",
   *   type: "Certificate of Completion",
   *   issuer: "Organization Name",
   *   details: "Short description of the seminar, course, or award.",
   *   image: "/assets/images/certificates/new-certificate-2027.jpg"
   * }
   */
];
