/* The stories: what somebody did with Kaja, told as the sentence it started
   from. The home page shows each as a peek and the full telling is a page.

   A story's pictures are close-ups of the real thing: the message as it was
   typed, and regions of the Kaja window the run left behind. */
export interface Picture {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface Story {
  slug: string;
  /* How it is done, for the line above the title. */
  kind: "With an agent" | "By hand";
  api: string;
  ask: string;
  title: string;
  says: string;
  pictures: { ask: Picture; canvas: Picture; log: Picture };
}

export const stories: Story[] = [
  {
    slug: "learn-an-api",
    kind: "With an agent",
    api: "Linear MCP",
    ask: "Use Kaja to teach me how Linear MCP works",
    title: "Learn an API from your agent",
    says: "The agent connects Linear, writes a lesson as a script and runs it. You read the lesson on the canvas, with every call it made one click away.",
    pictures: {
      ask: { src: "/assets/story-linear-ask.png", width: 506, height: 86, alt: "The message in Claude Code: Use Kaja to teach me how Linear MCP works" },
      canvas: {
        src: "/assets/story-linear-canvas.png",
        width: 1724,
        height: 592,
        alt: "Kaja's canvas with one step of the lesson: a caption, the ListIssues call under it and the table of issues it returned",
      },
      log: {
        src: "/assets/story-linear-log.png",
        width: 1791,
        height: 634,
        alt: "Kaja's log of the four calls the lesson made, the failed one open on the error Linear answered with",
      },
    },
  },
];
