export type Emotion = {
  slug: string;
  prompt: string;
  full: string;
};

export const emotions: Emotion[] = [
  {
    slug: "memory",
    prompt: "what I refuse to forget",
    full: "for the names, the rooms, the small unbearable ordinary things — held close with both hands.",
  },
  {
    slug: "grief",
    prompt: "grief held in colour",
    full: "for the weight that won't go quietly. let it sit on the windowsill and bloom anyway.",
  },
  {
    slug: "past-love",
    prompt: "the love that was",
    full: "for what ended without ending. for the perfume that still arrives uninvited.",
  },
  {
    slug: "survival",
    prompt: "what survived being forgotten",
    full: "for the parts of you that lived through the long quiet. they are tougher than they look.",
  },
  {
    slug: "healing",
    prompt: "wounds that needed tending",
    full: "for the soft work of return. for showing up to your own hurt with a gentle hand.",
  },
  {
    slug: "transformation",
    prompt: "the mud I rose out of",
    full: "for what was made beautiful by where it came from. nothing wasted.",
  },
  {
    slug: "resilience",
    prompt: "the bend that didn't break me",
    full: "for the days you were sure you would, and didn't. for the give that kept you whole.",
  },
  {
    slug: "loneliness",
    prompt: "the company of one",
    full: "for the quiet hours. for a green thing that breathes the same air you do.",
  },
  {
    slug: "anxious",
    prompt: "the mind that won't settle",
    full: "for the racing thoughts. for something to slow your hands down, on purpose.",
  },
  {
    slug: "beginning",
    prompt: "what I'm planting now",
    full: "for the next chapter, still unwritten. for tending, on faith.",
  },
];

export function emotionBySlug(slug: string): Emotion | undefined {
  return emotions.find((e) => e.slug === slug);
}
