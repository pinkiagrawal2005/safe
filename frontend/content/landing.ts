export const landingContent = {
  nav: [
    { label: "Use Cases", href: "#use-cases" },
    { label: "Resources", href: "#resources" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact Us", href: "#contact" },
  ],
  hero: {
    eyebrow: "Built around you",
    titleLead: "Your prep.",
    titleHighlight: "All in one place.",
    subtitle: "Practise, get feedback and feel ready for your next step.",
  },
  floatingCards: {
    resume: {
      title: "Your resume",
      subtitle: "Make your experience count",
      bars: [
        { label: "Skills", value: 82 },
        { label: "Projects", value: 64 },
        { label: "Experience", value: 74 },
      ],
    },
    communication: {
      title: "Communication",
      subtitle: "Speak. Listen. Improve.",
    },
    companies: {
      title: "Your target companies",
      caption: "Practise for the role you want",
      items: ["Google", "Microsoft", "TCS"],
    },
    interview: {
      title: "Interview practice",
      badge: "AI interviewer",
      quote: "Tell me about yourself.",
    },
    skills: {
      title: "Skill assessments",
      options: [
        { key: "A", label: "Try an approach", selected: false },
        { key: "B", label: "Choose the right answer", selected: true },
      ],
    },
    feedback: {
      title: "Clear feedback",
      items: [
        { label: "Good structure", tone: "positive" as const },
        { label: "Add a real example", tone: "improve" as const },
      ],
      caption: "Know what to work on next",
    },
  },
  studio: {
    title: "Job Interview Practice Studio",
    description:
      "Practice role-based, company-specific and custom interviews with clear post-interview feedback.",
    items: [
      {
        icon: "role" as const,
        title: "Role-based interviews",
        description:
          "Questions tuned to the role you are targeting, from junior to senior.",
      },
      {
        icon: "company" as const,
        title: "Position-based interviews",
        description:
          "Practise the exact position and company you want to work for.",
      },
      {
        icon: "upload" as const,
        title: "Customised practice",
        description:
          "Upload your resume or a job description to tailor every question.",
      },
    ],
  },
} as const;

