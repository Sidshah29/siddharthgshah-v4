export const home = {
  title: "Siddharth Shah: ML, LLMs and data engineering for finance",
  description:
    "ML, LLMs and data engineering, applied to finance. Co-founder & sole engineer, Complalg. B.S. Information Sciences and Technology, Penn State.",
  issuer: "Penn State · Information Sciences and Technology · McKinsey Forward 2026",
  lede: "ML, LLMs and data engineering, applied to finance.",
  complalg: {
    label: "Building now",
    name: "Complalg",
    role: "Co-founder & sole engineer, Complalg · since September 2025",
    headline: "AI for bank compliance teams: deal email to FINRA filing, every step audited.",
    proofs: [
      { figure: "14+", text: "fields of a FINRA filing auto-filled by the prototype" },
      { figure: "W26", text: "selected for interview by Y Combinator" },
      { figure: "20+", text: "years’ experience: a head of compliance offered to pilot it" },
    ],
  },
  background: {
    heading: "Education and earlier work",
    institution: "Pennsylvania State University, University Park, PA, USA",
    degree:
      "B.S., Information Sciences and Technology; focus areas: Applied Data Sciences and Computer Engineering",
    before:
      "Before Complalg: ML research at Penn State’s ReSense Lab, data pipelines at Matriosh, and three elected terms in student government.",
  },
  writing: {
    heading: "Writing",
    items: [
      {
        kind: "Research note",
        title: "The States That Pay vs. The States That Receive",
        summary: "India’s fiscal transfers between states, measured from public data.",
        href: "/writing/states-that-pay",
        external: false,
      },
      {
        kind: "Essay, PDF",
        title: "Helming nous in the autarkic inner tempest - Into the Wild",
        summary: "Freedom, solitude and obligation in the story of Christopher McCandless.",
        href: "/writing/into-the-wild.pdf",
        external: true,
      },
    ],
  },
  contact: {
    heading: "Work in compliance, AML or AI for finance? Write to me.",
  },
} as const;
