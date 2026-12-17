import type {
  ExperienceItem,
  ExperienceTrack,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';

export interface InquiryFormInput {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormInput, string>>;
}

export function filterExperiences(
  items: readonly ExperienceItem[],
  track: ExperienceTrack,
): ExperienceItem[] {
  if (track === 'all') {
    return [...items];
  }
  return items.filter((item) => item.track === track);
}

export function filterProjects(
  items: readonly ProjectItem[],
  category: ProjectCategory,
  searchQuery = '',
): ProjectItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return items.filter((project) => {
    const matchesCategory = category === 'all' || project.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableText = [
      project.title,
      project.categoryLabel,
      project.role,
      project.summary,
      ...project.tools,
      ...project.highlights,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function validateInquiryForm(input: InquiryFormInput): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormInput, string>> = {};

  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please include a short message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoUrl(recipient: string, input: InquiryFormInput): string {
  const subject = `[Portfolio Inquiry] ${input.topic.trim() || 'Collaboration'} — ${input.name.trim()}`;
  const bodyLines = [
    `Hi Truc,`,
    '',
    input.message.trim(),
    '',
    `From: ${input.name.trim()} (${input.email.trim()})`,
    `Topic: ${input.topic.trim() || 'General Inquiry'}`,
  ];

  const params = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  });

  return `mailto:${recipient}?${params.toString()}`;
}

export function getExperienceCounts(items: readonly ExperienceItem[]): Record<ExperienceTrack, number> {
  let industry = 0;
  let leadership = 0;

  for (const item of items) {
    if (item.track === 'industry') {
      industry += 1;
    } else if (item.track === 'leadership') {
      leadership += 1;
    }
  }

  return {
    all: items.length,
    industry,
    leadership,
  };
}

export interface ParsedMetricDisplay {
  prefix: string;
  target: number;
  suffix: string;
}

export function parseMetricDisplay(value: string): ParsedMetricDisplay | null {
  const match = value.match(/^([^\d]*?)(\d+)(.*)$/);
  if (!match) {
    return null;
  }

  return {
    prefix: match[1],
    target: Number.parseInt(match[2], 10),
    suffix: match[3],
  };
}

export function formatAnimatedMetric(value: string, progress: number): string {
  const parsed = parseMetricDisplay(value);
  if (!parsed) {
    return value;
  }

  const clamped = Math.max(0, Math.min(1, progress));
  const eased = 1 - Math.pow(1 - clamped, 3);
  const current = Math.round(parsed.target * eased);
  return `${parsed.prefix}${current}${parsed.suffix}`;
}

export function computeScrollProgress(
  scrollY: number,
  scrollHeight: number,
  clientHeight: number,
): number {
  const maxScroll = scrollHeight - clientHeight;
  if (maxScroll <= 0) {
    return 0;
  }

  const ratio = Math.max(0, Math.min(1, scrollY / maxScroll));
  return Math.round(ratio * 100);
}


