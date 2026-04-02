-- 20240101000000_init_schema.sql

-- Users table (Better Auth will use this)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  email_verified BOOLEAN DEFAULT false,
  name TEXT,
  avatar_url TEXT,
  credits INTEGER DEFAULT 10,
  total_credits_used INTEGER DEFAULT 0,
  total_credits_earned INTEGER DEFAULT 10,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Uploads table
CREATE TABLE IF NOT EXISTS uploads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  original_url TEXT NOT NULL,
  thumbnail_url TEXT,
  storage_key TEXT UNIQUE NOT NULL,
  storage_provider TEXT NOT NULL, -- 'r2' or 'cloudinary'
  file_name TEXT NOT NULL,
  file_size INTEGER NOT NULL,
  mime_type TEXT NOT NULL,
  width INTEGER,
  height INTEGER,
  processed_url TEXT,  -- After rembg
  has_background BOOLEAN DEFAULT true,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Character profiles table
CREATE TABLE IF NOT EXISTS character_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  reference_url TEXT NOT NULL,
  face_embedding JSONB,  -- For InstantID
  seed_value INTEGER,
  ai_model TEXT NOT NULL DEFAULT 'instant-id',
  model_version TEXT NOT NULL DEFAULT '1.0',
  metadata JSONB,
  is_default BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Pose templates table
CREATE TABLE IF NOT EXISTS pose_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL, -- 'clothing', 'shoes', 'accessories'
  description TEXT,
  control_image_url TEXT,  -- ControlNet skeleton
  pose_keypoints JSONB,
  thumbnail_url TEXT,
  example_url TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Generation sets (multi-pose)
CREATE TABLE IF NOT EXISTS generation_sets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  upload_id UUID REFERENCES uploads(id) ON DELETE CASCADE NOT NULL,
  character_id UUID REFERENCES character_profiles(id),
  name TEXT NOT NULL,
  description TEXT,
  product_type TEXT NOT NULL, -- 'clothing', 'shoes', etc.
  total_poses INTEGER NOT NULL,
  completed_poses INTEGER DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'in_progress', -- 'in_progress', 'completed', 'failed'
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- Generations table
CREATE TABLE IF NOT EXISTS generations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  upload_id UUID REFERENCES uploads(id) ON DELETE CASCADE NOT NULL,
  set_id UUID REFERENCES generation_sets(id) ON DELETE CASCADE,  -- NULL for single
  character_id UUID REFERENCES character_profiles(id),
  pose_template_id UUID REFERENCES pose_templates(id),
  
  -- Model info
  model_type TEXT NOT NULL, -- 'flux-dev', 'instant-id'
  model_version TEXT DEFAULT '1.0',
  
  -- Prompts
  prompt TEXT NOT NULL,
  negative_prompt TEXT,
  
  -- Settings
  style TEXT,
  aspect_ratio TEXT DEFAULT '1:1',
  seed INTEGER,
  strength FLOAT,
  guidance_scale FLOAT DEFAULT 7.5,
  
  -- Results
  result_url TEXT,
  result_urls JSONB,  -- Multiple variations
  video_url TEXT,
  thumbnail_url TEXT,
  
  -- Status
  status TEXT NOT NULL DEFAULT 'pending', -- 'pending', 'processing', 'completed', 'failed'
  error_message TEXT,
  replicate_id TEXT UNIQUE,  -- Replicate prediction ID
  
  -- Performance
  metadata JSONB,
  credits_used INTEGER DEFAULT 1,
  processing_time INTEGER,  -- seconds
  queue_time INTEGER,
  
  -- Multi-pose specific
  pose_name TEXT,  -- 'front', 'back', etc.
  pose_order INTEGER,
  
  -- User interaction
  is_favorite BOOLEAN DEFAULT false,
  downloads INTEGER DEFAULT 0,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- Subscriptions table
CREATE TABLE IF NOT EXISTS subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  plan TEXT NOT NULL, -- 'free', 'starter', 'pro', 'business'
  status TEXT NOT NULL, -- 'active', 'cancelled', 'expired', 'past_due'
  
  -- Stripe
  stripe_customer_id TEXT UNIQUE,
  stripe_subscription_id TEXT UNIQUE,
  stripe_price_id TEXT,
  stripe_current_period_end TIMESTAMPTZ,
  
  -- Credits
  credits_per_month INTEGER NOT NULL,
  credits_renew_date TIMESTAMPTZ,
  
  -- Cancellation
  cancel_at_period_end BOOLEAN DEFAULT false,
  canceled_at TIMESTAMPTZ,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Credit transactions table
CREATE TABLE IF NOT EXISTS credit_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  amount INTEGER NOT NULL,  -- Positive = add, Negative = use
  balance INTEGER NOT NULL,  -- Balance after transaction
  type TEXT NOT NULL, -- 'subscription', 'generation', 'bonus', 'purchase', 'refund'
  description TEXT,
  
  -- Related entities
  generation_id UUID,
  subscription_id UUID,
  
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE uploads ENABLE ROW LEVEL SECURITY;
ALTER TABLE generations ENABLE ROW LEVEL SECURITY;
ALTER TABLE generation_sets ENABLE ROW LEVEL SECURITY;
ALTER TABLE character_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE credit_transactions ENABLE ROW LEVEL SECURITY;
