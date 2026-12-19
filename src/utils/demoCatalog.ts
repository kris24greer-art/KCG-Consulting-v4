import type { DemoItem } from '../data/demos';

export type DemoTierFilter = 'all' | '1' | '2' | '3';

export interface CategoryPill {
  label: string;
  count: number;
}

export const TIER_FILTER_OPTIONS: readonly {
  value: DemoTierFilter;
  label: string;
}[] = [
  { value: 'all', label: 'All Tiers' },
  { value: '1', label: 'Tier 1' },
  { value: '2', label: 'Tier 2' },
  { value: '3', label: 'Tier 3' },
];

export function matchesTierFilter(
  demo: DemoItem,
  tierFilter: DemoTierFilter,
): boolean {
  if (tierFilter === 'all') return true;
  if (tierFilter === '1') return demo.tier === 'Tier 1 Essential';
  if (tierFilter === '2') return demo.tier === 'Tier 2 Growth';
  return demo.tier === 'Tier 3 Authority';
}

export function getCategoryPills(demos: readonly DemoItem[]): CategoryPill[] {
  const counts = new Map<string, number>();
  for (const demo of demos) {
    counts.set(demo.category, (counts.get(demo.category) ?? 0) + 1);
  }

  return [
    { label: 'All', count: demos.length },
    ...Array.from(counts.entries()).map(([label, count]) => ({ label, count })),
  ];
}

export function filterDemos(
  demos: readonly DemoItem[],
  field: string,
  tierFilter: DemoTierFilter = 'all',
): DemoItem[] {
  return demos.filter((demo) => {
    const fieldMatches = !field || field === 'All' || demo.category === field;
    return fieldMatches && matchesTierFilter(demo, tierFilter);
  });
}

export function getFeaturedDemos(
  demos: readonly DemoItem[],
  limit = 3,
): DemoItem[] {
  const featured = demos.filter((demo) => demo.featured);
  if (featured.length >= limit) {
    return featured.slice(0, limit);
  }
  const remainder = demos.filter((demo) => !demo.featured);
  return [...featured, ...remainder].slice(0, limit);
}

export function getAdjacentDemoId(
  demos: readonly DemoItem[],
  currentId: string,
  direction: 'prev' | 'next',
): string | null {
  if (demos.length === 0) return null;
  const currentIdx = demos.findIndex((demo) => demo.id === currentId);
  if (currentIdx === -1) return demos[0].id;
  const offset = direction === 'next' ? 1 : -1;
  const nextIdx = (currentIdx + offset + demos.length) % demos.length;
  return demos[nextIdx].id;
}

export function isDemosRoute(loc: { pathname: string; hash: string }): boolean {
  const cleanHash = loc.hash.replace(/^#/, '').replace(/\/+$/, '');
  const cleanPath = loc.pathname.replace(/\/+$/, '');
  return cleanHash === '/demos' || cleanPath === '/demos';
}
