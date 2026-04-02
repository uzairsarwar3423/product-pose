-- 20240105000000_add_indexes.sql

-- Uploads
CREATE INDEX IF NOT EXISTS idx_uploads_user_created ON uploads(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_uploads_storage_key ON uploads(storage_key);

-- Generations
CREATE INDEX IF NOT EXISTS idx_generations_user_created ON generations(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_generations_status_created ON generations(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_generations_upload ON generations(upload_id);
CREATE INDEX IF NOT EXISTS idx_generations_set ON generations(set_id);
CREATE INDEX IF NOT EXISTS idx_generations_favorite ON generations(is_favorite, user_id) WHERE is_favorite = true;
CREATE INDEX IF NOT EXISTS idx_generations_replicate ON generations(replicate_id) WHERE replicate_id IS NOT NULL;

-- Generation Sets
CREATE INDEX IF NOT EXISTS idx_generation_sets_user ON generation_sets(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_generation_sets_status ON generation_sets(status, created_at);

-- Character Profiles
CREATE INDEX IF NOT EXISTS idx_character_profiles_user ON character_profiles(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_character_profiles_default ON character_profiles(user_id, is_default) WHERE is_default = true;

-- Credit Transactions
CREATE INDEX IF NOT EXISTS idx_credit_transactions_user_created ON credit_transactions(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_credit_transactions_type ON credit_transactions(type, created_at);
