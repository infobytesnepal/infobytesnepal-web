export type TeamMember = {
  /** URL slug — must be unique. Used for /team/<slug> */
  slug: string;
  name: string;
  /** Job title / designation shown under the name */
  role: string;
  /** Transparent-background portrait PNG. Put new images in /public/assets/team/ */
  image: string;
  /** Short one-line summary used for the profile meta description + card */
  summary: string;
  /** City / area for local SEO, e.g. "Bhaktapur, Nepal" */
  location: string;
  /** Topics the person is known for — used in Person schema (knowsAbout) */
  expertise: string[];
  /** Full bio paragraphs shown on the /team/<slug> profile page */
  bio: string[];
  /** Optional external profiles (LinkedIn, GitHub, etc.) — strengthens Person entity */
  sameAs?: string[];
  /** Optional contact email shown on the profile page */
  email?: string;
};

/**
 * HOW TO ADD A PERSON
 * 1. Drop their cutout PNG (transparent background) in /public/assets/team/
 * 2. Copy one object below, change the fields, give it a unique `slug`.
 * That's it — the About team grid, the /team/<slug> page, the SEO schema,
 * the sitemap and llms.txt all update automatically.
 */
export const team: TeamMember[] = [
  {
    slug: "sugam-dahal",
    name: "Sugam Dahal",
    role: "Implementation & Deployment Lead",
    image: "/assets/about/sugam-dahal.webp",
    summary:
      "Sugam Dahal leads implementation and deployment at Infobytes Nepal, the stage where a finished build has to survive contact with a real office.",
    location: "Bhaktapur, Nepal",
    expertise: [
      "Product Strategy",
      "Custom Software Development",
      "Business Automation",
      "Field Service & Lead Management Software",
      "Web Development",
    ],
    bio: [
      "Sugam runs the part of a project that decides whether it succeeds: getting a finished system into an office where people already have a way of doing things.",
      "That work is less about code than about people. Data has to be migrated and cleaned, staff have to be trained on the screens they will actually use, and someone has to be reachable in the first weeks when a question comes up mid rush. Sugam handles all three, which is why our projects go live in stages rather than in one switch over that nobody is ready for.",
      "He argues for smaller first versions than clients usually ask for. A focused module in real use for a month teaches more about what to build next than any amount of planning, and it lets the team adjust while changes are still cheap.",
      "His view of the job is simple: understand the workflow, keep the scope honest, build cleanly, and improve it once real usage shows where the friction is.",
    ],
    sameAs: [],
  },
  {
    slug: "kapil-aryal",
    name: "Kapil Aryal",
    role: "Mobile Application & PWA Specialist",
    image: "/assets/about/kapil-aryal.webp",
    summary:
      "Kapil Aryal builds the mobile and progressive web apps at Infobytes Nepal, with a particular focus on making them work on ordinary phones and unreliable connections.",
    location: "Bhaktapur, Nepal",
    expertise: [
      "Mobile Application Development",
      "Progressive Web Apps",
      "Offline first and Low bandwidth Design",
      "Business Workflow Systems",
      "Software Product Development",
    ],
    bio: [
      "Kapil builds our mobile and progressive web apps, which in Nepal means designing for the phone and the network people actually have rather than the ones in a demo video.",
      "A lot of his work is offline first. Field service teams lose signal constantly, so the apps behind Serviol store work locally and sync when a connection returns, without the user having to think about it. Getting that right is unglamorous and it is the difference between an app a field team uses and one they abandon in week two.",
      "He also pushes for progressive web apps where they fit. For a lot of Nepali businesses a PWA reaches users on both Android and iOS without a store listing, a review queue, or the cost of maintaining two native builds, and most of the time nobody notices the difference.",
    ],
    sameAs: [],
  },
  {
    slug: "bibek-neupane",
    name: "Bibek Neupane",
    role: "Operations Incharge for Europe",
    image: "/assets/about/bibek-neupane.webp",
    summary:
      "Bibek Neupane is Operations Incharge for the Europe region at Infobytes Nepal, handling client communication and delivery for European projects.",
    location: "Bhaktapur, Nepal",
    expertise: [
      "Client Operations",
      "Project Delivery",
      "Requirement Gathering",
      "Custom Software Development",
      "Web Development",
    ],
    bio: [
      "Bibek looks after our European clients, which mostly means solving the two problems distance creates: a time difference that can turn one question into a lost day, and requirements that get thinner the further they travel.",
      "He works against both by keeping calls in the client's working hours, writing requirements down in a form both sides can check, and reporting progress on a fixed schedule rather than when there is news. Clients abroad rarely mind a delay they were told about. They mind silence.",
    ],
    sameAs: [],
  },
  {
    slug: "kritika-ghimire",
    name: "Kritika Ghimire",
    role: "SEO & Digital Marketing Intern",
    image: "/assets/about/kritika.webp",
    summary:
      "Kritika Ghimire works on SEO and digital marketing at Infobytes Nepal, covering search visibility, content, and the writing that supports both.",
    location: "Bhaktapur, Nepal",
    expertise: [
      "Search Engine Optimization",
      "Content Writing",
      "On Page SEO",
      "Digital Marketing",
      "Keyword Research",
    ],
    bio: [
      "Kritika works on the search side of Infobytes Nepal: keyword research, on page structure, and the content that has to carry both. Much of it is unglamorous (headings in the right order, descriptions that fit before they are truncated, internal links that actually go somewhere useful), and it is the part that decides whether a page is found at all.",
      "She writes for the blog as well as optimising it, which keeps the two jobs in the same pair of hands. A post planned around a real question people search for reads better than one written first and fitted to a keyword afterwards.",
    ],
    sameAs: [],
  },
  {
    slug: "sagar-dhami",
    name: "Sagar Dhami",
    role: "Full Stack Web Developer",
    image: "/assets/about/sagar-dhami.webp",
    summary:
      "Sagar Dhami is a full stack web developer at Infobytes Nepal, building the websites and web applications clients use, from the pages visitors see to the server and database behind them.",
    location: "Bhaktapur, Nepal",
    expertise: [
      "Full Stack Web Development",
      "Website Development",
      "Web Application Development",
      "Front End Development",
      "Back End and API Development",
    ],
    bio: [
      "Sagar works on both halves of the web projects at Infobytes Nepal: the pages and screens people use, and the server, database, and integrations that make them work.",
      "Having one developer across the whole stack keeps a feature in one pair of hands from the form a visitor fills in to the record it creates, which makes problems quicker to trace and fix.",
    ],
    sameAs: [],
  },
  {
    slug: "dibesh-bhandari",
    name: "Dibesh Bhandari",
    role: "Data Analyst",
    image: "/assets/about/dibesh-bhandari.webp",
    summary:
      "Dibesh Bhandari is a data analyst at Infobytes Nepal, turning the records our software and campaigns collect into reports and figures people can act on.",
    location: "Bhaktapur, Nepal",
    expertise: [
      "Data Analysis",
      "Reporting and Dashboards",
      "Data Cleaning and Migration",
      "Business Intelligence",
      "Marketing Analytics",
    ],
    bio: [
      "Dibesh works with the data behind Infobytes Nepal's projects: the records our clients' systems collect and the numbers our marketing work produces.",
      "His job is to make that data usable. That means cleaning it, checking it, and presenting it as reports and figures that answer the questions a business owner actually asks.",
    ],
    sameAs: [],
  },
  {
    slug: "sailesh-duwadi",
    name: "Sailesh Duwadi",
    role: "UI/UX Intern",
    image: "/assets/about/sailesh-duwadi.webp",
    summary:
      "Sailesh Duwadi is a UI/UX intern at Infobytes Nepal, working on the layout and flow of the screens people use in our websites and software.",
    location: "Bhaktapur, Nepal",
    expertise: [
      "User Interface Design",
      "User Experience Design",
      "Wireframing and Prototyping",
      "Responsive Web Design",
      "Design Systems",
    ],
    bio: [
      "Sailesh works on the design side of Infobytes Nepal's websites and software: how a screen is laid out, what a person sees first, and how many steps it takes to finish a task.",
      "The work starts before any code is written. Sketching a screen and walking through it early shows where someone would get stuck, while a change still takes minutes to make.",
    ],
    sameAs: [],
  },
];

export function getTeamMember(slug: string) {
  return team.find((member) => member.slug === slug) || null;
}
