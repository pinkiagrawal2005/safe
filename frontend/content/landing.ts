export const landingContent = {

nav: [
  { label: "Home", href: "/#use-cases" },
  { label: "Practice", href: "/#resources" },
  { label: "Features", href: "/#features" },
  { label: "FAQ", href: "/#faq" },
  { label: "Log in", href: "/login" },
  { label: "Sign up", href: "/signup" },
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
  
  features: {
  title: "Everything you need to crack your next interview",
  description:
    "One platform for smarter interview preparation.",
  items: [
    {
      title: "AI Mock Interviews",
      description:
        "Practice with an AI interviewer in a realistic environment.",
      icon: "brain",
    },
    {
      title: "Resume Analysis",
      description:
        "Get insights into your resume and identify improvement areas.",
      icon: "file",
    },
    {
      title: "Voice Practice",
      description:
        "Improve your confidence and communication through speaking practice.",
      icon: "mic",
    },
    {
      title: "Performance Reports",
      description:
        "Understand your strengths and track areas that need improvement.",
      icon: "chart",
    },
  ],
},

  faq: {
    title: "Frequently Asked Questions",
    description: "Everything you need to know about MockInterview AI.",
    items: [
      {
        question: "What is MockInterview AI?",
        answer: "It is an AI-powered platform designed to help you practise interviews and improve your performance.",
      },
      {
        question: "Can I practise company-specific interviews?",
        answer: "Yes, you can prepare for interviews based on your target company and role.",
      },
      {
        question: "Can I upload my resume?",
        answer: "Yes, you can use your resume to personalize your interview preparation.",
      },
      {
        question: "Will I get feedback after an interview?",
        answer: "Yes, the platform provides structured feedback to help you identify areas for improvement.",
      },
    ],
  },

} as const;

