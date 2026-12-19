import { EFFECT_CATEGORIES, EFFECTS_SNIPPETS } from './effects';
import { BUTTON_SNIPPETS } from './buttons';
import { CARD_SNIPPETS } from './cards';
import { LOADER_SNIPPETS } from './loaders';
import { COMPONENT_CATEGORIES, OTHER_COMPONENT_SNIPPETS } from './componentsOther';
import { DESIGN_CATEGORIES, DESIGN_SNIPPETS } from './designs';
import { FUNDAMENTAL_TOPICS } from './fundamentals';
import { STARTER_TEMPLATES } from './templates';
import { Snippet } from '../types/vault';

export const COMPONENT_SNIPPETS: Snippet[] = [
  ...BUTTON_SNIPPETS,
  ...CARD_SNIPPETS,
  ...LOADER_SNIPPETS,
  ...OTHER_COMPONENT_SNIPPETS,
];

export const ALL_SNIPPETS: Snippet[] = [
  ...EFFECTS_SNIPPETS,
  ...COMPONENT_SNIPPETS,
  ...DESIGN_SNIPPETS,
];

export {
  EFFECT_CATEGORIES,
  EFFECTS_SNIPPETS,
  COMPONENT_CATEGORIES,
  DESIGN_CATEGORIES,
  DESIGN_SNIPPETS,
  FUNDAMENTAL_TOPICS,
  STARTER_TEMPLATES,
};
