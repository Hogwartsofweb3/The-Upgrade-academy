export interface CurriculumMonth {
  monthNumber: number; // 1 = January ... 12 = December
  code: string;
  monthName: string;
  shortName: string;
  title: string;
  teaser: string;
  summary: string;
  outcomes: [string, string, string];
  inclusions: string[];
}

export const COHORT_YEAR = 2027;
export const ALWAYS_OPEN_MONTHS = new Set<number>([1]); // Only January is open at launch; Feb–Dec unlock 3 days before each month begins
export const UNLOCK_DAYS_BEFORE_MONTH_END = 3;

export const CURRICULUM_MONTHS: CurriculumMonth[] = [
  {
    monthNumber: 1,
    code: "01",
    monthName: "January",
    shortName: "Jan",
    title: "Write the Vision",
    teaser:
      "Replace vague wishes with a documented, measurable personal blueprint for the next 12 months.",
    summary:
      "Every ordered life begins on paper. In January, we dismantle reactive living and construct a clear, Spirit-led, and practical 12-month vision spanning character, career, finances, and relationships.",
    outcomes: [
      "Draft your personal 12-Month Ordered Life Charter",
      "Identify and eliminate the 3 silent leaks draining your focus",
      "Establish quarterly milestones with honest accountability anchors",
    ],
    inclusions: [
      "Live Zoom Teaching & Interactive Q&A",
      "Monthly Deep-Dive Podcast Session",
      "Recorded Library Access (24–48 hrs post-live)",
      "Discussion & Accountability Prompts",
    ],
  },
  {
    monthNumber: 2,
    code: "02",
    monthName: "February",
    shortName: "Feb",
    title: "The Currency of Time",
    teaser:
      "Master energy, calendar architecture, and ruthless prioritization so your weeks reflect your calling.",
    summary:
      "Time is the one non-renewable currency entrusted equally to every leader. February equips you with practical time-auditing frameworks, deep-work rhythms, and weekly review systems that compound output.",
    outcomes: [
      "Run a 7-day time audit to expose low-yield habits",
      "Design a realistic weekly operating rhythm that protects deep work",
      "Learn principled frameworks for saying 'no' without guilt",
    ],
    inclusions: [
      "Live Zoom Teaching & Interactive Q&A",
      "Monthly Deep-Dive Podcast Session",
      "Recorded Library Access (24–48 hrs post-live)",
      "Discussion & Accountability Prompts",
    ],
  },
  {
    monthNumber: 3,
    code: "03",
    monthName: "March",
    shortName: "Mar",
    title: "The Leverage of Men",
    teaser:
      "Understand how destiny moves through people by building high-trust alliances, honor, and strategic community.",
    summary:
      "No significant assignment is built in isolation. March unpacks the spiritual and practical laws of human leverage: how to discern, honor, serve, and build mutually elevating relationships.",
    outcomes: [
      "Map your core relational ecosystem and key growth gaps",
      "Practice value-first networking rooted in integrity, not manipulation",
      "Cultivate communication habits that earn executive trust",
    ],
    inclusions: [
      "Live Zoom Teaching & Interactive Q&A",
      "Monthly Deep-Dive Podcast Session",
      "Recorded Library Access (24–48 hrs post-live)",
      "Discussion & Accountability Prompts",
    ],
  },
  {
    monthNumber: 4,
    code: "04",
    monthName: "April",
    shortName: "Apr",
    title: "The Business of Order",
    teaser:
      "Build repeatable personal, financial, and operational systems that keep excellence consistent under pressure.",
    summary:
      "Chaos is expensive. April focuses on translating discipline into structure, putting your personal finances, workspace, commitments, and daily workflows into clean, repeatable order.",
    outcomes: [
      "Establish a simple personal financial stewardship & tracking ledger",
      "Create repeatable checklists for your highest-value weekly outputs",
      "Eliminate decision fatigue through structured daily routines",
    ],
    inclusions: [
      "Live Zoom Teaching & Interactive Q&A",
      "Monthly Deep-Dive Podcast Session",
      "Recorded Library Access (24–48 hrs post-live)",
      "Discussion & Accountability Prompts",
    ],
  },
  {
    monthNumber: 5,
    code: "05",
    monthName: "May",
    shortName: "May",
    title: "The Burden of Friendships",
    teaser:
      "Navigate loyalty, boundaries, outgrowing old circles, and carrying the true weight of healthy friendship.",
    summary:
      "Your inner circle quietly sets the ceiling of your character and ambition. May addresses the real tensions of adult friendship: conflict resolution, loyalty, healthy boundaries, and intentional fellowship.",
    outcomes: [
      "Clarify healthy relational boundaries without bitterness",
      "Distinguish between seasonal acquaintances and covenant peers",
      "Build habits of proactive care and honest accountability",
    ],
    inclusions: [
      "Live Zoom Teaching & Interactive Q&A",
      "Monthly Deep-Dive Podcast Session",
      "Recorded Library Access (24–48 hrs post-live)",
      "Discussion & Accountability Prompts",
    ],
  },
  {
    monthNumber: 6,
    code: "06",
    monthName: "June",
    shortName: "Jun",
    title: "Process and the Ministry of Compounding",
    teaser:
      "Stay faithful in the hidden middle where small, unglamorous disciplines multiply into undeniable results.",
    summary:
      "At the midpoint of the year, hype fades and process begins. June teaches you how to honor the uncelebrated seasons of consistency so small daily deposits compound into transformational breakthroughs.",
    outcomes: [
      "Conduct an honest mid-year review against your January blueprint",
      "Install habit-stacking systems that survive low-motivation weeks",
      "Reframe slow seasons as essential capacity-building infrastructure",
    ],
    inclusions: [
      "Live Zoom Teaching & Interactive Q&A",
      "Monthly Deep-Dive Podcast Session",
      "Recorded Library Access (24–48 hrs post-live)",
      "Discussion & Accountability Prompts",
    ],
  },
  {
    monthNumber: 7,
    code: "07",
    monthName: "July",
    shortName: "Jul",
    title: "Relationships and the Distractions of Love",
    teaser:
      "Bring emotional intelligence, discernment, and purpose-alignment into romance, courtship, and family life.",
    summary:
      "Misaligned affection can derail years of focused building. July brings candid, practical wisdom on emotional maturity, discernment in romance, guarding your focus, and building life-giving partnerships.",
    outcomes: [
      "Identify emotional blind spots that sabotage relational clarity",
      "Align romantic choices with long-term values and life assignment",
      "Practice healthy communication and conflict de-escalation",
    ],
    inclusions: [
      "Live Zoom Teaching & Interactive Q&A",
      "Monthly Deep-Dive Podcast Session",
      "Recorded Library Access (24–48 hrs post-live)",
      "Discussion & Accountability Prompts",
    ],
  },
  {
    monthNumber: 8,
    code: "08",
    monthName: "August",
    shortName: "Aug",
    title: "Mentors: Looking Up the Ladder",
    teaser:
      "Learn how to attract, honor, and draw wisdom from seasoned guides who have walked the road ahead.",
    summary:
      "Mentorship compresses decades into years when approached with humility and preparation. August equips you to become a high-capacity mentee who earns access, asks sharper questions, and implements swiftly.",
    outcomes: [
      "Understand the posture and preparation that attract true mentors",
      "Formulate high-signal questions that unlock practical wisdom",
      "Build a personal board of advisors across faith, craft, and life",
    ],
    inclusions: [
      "Live Zoom Teaching & Interactive Q&A",
      "Monthly Deep-Dive Podcast Session",
      "Recorded Library Access (24–48 hrs post-live)",
      "Discussion & Accountability Prompts",
    ],
  },
  {
    monthNumber: 9,
    code: "09",
    monthName: "September",
    shortName: "Sep",
    title: "Rewards: Celebrating Wins and Losses",
    teaser:
      "Develop emotional resilience by honoring milestones with gratitude while extracting gold from setbacks.",
    summary:
      "Maturity is tested equally by victory and failure. September trains you to celebrate progress without complacency and process disappointments without losing conviction or momentum.",
    outcomes: [
      "Build a structured post-mortem ritual for extracting lessons from failure",
      "Practice intentional gratitude and milestone recognition",
      "Strengthen psychological resilience under public or private pressure",
    ],
    inclusions: [
      "Live Zoom Teaching & Interactive Q&A",
      "Monthly Deep-Dive Podcast Session",
      "Recorded Library Access (24–48 hrs post-live)",
      "Discussion & Accountability Prompts",
    ],
  },
  {
    monthNumber: 10,
    code: "10",
    monthName: "October",
    shortName: "Oct",
    title: "Learning How to Learn",
    teaser:
      "Upgrade your cognitive edge by reading deeply, synthesizing knowledge, and converting insight into skill.",
    summary:
      "In a rapidly shifting world, your rate of learning determines your rate of relevance. October gives you practical systems for active reading, note synthesis, deliberate practice, and lifelong intellectual growth.",
    outcomes: [
      "Build a personal knowledge capture and synthesis workflow",
      "Shift from passive content consumption to deliberate skill acquisition",
      "Design a quarterly reading and mastery plan for your craft",
    ],
    inclusions: [
      "Live Zoom Teaching & Interactive Q&A",
      "Monthly Deep-Dive Podcast Session",
      "Recorded Library Access (24–48 hrs post-live)",
      "Discussion & Accountability Prompts",
    ],
  },
  {
    monthNumber: 11,
    code: "11",
    monthName: "November",
    shortName: "Nov",
    title: "Retreats. Rest. Recreation.",
    teaser:
      "Master strategic withdrawal, Sabbath rhythms, and soul renewal so high performance never ends in burnout.",
    summary:
      "Sustainable excellence requires rhythm, not relentless exhaustion. November explores the discipline of intentional retreats, physical renewal, and joyful recreation that keep your spirit sharp for decades.",
    outcomes: [
      "Design a personal quarterly retreat blueprint for silence and reflection",
      "Protect weekly rest boundaries without losing momentum",
      "Reclaim healthy recreation as fuel for creativity and longevity",
    ],
    inclusions: [
      "Live Zoom Teaching & Interactive Q&A",
      "Monthly Deep-Dive Podcast Session",
      "Recorded Library Access (24–48 hrs post-live)",
      "Discussion & Accountability Prompts",
    ],
  },
  {
    monthNumber: 12,
    code: "12",
    monthName: "December",
    shortName: "Dec",
    title: "Reflections: Insight, Hindsight & the Power of Foresight",
    teaser:
      "Close the year with executive clarity, auditing your growth and stepping into the next season upgraded.",
    summary:
      "Unexamined experience rarely produces wisdom. December guides you through a comprehensive annual reflection: harvesting hindsight, sharpening present insight, and casting bold foresight for the years ahead.",
    outcomes: [
      "Complete your Annual Ordered Life Audit across all 6 core values",
      "Document key lessons, breakthroughs, and character shifts",
      "Step into the coming year with an upgraded personal standard",
    ],
    inclusions: [
      "Live Zoom Teaching & Interactive Q&A",
      "Monthly Deep-Dive Podcast Session",
      "Recorded Library Access (24–48 hrs post-live)",
      "Discussion & Accountability Prompts",
    ],
  },
];

export interface MonthAccessState {
  isUnlocked: boolean;
  unlockDate: Date;
  unlockLabel: string;
  daysUntilUnlock: number;
}

/**
 * Progressive Time-Gated Unlock Engine:
 * - January (1) & February (2) are open immediately at launch.
 * - Each subsequent month (March–December) automatically unlocks 3 days
 *   before the end of the previous month in the cohort year.
 */
export function getMonthAccessState(
  monthNumber: number,
  now: Date = new Date()
): MonthAccessState {
  // End of previous month: day 0 of (monthNumber - 1) in 0-indexed JS Date
  // e.g. for March (3), new Date(2027, 2, 0) => Feb 28, 2027
  const endOfPrevMonth = new Date(COHORT_YEAR, monthNumber - 1, 0, 0, 0, 0, 0);
  const unlockDate = new Date(endOfPrevMonth);
  unlockDate.setDate(endOfPrevMonth.getDate() - UNLOCK_DAYS_BEFORE_MONTH_END);

  const isAlwaysOpen = ALWAYS_OPEN_MONTHS.has(monthNumber);
  const isUnlocked = isAlwaysOpen || now.getTime() >= unlockDate.getTime();

  const msPerDay = 1000 * 60 * 60 * 24;
  const daysUntilUnlock = isUnlocked
    ? 0
    : Math.max(1, Math.ceil((unlockDate.getTime() - now.getTime()) / msPerDay));

  const unlockLabel = unlockDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  return {
    isUnlocked,
    unlockDate,
    unlockLabel,
    daysUntilUnlock,
  };
}
