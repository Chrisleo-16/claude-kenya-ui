import type { FaqItem } from "./types";

/** TODO(prisma): optional `prisma.faq.findMany()`, or keep as static content. */
export const faqs: FaqItem[] = [
  { id: "f1", category: "General", question: "What is Claude Community Kenya?", answer: "Kenya's independent, volunteer-run Claude developer community. We organise meetups, workshops, and career talks focused on building with Claude across Kenya." },
  { id: "f2", category: "General", question: "Who can join the community?", answer: "Everyone. Whether you are a seasoned developer, a university student, a designer, a founder, or just curious about AI, you are welcome. There are no skill-level requirements." },
  { id: "f3", category: "General", question: "Is it free to join?", answer: "Yes. Joining, events and resources are free, always. We have never charged admission and we do not intend to." },
  { id: "f4", category: "General", question: "What cities do you operate in?", answer: "Nairobi and Mombasa host regular events, and Kisumu is growing. If you are elsewhere, request a chapter and we will help you start one." },
  { id: "f5", category: "General", question: "How is this related to Anthropic?", answer: "CCK is independent and volunteer-run. It is supported through Anthropic's Claude Community Ambassadors program with event funding and API credits, but it is not an Anthropic office and does not speak for Anthropic." },
  { id: "f6", category: "General", question: "How do I get started?", answer: "Join the WhatsApp group, introduce yourself with your city and what you are curious about, then come to the next event. The Learn page has guides for your first prompt." },
  { id: "f7", category: "Events", question: "How often do you host events?", answer: "At least one event per month, alternating between Nairobi and Mombasa. Events include meetups, hands-on workshops, career talks at universities, and hackathons." },
  { id: "f8", category: "Events", question: "How do I register for events?", answer: "Every event has a free registration page on Luma. The link is on the event page and is shared in WhatsApp the moment it goes live." },
  { id: "f9", category: "Events", question: "Can I attend events remotely?", answer: "Most events are in person, because the room is the point. Talks are sometimes streamed, and recaps and reports are always published afterwards." },
  { id: "f10", category: "Events", question: "Can I host or speak at an event?", answer: "Yes, please. Use the Get involved page to apply to speak, volunteer, or pitch an idea." },
  { id: "f11", category: "Technical", question: "What is Claude?", answer: "Claude is an AI assistant built by Anthropic. It is strong at coding, analysis, writing, maths and thoughtful conversation. You can use it through claude.ai, the API, or Claude Code." },
  { id: "f12", category: "Technical", question: "What is Claude Code?", answer: "Claude Code is a command-line tool that lets Claude read, edit and run code in your project, so you can direct real work instead of copying snippets into a chat window." },
  { id: "f13", category: "Technical", question: "Does Claude Code cost money?", answer: "It needs either a Claude subscription or API credits. Hands-on workshops often include credits, so you can try it without paying." },
];
