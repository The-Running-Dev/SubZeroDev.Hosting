// The hosted tools. Public facts only: no admin addresses, versions or configuration.
export const tools = [
  {
    id: "monitoring", tab: "Monitoring", name: "Uptime Kuma", title: "Monitoring",
    line: "Watches that the sites and containers are up.",
    does: [
      "Checks containers and services every minute, static sites every five.",
      "Retries before raising an alarm.",
      "Warns before a certificate expires.",
      "Sends alerts into the workflow automation, and asks Docker Watchdog for a restart.",
    ],
    open: "Sign-in only.",
    links: [["Uptime Kuma, the project", "https://github.com/louislam/uptime-kuma"], ["Docker Watchdog", "https://docker-watchdog.subzerodev.com/"]],
  },
  {
    id: "git", tab: "Git", name: "Gitea", title: "Git Hosting",
    line: "Private Git repositories with their own build runner.",
    does: [
      "Holds repositories that stay private; nobody can register an account.",
      "Runs build workflows written in the GitHub Actions format.",
      "Stores large files with Git LFS.",
    ],
    open: "Sign-in only.",
    links: [["Gitea, the project", "https://about.gitea.com/"]],
  },
  {
    id: "containers", tab: "Containers", name: "Portainer", title: "Containers",
    line: "Runs each application as a stack built from its Compose file.",
    does: [
      "Keeps one stack per application, so one can change without touching the others.",
      "Takes a new release from an application's own build, where it has one, and waits until it reports healthy.",
      "Has its stacks described in files and applied with OpenTofu.",
    ],
    open: "Sign-in only.",
    links: [["Portainer, the project", "https://www.portainer.io/"]],
  },
  {
    id: "chat", tab: "Chat", name: "Chatwoot", title: "Chat",
    line: "The live chat on SubZeroDev.com.",
    does: [
      "Opens in a panel on the site; replies come from a person.",
      "Notifies a phone and sends email when a message arrives.",
      "Keeps your name, email address and messages on SubZeroDev's server until they are deleted. It also records your browser and IP address.",
      "Sends email through a mail provider, and phone notifications through Chatwoot's push service with your name and the start of your message.",
    ],
    open: "Anyone can write in from the site. Reading the messages needs a sign-in.",
    links: [["Start a chat", "https://subzerodev.com/contact/"], ["Chatwoot, the project", "https://www.chatwoot.com/"]],
  },
  {
    id: "notes", tab: "Notes", name: "Notes", title: "Notes", heading: "Notes",
    line: "A searchable record of decisions and investigations from AI coding sessions.",
    does: [
      "Saves each session as three things: the original conversation, a write-up and a short brief.",
      "Checks every new note for broken links and secrets before it is merged.",
      "Publishes to a private site with search and a list of open work.",
    ],
    open: "Sign-in only. The notes are private, so none is shown here.",
    links: [["Docs-Template, which builds the site", "https://github.com/The-Running-Dev/Docs-Template"]],
  },
];
