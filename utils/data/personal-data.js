// Who you are. Used by the hero, about, contact sections and page metadata.
export const personalData = {
  name: "Lahiru Senevirathne",
  shortName: "LAHIRU",
  designation: "Software Engineer",
  // Shown in the "Who I am?" section.
  description:
    "I'm a software engineer with 6 years of experience building backend services, data pipelines, front-end applications and cloud deployments. I currently work full-stack at LifeLenz on a workforce compliance platform used by major global quick service restaurant brands, writing compliance rules in Java and Drools and shipping features across a Ruby on Rails API, React front ends and a C# time clock application. I'm big on AI-assisted engineering: I use Claude Code and Codex agents every day to deliver faster and more reliably, and I've built a library of custom Claude Code skills for my team. I graduated with First Class Honours in Computer Science and Engineering from the University of Moratuwa, and I'm an AWS Certified Developer and Solutions Architect (Associate).",
  // Quick facts shown beside the description.
  highlights: [
    { value: "6+", label: "Years building software" },
    { value: "1st", label: "Class Honours, CSE" },
    { value: "2×", label: "AWS Associate certified" },
    { value: "20", label: "Custom Claude Code skills" },
  ],
  email: "lahirurc1st@gmail.com",
  phone: "", // left blank on purpose: shown only if filled in
  address: "Adelaide, South Australia",
  github: "https://github.com/LahiruSen",
  linkedIn: "https://www.linkedin.com/in/lahirusenevirathna/",
  medium: "https://medium.com/@lahiru.16",
  // Link to a PDF in public/files/. The "Get Resume" button is hidden while this is empty.
  resume: "",
};
