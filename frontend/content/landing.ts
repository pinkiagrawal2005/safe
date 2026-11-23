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
    description: "Practice role-based, company-specific and custom interviews with clear post-interview feedback.",
    items: [
      { icon: "role" as const, title: "Role-based interviews", description: "Questions tuned to the role you are targeting, from junior to senior." },
      { icon: "company" as const, title: "Position-based interviews", description: "Practise the exact position and company you want to work for." },
      { icon: "upload" as const, title: "Customised practice", description: "Upload your resume or a job description to tailor every question." },
    ],
  },
  faq: [
    { question: "What is MockInterview AI?", answer: "MockInterview AI is an AI-powered interview practice platform. You set up a mock interview by choosing a target role, interview type and difficulty, then answer questions one at a time. An AI interviewer asks role-aware questions, follows up on your answers, and produces a structured performance report with scores for technical knowledge, problem solving, communication and answer relevance." },
    { question: "Is MockInterview AI only for job interviews?", answer: "No. While job interview preparation is the core use case, the platform also supports communication practice, skill assessments and structured feedback. Beyond individual candidates, MockInterview AI is used as a business solution by colleges for placement preparation and by teams for sales training and interview readiness." },
    { question: "What can I practice on MockInterview AI?", answer: "You can practise technical interviews (data structures, algorithms and language fundamentals), behavioral interviews (past experience, teamwork and conflict resolution), system design interviews (architecture, scalability and trade-offs), and role-specific or company-specific interviews. You can also upload your resume or a job description to tailor every question to your background." },
    { question: "How does MockInterview AI work?", answer: "Start by setting up your interview: pick a target role, interview type and difficulty, and optionally upload a resume or job description. You then move through the interview room one question at a time, typing your answers. When the interview is complete, the platform generates a performance report with an overall score, skill breakdowns, strengths, weak areas and per-question feedback so you know exactly what to work on next." },
    { question: "Who should use MockInterview AI?", answer: "Candidates preparing for technical, behavioral or system design interviews, professionals sharpening their communication and assessment skills, students and recent graduates, and organisations looking for interview readiness solutions. It is also useful for college placement preparation and sales training teams." },
  ],
  useCases: [
    { icon: "briefcase" as const, title: "Job interview", description: "Practise technical, behavioral and system design interviews with an AI interviewer and get clear, structured feedback." },
    { icon: "mic" as const, title: "Communication", description: "Improve how you speak, listen and structure your answers so you feel ready for your next step." },
    { icon: "check" as const, title: "Assessments", description: "Work through multiple-choice and scenario-based skill assessments to find your weak areas before the real interview." },
  ],
  businessSolutions: [
    { icon: "graduation" as const, title: "College placement", description: "Give students realistic mock interviews and detailed feedback to boost placement readiness before real recruiters arrive." },
    { icon: "chart" as const, title: "Sales training", description: "Train sales teams on objection handling, discovery and closing with role-based practice and scored feedback." },
  ],
  resources: [
    { label: "About", href: "#about" },
    { label: "Careers", href: "#careers" },
    { label: "Trust center", href: "#trust" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact us", href: "#contact" },
  ],
  socials: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Threads", href: "#" },
    { label: "YouTube", href: "#" },
  ],
} as const;
