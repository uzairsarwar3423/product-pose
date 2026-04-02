-- 20240110000000_add_policies.sql

-- Uploads
CREATE POLICY "Users can view own uploads" ON uploads
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own uploads" ON uploads
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own uploads" ON uploads
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own uploads" ON uploads
  FOR DELETE USING (auth.uid() = user_id);

-- Generations
CREATE POLICY "Users can view own generations" ON generations
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own generations" ON generations
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own generations" ON generations
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own generations" ON generations
  FOR DELETE USING (auth.uid() = user_id);

-- Generation Sets
CREATE POLICY "Users can view own generation sets" ON generation_sets
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own generation sets" ON generation_sets
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own generation sets" ON generation_sets
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own generation sets" ON generation_sets
  FOR DELETE USING (auth.uid() = user_id);

-- Character Profiles
CREATE POLICY "Users can view own character profiles" ON character_profiles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own character profiles" ON character_profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own character profiles" ON character_profiles
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own character profiles" ON character_profiles
  FOR DELETE USING (auth.uid() = user_id);

-- Subscriptions
CREATE POLICY "Users can view own subscription" ON subscriptions
  FOR SELECT USING (auth.uid() = user_id);

-- Credit Transactions
CREATE POLICY "Users can view own transactions" ON credit_transactions
  FOR SELECT USING (auth.uid() = user_id);

-- Users
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Pose Templates (Read-only for all authenticated users)
CREATE POLICY "Pose templates are viewable by everyone" ON pose_templates
  FOR SELECT TO authenticated USING (true);
