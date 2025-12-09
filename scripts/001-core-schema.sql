-- Waggle Family OS - Core Database Schema
-- Run this script in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Families table
CREATE TABLE IF NOT EXISTS families (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Family members table
CREATE TABLE IF NOT EXISTS family_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  family_id UUID REFERENCES families(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('parent', 'child')),
  avatar_url TEXT,
  points INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(family_id, user_id)
);

-- Subscriptions table
CREATE TABLE IF NOT EXISTS subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  family_id UUID REFERENCES families(id) ON DELETE CASCADE,
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  plan TEXT NOT NULL CHECK (plan IN ('free', 'family', 'pro')),
  status TEXT NOT NULL CHECK (status IN ('active', 'trialing', 'past_due', 'canceled', 'incomplete')),
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  cancel_at_period_end BOOLEAN DEFAULT FALSE,
  trial_end TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(family_id)
);

-- Tasks table
CREATE TABLE IF NOT EXISTS tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  family_id UUID REFERENCES families(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL CHECK (status IN ('pending', 'in_progress', 'completed', 'overdue')),
  priority TEXT CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  category TEXT CHECK (category IN ('chore', 'homework', 'errand', 'other')),
  assigned_to UUID REFERENCES family_members(id) ON DELETE SET NULL,
  created_by UUID REFERENCES family_members(id) ON DELETE SET NULL,
  points INTEGER DEFAULT 0,
  due_date TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  recurring TEXT CHECK (recurring IN ('none', 'daily', 'weekly', 'monthly')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Routines table
CREATE TABLE IF NOT EXISTS routines (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  family_id UUID REFERENCES families(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  time_of_day TEXT CHECK (time_of_day IN ('morning', 'afternoon', 'evening', 'anytime')),
  assigned_to UUID REFERENCES family_members(id) ON DELETE SET NULL,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Routine steps table
CREATE TABLE IF NOT EXISTS routine_steps (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  routine_id UUID REFERENCES routines(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  order_index INTEGER NOT NULL,
  points INTEGER DEFAULT 5,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Routine completions table
CREATE TABLE IF NOT EXISTS routine_completions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  routine_id UUID REFERENCES routines(id) ON DELETE CASCADE,
  member_id UUID REFERENCES family_members(id) ON DELETE CASCADE,
  completed_steps INTEGER[] DEFAULT '{}',
  total_points INTEGER DEFAULT 0,
  completed_at TIMESTAMPTZ DEFAULT NOW()
);

-- Rewards table
CREATE TABLE IF NOT EXISTS rewards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  family_id UUID REFERENCES families(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  cost INTEGER NOT NULL,
  category TEXT CHECK (category IN ('screen_time', 'treat', 'activity', 'privilege', 'money')),
  icon TEXT,
  available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Reward redemptions table
CREATE TABLE IF NOT EXISTS reward_redemptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reward_id UUID REFERENCES rewards(id) ON DELETE CASCADE,
  member_id UUID REFERENCES family_members(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('pending', 'approved', 'denied')),
  redeemed_at TIMESTAMPTZ DEFAULT NOW(),
  approved_by UUID REFERENCES family_members(id) ON DELETE SET NULL,
  approved_at TIMESTAMPTZ
);

-- Points history table
CREATE TABLE IF NOT EXISTS points_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  member_id UUID REFERENCES family_members(id) ON DELETE CASCADE,
  points INTEGER NOT NULL,
  reason TEXT NOT NULL,
  related_type TEXT CHECK (related_type IN ('task', 'routine', 'reward', 'manual')),
  related_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security Policies

-- Enable RLS on all tables
ALTER TABLE families ENABLE ROW LEVEL SECURITY;
ALTER TABLE family_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE routines ENABLE ROW LEVEL SECURITY;
ALTER TABLE routine_steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE routine_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE reward_redemptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE points_history ENABLE ROW LEVEL SECURITY;

-- Families policies
CREATE POLICY "Users can view their own family"
  ON families FOR SELECT
  USING (id IN (
    SELECT family_id FROM family_members WHERE user_id = auth.uid()
  ));

CREATE POLICY "Parents can update their family"
  ON families FOR UPDATE
  USING (id IN (
    SELECT family_id FROM family_members 
    WHERE user_id = auth.uid() AND role = 'parent'
  ));

-- Family members policies
CREATE POLICY "Users can view family members in their family"
  ON family_members FOR SELECT
  USING (family_id IN (
    SELECT family_id FROM family_members WHERE user_id = auth.uid()
  ));

CREATE POLICY "Parents can manage family members"
  ON family_members FOR ALL
  USING (family_id IN (
    SELECT family_id FROM family_members 
    WHERE user_id = auth.uid() AND role = 'parent'
  ));

-- Subscriptions policies
CREATE POLICY "Users can view their family subscription"
  ON subscriptions FOR SELECT
  USING (family_id IN (
    SELECT family_id FROM family_members WHERE user_id = auth.uid()
  ));

CREATE POLICY "Parents can manage subscriptions"
  ON subscriptions FOR ALL
  USING (family_id IN (
    SELECT family_id FROM family_members 
    WHERE user_id = auth.uid() AND role = 'parent'
  ));

-- Tasks policies
CREATE POLICY "Users can view tasks in their family"
  ON tasks FOR SELECT
  USING (family_id IN (
    SELECT family_id FROM family_members WHERE user_id = auth.uid()
  ));

CREATE POLICY "Parents can manage all tasks"
  ON tasks FOR ALL
  USING (family_id IN (
    SELECT family_id FROM family_members 
    WHERE user_id = auth.uid() AND role = 'parent'
  ));

CREATE POLICY "Children can update their assigned tasks"
  ON tasks FOR UPDATE
  USING (assigned_to IN (
    SELECT id FROM family_members WHERE user_id = auth.uid()
  ));

-- Routines policies
CREATE POLICY "Users can view routines in their family"
  ON routines FOR SELECT
  USING (family_id IN (
    SELECT family_id FROM family_members WHERE user_id = auth.uid()
  ));

CREATE POLICY "Parents can manage routines"
  ON routines FOR ALL
  USING (family_id IN (
    SELECT family_id FROM family_members 
    WHERE user_id = auth.uid() AND role = 'parent'
  ));

-- Routine steps policies
CREATE POLICY "Users can view routine steps"
  ON routine_steps FOR SELECT
  USING (routine_id IN (
    SELECT r.id FROM routines r
    JOIN family_members fm ON r.family_id = fm.family_id
    WHERE fm.user_id = auth.uid()
  ));

CREATE POLICY "Parents can manage routine steps"
  ON routine_steps FOR ALL
  USING (routine_id IN (
    SELECT r.id FROM routines r
    JOIN family_members fm ON r.family_id = fm.family_id
    WHERE fm.user_id = auth.uid() AND fm.role = 'parent'
  ));

-- Routine completions policies
CREATE POLICY "Users can view routine completions"
  ON routine_completions FOR SELECT
  USING (member_id IN (
    SELECT id FROM family_members WHERE user_id = auth.uid()
  ) OR routine_id IN (
    SELECT r.id FROM routines r
    JOIN family_members fm ON r.family_id = fm.family_id
    WHERE fm.user_id = auth.uid() AND fm.role = 'parent'
  ));

CREATE POLICY "Users can insert their own completions"
  ON routine_completions FOR INSERT
  WITH CHECK (member_id IN (
    SELECT id FROM family_members WHERE user_id = auth.uid()
  ));

-- Rewards policies
CREATE POLICY "Users can view rewards in their family"
  ON rewards FOR SELECT
  USING (family_id IN (
    SELECT family_id FROM family_members WHERE user_id = auth.uid()
  ));

CREATE POLICY "Parents can manage rewards"
  ON rewards FOR ALL
  USING (family_id IN (
    SELECT family_id FROM family_members 
    WHERE user_id = auth.uid() AND role = 'parent'
  ));

-- Reward redemptions policies
CREATE POLICY "Users can view redemptions in their family"
  ON reward_redemptions FOR SELECT
  USING (member_id IN (
    SELECT id FROM family_members WHERE family_id IN (
      SELECT family_id FROM family_members WHERE user_id = auth.uid()
    )
  ));

CREATE POLICY "Children can redeem rewards"
  ON reward_redemptions FOR INSERT
  WITH CHECK (member_id IN (
    SELECT id FROM family_members WHERE user_id = auth.uid()
  ));

CREATE POLICY "Parents can update redemptions"
  ON reward_redemptions FOR UPDATE
  USING (member_id IN (
    SELECT fm.id FROM family_members fm
    JOIN family_members parent ON fm.family_id = parent.family_id
    WHERE parent.user_id = auth.uid() AND parent.role = 'parent'
  ));

-- Points history policies
CREATE POLICY "Users can view points history in their family"
  ON points_history FOR SELECT
  USING (member_id IN (
    SELECT id FROM family_members WHERE family_id IN (
      SELECT family_id FROM family_members WHERE user_id = auth.uid()
    )
  ));

CREATE POLICY "System can insert points history"
  ON points_history FOR INSERT
  WITH CHECK (true);

-- Helper Functions

-- Function to award points
CREATE OR REPLACE FUNCTION award_points(
  p_member_id UUID,
  p_points INTEGER,
  p_reason TEXT,
  p_related_type TEXT DEFAULT NULL,
  p_related_id UUID DEFAULT NULL
) RETURNS VOID AS $$
BEGIN
  -- Update member points
  UPDATE family_members
  SET points = points + p_points
  WHERE id = p_member_id;
  
  -- Insert points history
  INSERT INTO points_history (member_id, points, reason, related_type, related_id)
  VALUES (p_member_id, p_points, p_reason, p_related_type, p_related_id);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to complete task and award points
CREATE OR REPLACE FUNCTION complete_task(p_task_id UUID) RETURNS VOID AS $$
DECLARE
  v_task tasks;
BEGIN
  SELECT * INTO v_task FROM tasks WHERE id = p_task_id;
  
  -- Update task status
  UPDATE tasks
  SET status = 'completed', completed_at = NOW()
  WHERE id = p_task_id;
  
  -- Award points if assigned
  IF v_task.assigned_to IS NOT NULL AND v_task.points > 0 THEN
    PERFORM award_points(
      v_task.assigned_to,
      v_task.points,
      'Completed task: ' || v_task.title,
      'task',
      p_task_id
    );
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_family_members_family_id ON family_members(family_id);
CREATE INDEX IF NOT EXISTS idx_family_members_user_id ON family_members(user_id);
CREATE INDEX IF NOT EXISTS idx_tasks_family_id ON tasks(family_id);
CREATE INDEX IF NOT EXISTS idx_tasks_assigned_to ON tasks(assigned_to);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
CREATE INDEX IF NOT EXISTS idx_routines_family_id ON routines(family_id);
CREATE INDEX IF NOT EXISTS idx_routine_steps_routine_id ON routine_steps(routine_id);
CREATE INDEX IF NOT EXISTS idx_rewards_family_id ON rewards(family_id);
CREATE INDEX IF NOT EXISTS idx_points_history_member_id ON points_history(member_id);
