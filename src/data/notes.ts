/**
 * Short posts, shown on the homepage and at /notes/.
 *
 * This is a hand-made snapshot of Bluesky posts (December 23, 2026) so the
 * design has real content; it does not update itself. The plan is to replace it
 * with posts pulled from Bluesky and/or written in this repo. Whatever the
 * source, it needs to produce `Note`s.
 */
export interface Note {
  /** Anchor on /notes/, so each note has a permalink. */
  id: string;
  date: string;
  /**
   * Plain text; line breaks are kept. Leave out the URL when there is a `link`,
   * the card already shows it.
   */
  text: string;
  /** Link card shown under the text. */
  link?: { title: string; url: string };
  /** Set when the note also lives on Bluesky. */
  blueskyUrl?: string;
}

const notes: Note[] = [
  {
    id: '3n5egx2l5zs2n',
    date: '2026-12-23',
    text: 'An interesting take “AI didn’t come for a job title. AI came for a task type, and the task type it came for was translation.”',
    link: {
      title: 'The Anatomy of an AI-Native Org - Ajey Gore',
      url: 'https://ajeygore.in/content/the-anatomy-of-an-ai-native-org',
    },
    blueskyUrl: 'https://bsky.app/profile/hswolff.com/post/3n5egx2l5zs2n',
  },
  {
    id: '3n4oia7spqc2p',
    date: '2026-12-15',
    text: 'These are rules I try to live by as much as possible. Asking the question behind the question to remove the fear ambiguity can bring in.',
    link: {
      title: 'Asking better questions',
      url: 'https://michaelheap.com/asking-better-questions/',
    },
    blueskyUrl: 'https://bsky.app/profile/hswolff.com/post/3n4oia7spqc2p',
  },
  {
    id: '3n4ohsazvos2f',
    date: '2026-12-15',
    text: 'Great analogy - only budget for 80%, not 100%.',
    link: {
      title: '80% is the New Full',
      url: 'https://alifeengineered.substack.com/p/80-is-the-new-full?aid=rec2lW5KeDXy95AJQ',
    },
    blueskyUrl: 'https://bsky.app/profile/hswolff.com/post/3n4ohsazvos2f',
  },
  {
    id: '3n4ohklndhk2n',
    date: '2026-12-15',
    text: 'Great collection of thought focusing questions',
    link: {
      title: 'Seven Phrases I Stole From Staff Engineers',
      url: 'https://louisedeason.substack.com/p/seven-phrases-i-stole-from-staff?aid=recYSiAtXoegqAe0G',
    },
    blueskyUrl: 'https://bsky.app/profile/hswolff.com/post/3n4ohklndhk2n',
  },
  {
    id: '3n4nnn4mzhs2c',
    date: '2026-12-14',
    text: 'Love this!',
    link: {
      title: 'TinyHand: a tiny hand for your Mac',
      url: 'https://tinyhand.app/',
    },
    blueskyUrl: 'https://bsky.app/profile/hswolff.com/post/3n4nnn4mzhs2c',
  },
  {
    id: '3n3b65kwsec2w',
    date: '2026-11-27',
    text: 'I love this and deeply agree.',
    link: {
      title: 'Company Culture = Slack Emoji ÷ √Headcount',
      url: 'https://lia.mg/posts/measuring-company-culture-with-slack-emoji/',
    },
    blueskyUrl: 'https://bsky.app/profile/hswolff.com/post/3n3b65kwsec2w',
  },
  {
    id: '3n2km5crkw22g',
    date: '2026-11-18',
    text: 'Loved this article. Following this advice is such a kindness to those around you on your team.',
    link: {
      title: 'Asking better questions',
      url: 'https://michaelheap.com/asking-better-questions/',
    },
    blueskyUrl: 'https://bsky.app/profile/hswolff.com/post/3n2km5crkw22g',
  },
  {
    id: '3n2alnkaqss2l',
    date: '2026-11-14',
    text: 'What a delightful trip down memory lane',
    link: {
      title: 'The 100 Best Indie Rock Albums of All Time',
      url: 'https://pitchfork.com/story/the-100-best-indie-rock-albums-of-all-time/',
    },
    blueskyUrl: 'https://bsky.app/profile/hswolff.com/post/3n2alnkaqss2l',
  },
  {
    id: '3myfbxtksk22w',
    date: '2026-10-21',
    text: 'Pretty spot on. "estimates aren’t even made by engineers at all"..."Estimates are political tools for non-engineers in the organization"',
    link: {
      title: 'How I estimate work as a staff software engineer',
      url: 'https://www.seangoedecke.com/how-i-estimate-work/',
    },
    blueskyUrl: 'https://bsky.app/profile/hswolff.com/post/3myfbxtksk22w',
  },
  {
    id: '3mxfs7uyeok2u',
    date: '2026-10-09',
    text: 'Great breakdown of when you need to change how you manage',
    link: {
      title: 'Hiring Breakpoints',
      url: 'https://staysaasy.com/hiring-breakpoints/',
    },
    blueskyUrl: 'https://bsky.app/profile/hswolff.com/post/3mxfs7uyeok2u',
  },
  {
    id: '3mwa7mkuqus2k',
    date: '2026-09-24',
    text: 'Sage perspective.\n\n"So perhaps the question isn’t how we get the code reviewed faster. Perhaps it’s why we’re waiting until code review to have all the important conversations in the first place."',
    link: {
      title: "Maybe We Shouldn't Be Reviewing All This Code",
      url: 'https://martinfowler.com/rachels-ramblings/code-review.html?aid=recxZw8lloMmholDe',
    },
    blueskyUrl: 'https://bsky.app/profile/hswolff.com/post/3mwa7mkuqus2k',
  },
  {
    id: '3mwa76ykcus2x',
    date: '2026-09-24',
    text: 'Good advice for prompt engineering. Or context engineering. What is it even called nowadays?',
    link: {
      title: 'Tell agents the why, not just the how',
      url: 'https://www.seangoedecke.com/tell-agents-the-why/?aid=rectYS8jtoQEAQnEs',
    },
    blueskyUrl: 'https://bsky.app/profile/hswolff.com/post/3mwa76ykcus2x',
  },
];

export const getSortedNotes = () =>
  [...notes].sort((a, b) => b.date.localeCompare(a.date));
