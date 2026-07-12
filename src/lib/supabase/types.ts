export type SubscriptionStatus = 'free_trial' | 'active' | 'past_due' | 'cancelled' | 'expired';

export type EngagementAction = 'open' | 'click';

export interface User {
  id: string;
  email: string;
  name: string;
  location_metro: string;
  subscription_status: SubscriptionStatus;
  stripe_customer_id: string | null;
  trial_ends_at: string | null;
  unsubscribed_at: string | null;
  created_at: string;
}

export interface UserPreferences {
  user_id: string;
  categories: string[];
  subcategories: Record<string, string[]>;
  experience_groups: string[];
  free_text_preferences: string | null;
  updated_at: string;
}

export interface Event {
  id: string;
  title: string;
  description: string | null;
  date: string;
  time: string | null;
  location: string | null;
  venue: string | null;
  category: string;
  subcategory: string | null;
  source_url: string | null;
  metro_area: string;
  price: string | null;
  scraped_at: string | null;
  created_at: string;
}

export interface EmailLog {
  id: string;
  user_id: string;
  sent_at: string;
  opened_at: string | null;
  events_included: string[];
  subject_line: string;
}

export interface UserEngagement {
  id: string;
  user_id: string;
  event_id: string | null;
  email_id: string | null;
  action: EngagementAction;
  category: string | null;
  timestamp: string;
}
