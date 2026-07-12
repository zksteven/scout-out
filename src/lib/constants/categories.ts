export interface CategoryDefinition {
  label: string;
  icon: string;
  subcategories: string[];
}

export const CATEGORIES: Record<string, CategoryDefinition> = {
  music: {
    label: 'Music',
    icon: '🎵',
    subcategories: ['Jazz', 'Indie', 'Hip Hop', 'Electronic', 'Classical', 'R&B', 'Rock', 'Country', 'Latin'],
  },
  comedy: {
    label: 'Comedy',
    icon: '😂',
    subcategories: ['Stand-up', 'Improv', 'Sketch', 'Open Mic'],
  },
  art: {
    label: 'Art',
    icon: '🎨',
    subcategories: ['Gallery Opening', 'Museum', 'Street Art', 'Photography', 'Workshop'],
  },
  food_drink: {
    label: 'Food & Drink',
    icon: '🍽️',
    subcategories: ['Food Festival', 'Wine Tasting', 'Beer & Brewery', 'Cooking Class', 'Pop-up Dinner'],
  },
  outdoor: {
    label: 'Outdoor',
    icon: '🌿',
    subcategories: ['Hiking', 'Farmers Market', 'Park Event', 'Biking', 'Water Sports'],
  },
  family: {
    label: 'Family',
    icon: '👨‍👩‍👧‍👦',
    subcategories: ['Kids Workshop', 'Story Time', 'Science & Nature', 'Theme Park', 'Puppet Show'],
  },
  sports: {
    label: 'Sports',
    icon: '⚽',
    subcategories: ['Pro Games', 'Pickup Games', 'Running', 'Fitness Class', 'Yoga'],
  },
  nightlife: {
    label: 'Nightlife',
    icon: '🌙',
    subcategories: ['DJ Night', 'Live Music Venue', 'Cocktail Bar', 'Dance Party', 'Karaoke'],
  },
};

export const CATEGORY_KEYS = Object.keys(CATEGORIES);

/**
 * Categories users pick as interests. "Family" is deliberately excluded:
 * it's a who-you're-with axis (see EXPERIENCE_GROUPS' family options), not a
 * what-you-like axis. Events may still carry category 'family' from scraping —
 * matching happens via experience groups.
 */
export const INTEREST_CATEGORIES: Record<string, CategoryDefinition> = Object.fromEntries(
  Object.entries(CATEGORIES).filter(([key]) => key !== 'family')
);

export interface ExperienceGroup {
  id: string;
  label: string;
  description: string;
}

export const EXPERIENCE_GROUPS: ExperienceGroup[] = [
  { id: 'date_night', label: 'Date Night', description: 'Romantic outings for two' },
  { id: 'family_young_kids', label: 'Family with Young Kids', description: 'Ages 6 and under' },
  { id: 'family_older_kids', label: 'Family with Older Kids', description: 'Ages 7 and up' },
  { id: 'friend_group', label: 'Friend Group', description: 'Fun with your crew' },
  { id: 'solo', label: 'Solo', description: 'Great things to do on your own' },
];

export const METRO_AREAS = [
  'Austin, TX',
  'Boston, MA',
  'Chicago, IL',
  'Dallas, TX',
  'Denver, CO',
  'Houston, TX',
  'Los Angeles, CA',
  'Miami, FL',
  'Minneapolis, MN',
  'Nashville, TN',
  'New York, NY',
  'Philadelphia, PA',
  'Phoenix, AZ',
  'Portland, OR',
  'San Diego, CA',
  'San Francisco, CA',
  'Seattle, WA',
  'Washington, DC',
];
