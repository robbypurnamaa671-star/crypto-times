import {
  Anchor, Award, Bitcoin, Blocks, BookOpen, Boxes, CalendarCheck, CalendarDays, ChartPie, CircleHelp, Code, Coins,
  Flag, FlaskConical, Flame, Footprints, GraduationCap, History, Image, Key, Layers, Library, Lightbulb, Link, ListChecks,
  Milestone, Network, Pickaxe, Repeat, Scale, SearchCheck, Send, Shield, ShieldCheck, Star, Target, TriangleAlert, Trophy,
  Wallet, Waves, type LucideIcon,
} from 'lucide-react';
import type { PathIcon } from '@/types';

export const PATH_ICONS: Record<PathIcon, LucideIcon> = {
  coins: Coins, blocks: Blocks, bitcoin: Bitcoin, wallet: Wallet, shield: Shield, book: BookOpen, code: Code,
  layers: Layers, anchor: Anchor, network: Network, pickaxe: Pickaxe, waves: Waves, repeat: Repeat, image: Image, pie: ChartPie,
};

export const BADGE_ICONS: Record<string, LucideIcon> = {
  footprints: Footprints, 'book-open': BookOpen, library: Library, 'graduation-cap': GraduationCap, flag: Flag,
  milestone: Milestone, 'list-checks': ListChecks, target: Target, trophy: Trophy, flame: Flame,
  'calendar-check': CalendarCheck, 'calendar-days': CalendarDays, flask: FlaskConical, boxes: Boxes,
  'search-check': SearchCheck, star: Star, 'shield-check': ShieldCheck, award: Award,
};

export const SIM_ICONS: Record<string, LucideIcon> = { send: Send, link: Link, pickaxe: Pickaxe, wallet: Wallet, key: Key, scale: Scale };

export const KNOWLEDGE_ICONS: Record<string, LucideIcon> = {
  help: CircleHelp, history: History, lightbulb: Lightbulb, alert: TriangleAlert, shield: ShieldCheck, scale: Scale,
};

export function PathTile({ icon, color, size = 44 }: { icon: PathIcon; color: string; size?: number }) {
  const I = PATH_ICONS[icon];
  return (
    <div className="grid shrink-0 place-items-center rounded-xl" style={{ width: size, height: size, background: `${color}29`, color }}>
      <I className="size-[55%]" aria-hidden />
    </div>
  );
}
