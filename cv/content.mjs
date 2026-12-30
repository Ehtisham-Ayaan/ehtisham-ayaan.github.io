// The CV's words. build.mjs makes the PDFs and build-docx.mjs makes the Word files from this one file.
const gh = "https://github.com/Ehtisham-Ayaan";

export const cv = {
  name: "Ehtisham ur Rehman",
  headline: "Software Engineer",
  subtitle: "Backend Engineering | Cloud Infrastructure | Enterprise Integration | Security",
  contact: [
    { icon: "mail", label: "Email", text: "ehtisham.se.web@gmail.com", href: "mailto:ehtisham.se.web@gmail.com" },
    { icon: "globe", label: "Portfolio", text: "ehtisham-ayaan.github.io", href: "https://ehtisham-ayaan.github.io/" },
    { icon: "phone", label: "Phone", text: "+92 309 4807551" },
    { icon: "github", label: "GitHub", text: "github.com/Ehtisham-Ayaan", href: gh },
    { icon: "map-pin", label: "Location", text: "Pakistan" },
    { icon: "linkedin", label: "LinkedIn", text: "in/ehtisham-ur-rehman-a691b428", full: "linkedin.com/in/ehtisham-ur-rehman-a691b428", href: "https://www.linkedin.com/in/ehtisham-ur-rehman-a691b428/" },
  ],
  summary: "Software Engineer with 6 years of experience building backend systems, distributed applications, cloud-connected platforms and enterprise integrations. Experienced in TypeScript, Node.js, NestJS, Ruby on Rails, PostgreSQL, MuleSoft and cloud infrastructure. Currently pursuing an MS in Information Security, with research interests in API security, infrastructure protection, industrial IoT and secure AI systems. Experienced in technical leadership, mentoring, troubleshooting and delivering production systems.",
  jobs: [
    {
      company: "Fantech Labs", title: "Software Engineer", when: "September 2023 – Present",
      points: [
        "Lead enterprise integration development, coordinating technical delivery, production releases, incident troubleshooting and documentation.",
        "Develop MuleSoft APIs and integrations connecting Salesforce, Procore, Notion, Asana and Slack, including bidirectional synchronization and reconciliation.",
        "Implement asynchronous workflows using Google Cloud Pub/Sub, OAuth 2.0 and Workload Identity Federation.",
        "Coordinate cross-system troubleshooting, release management and technical knowledge transfer.",
      ],
      projects: [
        { name: "TNT", kind: "Enterprise Integration", points: [
          "Delivered Salesforce–Procore integration links and developed integrations across multiple enterprise platforms.",
          "Built synchronization and reconciliation workflows to maintain data consistency.",
        ] },
        { name: "Geviti", kind: "Healthcare Platform", points: [
          "Contributed to the backend of a platform serving more than 10,000 users, on infrastructure designed for a capacity of about one million requests.",
          "Reduced background task processing time by 40% through Redis-based queue optimization.",
          "Integrated healthcare providers and laboratory systems, including HL7, Healthie and Medplum.",
        ] },
      ],
    },
    {
      company: "Stack 360", title: "Software Engineer", when: "December 2021 – September 2023",
      points: [
        "Optimized backend architecture and database queries.",
        "Mentored junior engineers and contributed to technical development.",
        "Received the Deep Coder Award for resolving complex engineering challenges.",
      ],
      projects: [
        { name: "mSuite", line: "Full-stack development using Ruby on Rails, Vue.js, Sidekiq and Action Cable." },
        { name: "LawSpaceMatch", line: "Upgraded Rails 4 to Rails 6 and modernized Stripe payments." },
        { name: "Cinekit", line: "Improved rental transaction data models using Ruby on Rails." },
      ],
    },
    { company: "Blank Slate Technologies", title: "Frontend Developer", when: "1 year", points: ["Developed web frontends using React and PHP."] },
    { company: "Qamar Associates", title: "PHP Developer", when: "", points: ["Developed web applications using PHP."] },
  ],
  teaching: {
    intro: "Experienced in teaching and explaining technical concepts, covering software development, GitHub, cloud infrastructure, security and practical IT training.",
    items: [
      { name: "Devbeings", text: "Technical training sessions." },
      { name: "Blank Slate Bootcamp", text: "Instructor, software development training." },
      { name: "Fantech Labs and Stack 360", text: "Employee workshops, technical training and knowledge sharing." },
    ],
  },
  research: [
    { name: "API-Sentinel", status: "Manuscript submitted", link: { text: "Repository", href: `${gh}/api-sentinel` },
      text: "Detects anomalies in API traffic with NLP and deep learning. It learns from normal requests only, and a rule layer covers authorization attacks. Manuscript submitted to PJEAS in August 2026; results are experimental." },
    { name: "APIFormer", status: "Research code", link: { text: "Repository", href: `${gh}/apiformer` },
      text: "Represents API requests through grammar and hierarchical encoding, so models read their structure rather than flat text." },
    { name: "Secure AI Commands for Industrial IoT", status: "Research proposal",
      text: "Proposal on the safe execution of AI-generated industrial commands in a hybrid cloud-edge architecture." },
    { name: "Industrial Security Lab", status: "Ongoing learning",
      text: "Self-directed study of industrial IoT architecture, network monitoring, secure command execution and anomaly detection." },
  ],
  product: {
    name: "Vosell", kind: "Independent product development", link: { text: "Tool model", href: `${gh}/agent-rose-tool-model` },
    text: "Developed an Android AI assistant with integrated POS capabilities. Explores lightweight on-device inference, tool-calling architectures and AI-assisted business workflows. Implements action validation and user confirmation before executing AI-generated commands. Currently in closed testing.",
  },
  skills: [
    ["Backend Engineering", "TypeScript, Node.js, NestJS, Ruby on Rails, Python, PHP, REST APIs, GraphQL, BullMQ, Sidekiq, Distributed Systems, Microservices"],
    ["Databases", "PostgreSQL, MySQL, Redis, Drizzle ORM"],
    ["Cloud and Infrastructure", "AWS, Amazon S3, Google Cloud Platform, Google Cloud Pub/Sub, Docker, Linux, CI/CD, Datadog, Cloud Architecture"],
    ["Enterprise Integration", "MuleSoft, Salesforce, Procore, Asana, Notion, Slack, Stripe, Healthie, Medplum, HL7"],
    ["Frontend", "JavaScript, React, Vue.js"],
    ["Security", "API Security, Application Security, OAuth 2.0, Authentication and Authorization, Cloud IAM, Network Security, Secure System Design"],
    ["Research", "API Anomaly Detection, Industrial IoT Security, AI Security"],
  ],
  learning: { note: "Study and lab work, not production experience", text: "OT/ICS, Industrial IoT, MQTT, OPC UA, Modbus TCP, AI Security, Industrial Anomaly Detection, Security Monitoring, Infrastructure Hardening" },
  education: [
    { name: "MS Information Security", school: "University of Management and Technology, Lahore", when: "January 2026 – Present" },
    { name: "BS Computer Science", school: "The University of Lahore", when: "2017 – 2021" },
  ],
  recognition: { name: "Deep Coder Award", text: "Stack 360, Lahore, 2023" },
};
