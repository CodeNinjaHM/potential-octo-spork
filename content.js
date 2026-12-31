/* Everything you need to edit lives in this file.
   Anything that says "Add your…" or "Project …" is a placeholder.
   *Asterisks* turn words into the italic serif. */
window.SITE = {
  name: "Harini",
  // The two-size title. For a full name use: small: "Harini", big: "Surname".
  // "at" slides the small line right, "size" scales it, so it can clear the tall letters.
  title: { small: "Hi, I’m", big: "Harini", at: 0.55, size: 0.3 },

  statement: "I make things that feel *simple and human,* and stay *easy to use.*",
  role: "Add your role, your city and the kind of work you do.",

  about: {
    lede: "Add one or two sentences about what you make and why it matters to you.",
    body: "Add a short paragraph about how you got here: what you noticed, what stuck with you, and what you like working on now.",
    tabs: [
      { label: "Outside of work", text: "Add a few things you love doing when you’re away from the screen." },
      { label: "Curious about", text: "Add what you’re learning, reading or exploring at the moment." },
    ],
  },

  // Leave url as "" until you have it: the row shows as plain text.
  callUrl: "",
  resumeUrl: "",
  links: [
    { label: "LinkedIn", text: "Add your LinkedIn", url: "" },
    { label: "Email", text: "Add your email", url: "" },            // url: "mailto:you@example.com"
    { label: "GitHub", text: "github.com/CodeNinjaHM", url: "https://github.com/CodeNinjaHM" },
  ],

  /* layout: "feature" (first two full width, then pairs), "tall" (four upright), "pair" (two across)
     image:  optional, e.g. "assets/my-project.jpg". Without it a drawn cover is used.
     Each slug must be unique: it is the project page's address, project.html#slug */
  groups: [
    { title: "Web & Apps", layout: "feature", projects: [
      { slug: "project-one",   title: "Project one",   type: "Type of work", art: "orbit",  colors: ["#F7E6C8", "#2F5BD0", "#E8A93A"] },
      { slug: "project-two",   title: "Project two",   type: "Type of work", art: "tiles",  colors: ["#C93A27", "#1A1715", "#F3D9C4"] },
      { slug: "project-three", title: "Project three", type: "Type of work", art: "sun",    colors: ["#C9CCCF", "#2456C4", "#F6F2EA"] },
      { slug: "project-four",  title: "Project four",  type: "Type of work", art: "hills",  colors: ["#DDE6C6", "#4D6B2C", "#E9B949"] },
    ]},
    { title: "Motion & Video", layout: "tall", projects: [
      { slug: "project-five",  title: "Project five",  type: "Type of work", art: "waves",  colors: ["#EFE7DA", "#B98A3E", "#5B3E1C"] },
      { slug: "project-six",   title: "Project six",   type: "Type of work", art: "orbit",  colors: ["#2B2F33", "#DADFE2", "#D3402B"] },
      { slug: "project-seven", title: "Project seven", type: "Type of work", art: "hills",  colors: ["#8FBCE0", "#4E7F4A", "#FFFFFF"] },
      { slug: "project-eight", title: "Project eight", type: "Type of work", art: "tiles",  colors: ["#3D2A63", "#F08A6B", "#F5DDE4"] },
    ]},
    { title: "Graphics & Branding", layout: "pair", projects: [
      { slug: "project-nine",  title: "Project nine",  type: "Type of work", art: "sun",    colors: ["#9FD0F2", "#F2C53D", "#E5637F"] },
      { slug: "project-ten",   title: "Project ten",   type: "Type of work", art: "waves",  colors: ["#D5202B", "#1F8A3B", "#F7C948"] },
    ]},
  ],
  /* Optional extras for any project's own page:
     summary: "One line on what it is.", body: "A paragraph.", role: "Solo project", year: "2026",
     link: "https://…", images: ["assets/one.jpg", "assets/two.jpg"] */
};
