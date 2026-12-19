/* The stories: what somebody did with Kaja, told as the sentence it started
   from. The home page shows each as a peek and the full telling is a page. */
export interface Story {
  slug: string;
  /* How it is done, for the line above the title. */
  kind: "With an agent" | "By hand";
  api: string;
  ask: string;
  title: string;
  says: string;
  beats: string[];
  ready: boolean;
}

export const stories: Story[] = [
  {
    slug: "learn-an-api",
    kind: "With an agent",
    api: "Linear MCP",
    ask: "Use Kaja to teach me how the Linear MCP works.",
    title: "Learn an API from your agent",
    says: "The agent connects Linear, writes a lesson as a script and runs it. You read the lesson on the canvas, with every call it made one click away.",
    beats: ["You ask in one sentence.", "The agent connects the API and writes a lesson.", "You read it on the canvas and check every call."],
    ready: true,
  },
  {
    slug: "find-slow-endpoints",
    kind: "With an agent",
    api: "Any gRPC service",
    ask: "Check every endpoint in this service and show me anything slower than 500 ms.",
    title: "Find the slow endpoints",
    says: "One script calls every method, and the stats say which ones to worry about.",
    beats: [],
    ready: false,
  },
  {
    slug: "first-call",
    kind: "By hand",
    api: "Any OpenAPI document",
    ask: "Connect. Run. Inspect.",
    title: "Make your first call in a minute",
    says: "Paste an address, click a method, and read the request and the response.",
    beats: [],
    ready: false,
  },
];
