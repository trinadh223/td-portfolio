import { About, Blog, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Trinadh",
  lastName: "Divvela",
  name: `Trinadh Divvela`,
  role: "AI Product Manager & Builder",
  avatar: "/images/avatar.jpg",
  email: "trinadh.divvela@gmail.com",
  location: "Bengaluru, India", // Display location
  timezone: "Asia/Kolkata", // For time display in header
  languages: ["English", "Hindi", "Telugu"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>Updates on AI product building and product management insights</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/trinadhdivvela",
    essential: true,
  },
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/trinadh223",
    essential: true,
  },
  {
    name: "X",
    icon: "x",
    link: "https://x.com/trinadh_divvela",
    essential: true,
  },
  {
    name: "Medium",
    icon: "medium",
    link: "https://medium.com/@trinadhdivvela",
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://instagram.com/trinadh_223",
    essential: false,
  },
  {
    name: "Facebook",
    icon: "facebook",
    link: "https://facebook.com/trinadhdivvela",
    essential: false,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as an ${person.role}`,
  headline: <>Hi, I am Trinadh Divvela</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">AI Product Manager & Co-Founder</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          IIT Kharagpur
        </Text>
      </Row>
    ),
    href: "/work",
  },
  subline: (
    <>
      I build AI-native products end to end — from voice AI agents to execution
      intelligence platforms powered by AI agents and automation.
    </>
  ),
};

const about: About = {
  path: "/",
  label: "Home",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from Bengaluru`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://calendly.com/trinadhdivvela/30min-discussion",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        AI Product Manager and founder with six years of experience building 0-to-1 AI-native B2B SaaS and consumer products and leading digital transformation.
        <br />
        <br />
        Built voice agents and automated end-to-end post-call workflows at Vachas AI, achieving 94% data extraction accuracy. Built AI reporting for engineering teams at Omni AI. Founded Fluxgo and built content pipelines for its intercity carpooling app. The pilot onboarded 150+ members and recorded 30+ completed rides. Led ICICI Bank’s website migration, cut Nearby Offers load time from 12 seconds to 0.8 seconds, and ran a personalization pilot that lifted conversion by 4%. Graduated from IIT Kharagpur.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "Fluxgo",
        timeframe: "Sep 2026 - Dec 2026",
        location: "Bengaluru, India",
        role: "Founder & Product",
        achievements: [
          <>Built Fluxgo from initial problem discovery to a live intercity carpooling pilot in India.</>,
          <>Spoke with users and identified gaps in trust and reliability. Riders were unsure who they would travel with and whether posted rides would go ahead.</>,
          <>Onboarded 150+ members and reached 30+ completed rides. Live on iOS, Android and the web.</>,
          <>Built and ran an AI-assisted content pipeline for scripting, picture generation, review checks, scheduling and cross-posting. Fluxgo content reached 15K+ impressions across multiple channels.</>,
        ],
        images: [],
      },
      {
        company: "Omni AI",
        timeframe: "Nov 2025 - May 2026",
        location: "Bengaluru, India",
        role: "Founder & Product Lead",
        achievements: [
          <>Built an AI-native execution intelligence platform for engineering teams to reduce manual status reporting.</>,
          <>Interviewed 15+ PMs and Tech Leads and found teams spend 3-5 hrs/week compiling status updates. Defined a signals-based product using engineering activity to generate actionable updates.</>,
          <>Built core features for task management, project planning, cycles, productivity tracking, and personal work. Developed AI digests and standups covering progress, priorities, blockers, and risks. Integrated with GitHub and Slack, and planned for Jira and Linear.</>,
          <>Defined MVP success criteria of 10 active teams and a 70%+ digest view rate within four weeks.</>,
        ],
        images: [],
      },
      {
        company: "Vachas AI",
        timeframe: "Jun 2025 - Oct 2025",
        location: "Bengaluru, India",
        role: "Co-Founder & Product Strategy",
        achievements: [
          <>Built a production voice AI platform for outbound NPS surveys, feedback collection and follow-ups.</>,
          <>Designed the STT-LLM-TTS pipeline using Deepgram, GPT-4o/3.5 and Cartesia, achieving sub-1.5 sec response latency for natural conversations.</>,
          <>Achieved 94% structured-data extraction accuracy, reduced API costs by 40% through dynamic LLM routing, and cut false interruption rate from 23% to 8% using Voice Activity Detection.</>,
          <>Integrated Exotel, Pinecone and multiple LLM providers; automated post-call transcription, extraction and report delivery with n8n.</>,
        ],
        images: [],
      },
      {
        company: "ICICI Bank",
        timeframe: "May 2022 - Nov 2024",
        location: "Hyderabad, India",
        role: "Senior Technical Manager",
        achievements: [
          <>Led website migration and digital transformation across multiple banking channels, coordinating product, engineering, business, security, compliance and vendors. Presented progress to CTO weekly; promoted to Senior Technical Manager within 2 years.</>,
          <>Owned the NLI website migration end to end, from requirements and sprint planning through vendor coordination, UAT and production deployment.</>,
          <>Reduced Nearby Offers load time from 12 seconds to 0.8 seconds (15x) through client-side pagination, viewport-based lazy loading and asset optimization.</>,
          <>Owned roadmap and implementation of Adobe Experience Cloud, including Analytics and Target; a credit-card personalization pilot improved conversion by 4%.</>,
          <>Resolved an Adobe Target security conflict with an anonymized identifier approach; coordinated security audits, access governance and SAML-based enterprise SSO.</>,
          <>Built Jira workflows, dashboards and planning/demo rituals that became templates for other projects.</>,
        ],
        images: [],
      },
      {
        company: "Persistent Systems",
        timeframe: "Oct 2020 - May 2022",
        location: "Pune, India (Remote)",
        role: "Software Development Engineer",
        achievements: [
          <>Built Salesforce integrations and workflow features for banking loan-processing systems.</>,
          <>Connected Salesforce with POSIDEX, NSDL, MDM, FICO and CBS to create a unified credit-assessment data flow.</>,
          <>Implemented Aadhaar Vault masking and a consent-management portal to support privacy and audit requirements.</>,
          <>Built Global Search across the loan application system to reduce case retrieval effort for operations teams.</>,
        ],
        images: [],
      },
      {
        company: "Perpule (Acquired by Amazon)",
        timeframe: "May 2019 - Jul 2019",
        location: "Bengaluru, India",
        role: "Software Development Intern",
        achievements: [
          <>Reduced payment transaction latency by 83% through microservice refactoring and optimization.</>,
          <>Built payment microservices using REST APIs, Spring Boot, Cloud SQL and Google App Engine for high-concurrency transaction flows.</>,
          <>Integrated Amazon Pay, Paytm UPI/Auto Debit and PhonePe for reliable transaction routing.</>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Education",
    institutions: [
      {
        name: "Indian Institute of Technology, Kharagpur",
        description: <>B.Tech, Civil Engineering (2016 - 2020)</>,
      },
      {
        name: "Sri Chaitanya Educational Institutions, Vijayawada",
        description: <>Intermediate Education - MPC (2014 - 2016)</>,
      },
      {
        name: "DR. K.K.R's Gowtham Concept School, Tenali",
        description: <>Secondary School Education (2013 - 2014)</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Skills",
    skills: [
      {
        title: "AI Product Building",
        description: (
          <>Hands-on experience shipping AI-native products end to end.</>
        ),
        tags: [
          { name: "Gen AI" },
          { name: "Voice AI Pipelines (STT/LLM/TTS)" },
          { name: "LLM Routing & Cost Optimization" },
          { name: "RAG & Vector DBs (Pinecone)" },
          { name: "n8n Automation" },
          { name: "Claude Code" },
          { name: "Cursor" },
          { name: "AI Summarization" },
          { name: "Prompt Engineering" },
          { name: "MCP" },
          { name: "Evals" },
          { name: "Observability" },
        ],
        images: [],
      },
      {
        title: "Product Skills",
        description: (
          <>Core product management competencies for building user-centric solutions.</>
        ),
        tags: [
          { name: "Product Discovery" },
          { name: "PRD Writing" },
          { name: "Prioritization" },
          { name: "User Interviews" },
          { name: "Product Roadmap" },
          { name: "GTM Planning" },
          { name: "Stakeholder Management" },
          { name: "Agile Project Management" },
          { name: "Data-driven Decision Making" },
          { name: "Product Strategy" },
          { name: "UX Design" },
          { name: "Experimentation & A/B Testing" },
          { name: "Product Analytics" },
        ],
        images: [],
      },
      {
        title: "Technical Skills",
        description: (
          <>Technologies and platforms I work with.</>
        ),
        tags: [
          { name: "SQL" },
          { name: "Adobe Analytics" },
          { name: "Adobe Target" },
          { name: "Adobe Experience Manager" },
          { name: "Salesforce" },
          { name: "API Integration" },
          { name: "Webhooks" },
          { name: "System Architecture" },
          { name: "Data Visualization" },
        ],
        images: [],
      },
      {
        title: "Tools",
        description: (
          <>Design and productivity tools in my workflow.</>
        ),
        tags: [
          { name: "Figma", icon: "figma" },
          { name: "Whimsical" },
          { name: "Miro" },
          { name: "JIRA" },
          { name: "Google Analytics" },
          { name: "Notion" },
          { name: "GitHub" },
          { name: "VS Code" },
        ],
        images: [],
      },
    ],
  },
  achievements: {
    display: true,
    title: "Achievements",
    items: [
      {
        title: <>Launched Fluxgo on the App Store and Google Play as a solo builder in 2026.</>,
      },
      {
        title: <>Received the Bravo Team Award at Persistent Systems</>,
      },
      {
        title: <>Ranked among the top 1% of all students in JEE Advanced 2016.</>,
      },
      {
        title: (
          <>Ranked among the top 0.3% of a million students in JEE Mains Paper-I in 2016.</>
        ),
      },
      {
        title: <>Secured All India Rank of 549 in JEE Mains Paper-II in 2016.</>,
      },
      {
        title: <>Secured State Rank of 296 in AP EAMCET in 2016.</>,
      },
      {
        title: <>Secured State Rank of 234 in TS EAMCET in 2016.</>,
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about AI, product, and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Projects",
  title: `Projects – ${person.name}`,
  description: `AI products and case studies by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/work/projects
  // All projects will be listed on the /home and /work routes
};

export { person, social, newsletter, home, about, blog, work };
