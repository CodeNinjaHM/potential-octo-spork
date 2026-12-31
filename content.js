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
      { slug: "project-one",   title: "Project one",   type: "Type of work", art: "hills", colors: ["#F8D9AE", "#2F5566", "#F2991F"] },
      { slug: "project-two",   title: "Project two",   type: "Type of work", art: "tiles", colors: ["#1F3D4C", "#F2991F", "#DCE7EA"] },
      { slug: "project-three", title: "Project three", type: "Type of work", art: "waves", colors: ["#DDE7EA", "#5E8496", "#F2991F"] },
      { slug: "project-four",  title: "Project four",  type: "Type of work", art: "orbit", colors: ["#5E6B3A", "#F3E3B8", "#F2B441"] },
    ]},
    { title: "Motion & Video", layout: "tall", projects: [
      { slug: "project-five",  title: "Project five",  type: "Type of work", art: "sun", colors: ["#F4C98F", "#6A3B52", "#FBEBD2"] },
      { slug: "project-six",   title: "Project six",   type: "Type of work", art: "orbit", colors: ["#1B3440", "#A9C3D0", "#F2991F"] },
      { slug: "project-seven", title: "Project seven", type: "Type of work", art: "hills", colors: ["#A9C6DA", "#3E6478", "#FFF3DE"] },
      { slug: "project-eight", title: "Project eight", type: "Type of work", art: "tiles", colors: ["#6A3B52", "#E99A7B", "#F6E1DA"] },
    ]},
    { title: "Graphics & Branding", layout: "pair", projects: [
      { slug: "project-nine",  title: "Project nine",  type: "Type of work", art: "waves", colors: ["#47603F", "#A9B97A", "#F6D48A"] },
      { slug: "project-ten",   title: "Project ten",   type: "Type of work", art: "sun", colors: ["#C5D8E3", "#2F5566", "#F2991F"] },
    ]},
  ],
  /* Optional extras for any project's own page:
     summary: "One line on what it is.", body: "A paragraph.", role: "Solo project", year: "2026",
     link: "https://…", images: ["assets/one.jpg", "assets/two.jpg"] */
};
