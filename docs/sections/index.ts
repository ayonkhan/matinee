import type { FC } from 'hono/jsx'
import { ActionBarSection } from './action-bar'
import { AvatarSection } from './avatar'
import { BadgeSection } from './badge'
import { BannerSection } from './banner'
import { BottomNavSection } from './bottom-nav'
import { ButtonSection } from './button'
import { CardSection } from './card'
import { CheckboxSection } from './checkbox'
import { CodeSection } from './code'
import { CodeInputSection } from './code-input'
import { ColoursSection } from './colours'
import { CopyBlockSection } from './copy-block'
import { CoverSection } from './cover'
import { DisclosureSection } from './disclosure'
import { EmptyStateSection } from './empty-state'
import { ErrorPageSection } from './error-page'
import { FieldSection } from './field'
import { FieldsetSection } from './fieldset'
import { FileInputSection } from './file-input'
import { FooterSection } from './footer'
import { GettingStartedSection } from './getting-started'
import { HeroSection } from './hero'
import { LinkSection } from './link'
import { ListSection } from './list'
import { ModalSection } from './modal'
import { NoticeSection } from './notice'
import { PageHeaderSection } from './page-header'
import { PaginationSection } from './pagination'
import { ProseSection } from './prose'
import { RadioGroupSection } from './radio-group'
import { RatingInputSection } from './rating-input'
import { SectionNavSection } from './section-nav'
import { SegmentedControlSection } from './segmented-control'
import { SelectSection } from './select'
import { SliderSection } from './slider'
import { StarsSection } from './stars'
import { StatSection } from './stat'
import { StepsSection } from './steps'
import { TabNavSection } from './tab-nav'
import { ToggleSection } from './toggle'
import { TopBarSection } from './top-bar'
import { TypographySection } from './typography'

// The folding groups in the sidebar. Foundations and Start have none.
export type SectionCategory = 'Actions' | 'Display' | 'Forms' | 'Navigation'

export type SectionEntry = {
  id: string
  title: string
  Component: FC
  category?: SectionCategory
}

export type SectionGroup = {
  title: string
  sections: SectionEntry[]
}

// Add a section here and it shows up in the sidebar and on the page.
export const groups: SectionGroup[] = [
  {
    title: 'Start',
    sections: [{ id: 'getting-started', title: 'Getting started', Component: GettingStartedSection }],
  },
  {
    title: 'Foundations',
    sections: [
      { id: 'colours', title: 'Colours', Component: ColoursSection },
      { id: 'typography', title: 'Typography', Component: TypographySection },
    ],
  },
  {
    title: 'Components',
    // Keep each category together and in A to Z order. The page follows this order too.
    sections: [
      { id: 'action-bar', title: 'ActionBar', Component: ActionBarSection, category: 'Actions' },
      { id: 'button', title: 'Button', Component: ButtonSection, category: 'Actions' },
      { id: 'avatar', title: 'Avatar', Component: AvatarSection, category: 'Display' },
      { id: 'badge', title: 'Badge', Component: BadgeSection, category: 'Display' },
      { id: 'banner', title: 'Banner', Component: BannerSection, category: 'Display' },
      { id: 'card', title: 'Card', Component: CardSection, category: 'Display' },
      { id: 'code', title: 'Code', Component: CodeSection, category: 'Display' },
      { id: 'copy-block', title: 'CopyBlock', Component: CopyBlockSection, category: 'Display' },
      { id: 'cover', title: 'Cover', Component: CoverSection, category: 'Display' },
      { id: 'disclosure', title: 'Disclosure', Component: DisclosureSection, category: 'Display' },
      { id: 'empty-state', title: 'EmptyState', Component: EmptyStateSection, category: 'Display' },
      { id: 'error-page', title: 'ErrorPage', Component: ErrorPageSection, category: 'Display' },
      { id: 'hero', title: 'Hero', Component: HeroSection, category: 'Display' },
      { id: 'list', title: 'List', Component: ListSection, category: 'Display' },
      { id: 'modal', title: 'Modal', Component: ModalSection, category: 'Display' },
      { id: 'notice', title: 'Notice', Component: NoticeSection, category: 'Display' },
      { id: 'page-header', title: 'PageHeader', Component: PageHeaderSection, category: 'Display' },
      { id: 'prose', title: 'Prose', Component: ProseSection, category: 'Display' },
      { id: 'stars', title: 'Stars', Component: StarsSection, category: 'Display' },
      { id: 'stat', title: 'Stat', Component: StatSection, category: 'Display' },
      { id: 'checkbox', title: 'Checkbox', Component: CheckboxSection, category: 'Forms' },
      { id: 'code-input', title: 'CodeInput', Component: CodeInputSection, category: 'Forms' },
      { id: 'field', title: 'Field', Component: FieldSection, category: 'Forms' },
      { id: 'fieldset', title: 'Fieldset', Component: FieldsetSection, category: 'Forms' },
      { id: 'file-input', title: 'FileInput', Component: FileInputSection, category: 'Forms' },
      { id: 'radio-group', title: 'RadioGroup', Component: RadioGroupSection, category: 'Forms' },
      { id: 'rating-input', title: 'RatingInput', Component: RatingInputSection, category: 'Forms' },
      { id: 'select', title: 'Select', Component: SelectSection, category: 'Forms' },
      { id: 'slider', title: 'Slider', Component: SliderSection, category: 'Forms' },
      { id: 'toggle', title: 'Toggle', Component: ToggleSection, category: 'Forms' },
      { id: 'bottom-nav', title: 'BottomNav', Component: BottomNavSection, category: 'Navigation' },
      { id: 'footer', title: 'Footer', Component: FooterSection, category: 'Navigation' },
      { id: 'link', title: 'Link', Component: LinkSection, category: 'Navigation' },
      { id: 'pagination', title: 'Pagination', Component: PaginationSection, category: 'Navigation' },
      { id: 'section-nav', title: 'SectionNav', Component: SectionNavSection, category: 'Navigation' },
      { id: 'segmented-control', title: 'SegmentedControl', Component: SegmentedControlSection, category: 'Navigation' },
      { id: 'steps', title: 'Steps', Component: StepsSection, category: 'Navigation' },
      { id: 'tab-nav', title: 'TabNav', Component: TabNavSection, category: 'Navigation' },
      { id: 'top-bar', title: 'TopBar', Component: TopBarSection, category: 'Navigation' },
    ],
  },
]
