// Incrementally — component props. Documentation for the api/ cards; not type-checked.
import type { ReactNode, MouseEvent, ChangeEvent } from "react";

export type IconName = "check" | "arrow" | "arrow-left" | "chevron" | "plus" | "phone" | "calendar" | "clock" | "bolt" | "play" | "alert" | "shield" | "pound" | "video";

export interface ButtonProps {
  /** primary = signal fill (one per view). secondary = outlined. ghost = text only. */
  variant?: "primary" | "secondary" | "ghost";
  /** lg (56px) is the default and the only size for the main conversion action on mobile. */
  size?: "lg" | "md" | "sm";
  /** Full width. Every primary button on mobile is full width. */
  full?: boolean;
  /** Trailing icon, usually "arrow" on forward actions. */
  icon?: IconName;
  iconLeft?: IconName;
  /** Renders an <a> instead of a <button>. */
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  /** Replaces the label with a spinner and sets aria-busy. */
  loading?: boolean;
  onClick?: (e: MouseEvent) => void;
  children: ReactNode;
  className?: string; /** A primary button plays one light sweep the first time it enters the viewport. Default true. */ shine?: boolean; }

export interface WordmarkProps { href?: string; size?: "md" | "lg"; /** Hide the square-i mark and show the name alone. */ mark?: boolean; className?: string; }
export interface MarkProps { size?: number; /** Paint the square in ground, as the favicon does, for use over imagery. */ filled?: boolean; className?: string; }
export interface IconProps { name: IconName; size?: number; strokeWidth?: number; className?: string; }
export interface EyebrowProps { children: ReactNode; tone?: "muted" | "signal"; /** Adds the pulsing live dot. */ live?: boolean; className?: string; }
export interface PillProps { children: ReactNode; tone?: "neutral" | "signal" | "solid" | "danger"; icon?: IconName; /** Mono uppercase, for markers such as "Example". */ mono?: boolean; className?: string; }
export interface StatProps { value: string; label?: string; note?: string; tone?: "signal" | "ink"; className?: string; }

export interface TextFieldProps {
  name: string; label: string; type?: "text" | "email" | "tel";
  placeholder?: string; value?: string; defaultValue?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void; onBlur?: () => void;
  autoComplete?: string; inputMode?: "text" | "email" | "tel" | "numeric";
  required?: boolean; optional?: boolean; hint?: string;
  /** Message shown in danger with an alert icon; also sets aria-invalid. */
  error?: string; id?: string; className?: string;
}

export interface OptionTileProps { label: string; hint?: string; selected?: boolean; onSelect?: () => void; /** lg = 64px tall, used for the 2-up Yes / No grid. */ size?: "md" | "lg"; className?: string; /** Centred label, no check mark: for day and time pickers. */ compact?: boolean; }
export interface StepBarProps { total: number; current: number; label?: string; note?: string; className?: string; /** Plays one shimmer across the track; the form remounts the bar on each step. */ shimmer?: boolean; /** Label on the final step. Default "Last step". */ lastLabel?: string; }

export interface LeadQuestion { id: string; question: string; hint?: string; /** grid = 2-up tiles (Yes / No). stack = full-width rows. */ layout?: "grid" | "stack"; options: { label: string; value?: string; hint?: string }[]; }
export interface LeadField { name: string; label: string; type?: "text" | "email" | "tel"; placeholder?: string; autoComplete?: string; inputMode?: string; required?: boolean; errorRequired?: string; errorFormat?: string; }
export interface LeadFormProps {
  /** One question per step; a tap on an option advances automatically. */
  questions: LeadQuestion[];
  /** The last step: name, email, phone. */
  details: { title?: string; hint?: string; fields: LeadField[]; submitLabel?: string; consent?: string };
  /** Reassurance line under the form, e.g. ["Takes 30 seconds", "No retainer"]. */
  micro?: string[];
  /** Called with { answers, details }. Return a promise to show the loading state; the page then redirects to the booking page. */
  onSubmit?: (payload: { answers: Record<string, string>; details: Record<string, string> }) => void | Promise<unknown>;
  onStepChange?: (step: number) => void;
  successTitle?: string; successBody?: string;
  /** No card: when the form sits inside another panel. */
  bare?: boolean;
  /** Anchor id, e.g. "fit", so sticky and top bar CTAs can scroll to it. */
  id?: string;
  /** Preview controls. */
  step?: number; answers?: Record<string, string>; values?: Record<string, string>; errors?: Record<string, string> | null; done?: boolean; scrollOnStep?: boolean; stepNote?: string;
  className?: string;
  /** From the second step the form opens in a blurred modal (full-screen on phones, body scroll locked). Default true. */
  modal?: boolean;
  /** Preview only: start with the modal open. */
  modalOpen?: boolean;
  /** One lime ring and light sweep the first time the card enters the viewport. Default true. */
  shine?: boolean;
  /** One line lifted from a testimonial, shown under the first question only. */
  quote?: { text: string; name: string; role?: string };
}

export interface SectionProps { children?: ReactNode; tone?: "ground" | "raised"; tight?: boolean; narrow?: boolean; /** Ambient blurred lime discs behind the section; "soft" is a single, fainter one. */ glow?: boolean | "soft"; id?: string; head?: { eyebrow?: string; headline?: string; sub?: string; center?: boolean; live?: boolean; eyebrowTone?: "muted" | "signal" }; className?: string; }
export interface TopBarProps { note?: string; cta?: { label: string; href?: string; onClick?: () => void; variant?: "primary" | "secondary" }; logoHref?: string; className?: string; }
export interface FooterProps { links?: { label: string; href: string }[]; legal?: string; className?: string; }
export interface StickyCTAProps { label: string; href?: string; onClick?: () => void; note?: string; /** Render in flow (previews). */ static?: boolean; className?: string; }

export interface HeroProps { eyebrow?: string; live?: boolean; headline: string; subhead?: string; proof?: string[]; /** The LeadForm. */ children?: ReactNode; id?: string; className?: string; /** Ambient glow behind the hero. Default true. */ glow?: boolean; /** Photo under the form card, shown from 1024px. */ image?: { src: string; alt: string /** A phrase of the headline shown as a lime block (a <mark>); when it opens the headline the rest starts on a new line. */ highlight?: string; /** "stack": centred full-width copy with the form underneath (the default page). "split": copy left, form right. */ layout?: "stack" | "split"; } | string; }
export interface ProofStripProps { items: StatProps[]; className?: string; }
export interface LogoStripProps { label?: string; /** White-on-transparent client logos from assets/Client logos; the light theme inverts them. */ logos: { src: string; alt: string /** One loop of the marquee, in seconds. Default scales with the logo count. */ seconds?: number; }[]; note?: string; className?: string; }
export interface HowItWorksProps { steps: { title: string; body: string }[]; /** Optional photo beside the steps (two columns from 1024px). */ image?: string; imageAlt?: string; className?: string; }
export interface BenefitsProps { items: { icon?: IconName; title: string; body: string }[]; image?: { src: string; alt: string }; mediaRight?: boolean; className?: string; }
export interface DealBlockProps { eyebrow?: string; headline: string; body?: string; terms?: string[]; aside?: { eyebrow?: string; value: string; label?: string; note?: string }; cta?: { label: string; href?: string; onClick?: () => void }; className?: string; }
export interface TestimonialProps { quote: string; name: string; role?: string; avatar?: string; initials?: string; className?: string; }
export interface FAQProps { items: { q: string; a: string /** "cards": a grid of question cards (1, 2, 3 columns by width) with a quote mark, in place of the accordion. */ layout?: "accordion" | "cards"; }[]; /** Index open on load; -1 for none. */ defaultOpen?: number; className?: string; }
export interface FinalCTAProps { eyebrow?: string; headline: string; subhead?: string; label: string; href?: string; onClick?: () => void; className?: string; }

export interface BookingPanelProps { eyebrow?: string; headline: string; subhead?: string; meta?: { icon?: IconName; text: string }[]; reassurance?: string[]; /** Calendly / Cal.com / HubSpot URL rendered in an iframe. */ embedUrl?: string; embedTitle?: string; /** Or pass the vendor's own embed element. */ children?: ReactNode; placeholder?: string; className?: string; }
export interface VideoBlockProps { eyebrow?: string; title?: string; caption?: string; poster?: string; /** YouTube / Vimeo / Loom embed URL. */ embedUrl?: string; /** Or a direct mp4. */ src?: string; duration?: string; onPlay?: () => void; className?: string; }
export interface ResultSlide { firm: string; region?: string; before: { value: string; label: string }; after: { value: string; label: string }; quote?: string; }
export interface ResultsSlidesProps { slides: ResultSlide[]; /** Shows an "Example" pill on each card. Keep true until real, permitted results are in. */ sample?: boolean; className?: string; }
export interface NextStepsProps { steps: { when?: string; title: string; body?: string; done?: boolean }[]; className?: string; }

/** Deep-merged over Incrementally.copy. Change wording per angle without touching layout. */
export type Copy = Record<string, unknown>;
export interface LandingPageProps { copy?: Copy; onSubmit?: LeadFormProps["onSubmit"]; image?: { src: string; alt: string }; sticky?: boolean; stickyStatic?: boolean; scrollOnStep?: boolean; className?: string; }
export interface BookingPageProps { copy?: Copy; embedUrl?: string; children?: ReactNode; className?: string; }
export interface ThankYouPageProps { copy?: Copy; poster?: string; videoUrl?: string; videoSrc?: string; sample?: boolean; className?: string; }
