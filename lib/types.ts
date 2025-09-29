/**
 * Common type definitions for the application
 */

// User and Profile Types
export interface UserProfile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  subscription_status: string | null;
  stripe_customer_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserCredits {
  id: string;
  user_id: string;
  credits: number;
  current_credits?: number;
  bonus_credits?: number;
  plan: string;
  next_reset_date: string | null;
  updated_at: string;
}

export interface UserSubscription {
  id: string;
  user_id: string;
  status: string;
  current_period_end: string | null;
  plan_name: string | null;
  subscription_plans?: string;
  canceled_at?: string | null;
  created_at: string;
  updated_at: string;
}

// Generation Types
export interface GenerationConfig {
  template: string;
  tone: string;
  length: string;
  language: string;
  [key: string]: string | number | boolean;
}

export interface GenerationHistory {
  id: string;
  user_id: string;
  type: string;
  topic: string;
  prompt: string;
  result: string;
  tokens_used: number | null;
  credits_used: number | null;
  config: GenerationConfig;
  created_at: string;
}

export interface ImageHistory {
  id: string;
  user_id: string;
  prompt: string;
  negative_prompt: string | null;
  style: string;
  aspect_ratio: string;
  image_urls: string[];
  credits_used: number | null;
  created_at: string;
}

// Component Props Types
export interface SettingsClientProps {
  initialProfile: UserProfile;
  initialCredits: UserCredits;
  initialSubscription: UserSubscription | null;
  userEmail: string;
  paymentHistory?: any[]; // Keep as any[] to match existing Stripe data structure
}

export interface WelcomeClientProps {
  userProfile: UserProfile;
  subscription: UserSubscription;
}

// Payment Types
export interface PaymentHistory {
  id: string;
  user_id: string;
  stripe_payment_intent_id: string;
  amount: number;
  currency: string;
  status: string;
  created?: number; // Unix timestamp
  created_at: string;
}

// API Response Types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface GenerationResult extends ApiResponse {
  data?: {
    result: string;
    tokensUsed: number;
    creditsUsed: number;
    creditsRemaining: number;
  };
}

export interface ImageGenerationResult extends ApiResponse {
  data?: {
    imageUrls: string[];
    creditsUsed: number;
    creditsRemaining: number;
  };
}

// Auth Types
export interface AuthState {
  user: UserProfile | null;
  loading: boolean;
  error: string | null;
}

// Stripe Types
export interface StripePrice {
  id: string;
  amount: number;
  currency: string;
  interval?: 'month' | 'year';
}

export interface StripePlan {
  id: string;
  name: string;
  description: string;
  features: string[];
  prices: {
    monthly: StripePrice;
    yearly?: StripePrice;
  };
}