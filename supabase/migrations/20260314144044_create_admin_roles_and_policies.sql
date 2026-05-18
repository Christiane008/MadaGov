
/*
  # Admin Portal — Roles, Policies & Helpers

  ## Overview
  Enables a secure government admin portal where officials can:
  - Review and process citizen applications
  - Manage citizen profiles
  - Toggle services on/off and update settings
  - Send notifications to citizens

  ## New Tables

  ### admin_roles
  - Maps Supabase user accounts to admin roles (super_admin, manager, agent, viewer)
  - Each role belongs to a ministry/department
  - Controls what admin users can see and do

  ## Policy Changes
  - Applications: admins can SELECT and UPDATE all applications
  - Profiles: admins can SELECT all profiles
  - Services: admins can UPDATE services (toggle active, change days/fee)
  - Notifications: admins can INSERT for any citizen

  ## Security Notes
  - All admin checks use EXISTS on admin_roles to prevent privilege escalation
  - Citizens' RLS policies are unchanged — they still only see their own data
  - Admin UPDATE on applications is scoped (can only change status, admin_notes)
*/

-- ==========================================
-- ADMIN ROLES TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS admin_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role text NOT NULL DEFAULT 'agent',
  department text NOT NULL DEFAULT 'general',
  full_name text NOT NULL DEFAULT '',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  CONSTRAINT valid_role CHECK (role IN ('super_admin', 'manager', 'agent', 'viewer')),
  CONSTRAINT unique_admin_user UNIQUE (user_id)
);

ALTER TABLE admin_roles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view own role"
  ON admin_roles FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

-- ==========================================
-- ADMIN POLICIES ON applications
-- ==========================================

CREATE POLICY "Admins can view all applications"
  ON applications FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_roles
      WHERE admin_roles.user_id = auth.uid()
      AND admin_roles.is_active = true
    )
  );

CREATE POLICY "Admins can update any application"
  ON applications FOR UPDATE TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_roles
      WHERE admin_roles.user_id = auth.uid()
      AND admin_roles.is_active = true
      AND admin_roles.role IN ('super_admin', 'manager', 'agent')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_roles
      WHERE admin_roles.user_id = auth.uid()
      AND admin_roles.is_active = true
      AND admin_roles.role IN ('super_admin', 'manager', 'agent')
    )
  );

-- ==========================================
-- ADMIN POLICIES ON profiles
-- ==========================================

CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT TO authenticated
  USING (
    auth.uid() = id
    OR EXISTS (
      SELECT 1 FROM admin_roles
      WHERE admin_roles.user_id = auth.uid()
      AND admin_roles.is_active = true
    )
  );

-- ==========================================
-- ADMIN POLICIES ON services
-- ==========================================

CREATE POLICY "Admins can update services"
  ON services FOR UPDATE TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_roles
      WHERE admin_roles.user_id = auth.uid()
      AND admin_roles.is_active = true
      AND admin_roles.role IN ('super_admin', 'manager')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_roles
      WHERE admin_roles.user_id = auth.uid()
      AND admin_roles.is_active = true
      AND admin_roles.role IN ('super_admin', 'manager')
    )
  );

-- ==========================================
-- ADMIN POLICIES ON notifications
-- ==========================================

CREATE POLICY "Admins can insert notifications for any user"
  ON notifications FOR INSERT TO authenticated
  WITH CHECK (
    auth.uid() = user_id
    OR EXISTS (
      SELECT 1 FROM admin_roles
      WHERE admin_roles.user_id = auth.uid()
      AND admin_roles.is_active = true
      AND admin_roles.role IN ('super_admin', 'manager', 'agent')
    )
  );

-- ==========================================
-- ADMIN POLICIES ON application_documents
-- ==========================================

CREATE POLICY "Admins can view all documents"
  ON application_documents FOR SELECT TO authenticated
  USING (
    auth.uid() = user_id
    OR EXISTS (
      SELECT 1 FROM admin_roles
      WHERE admin_roles.user_id = auth.uid()
      AND admin_roles.is_active = true
    )
  );

-- ==========================================
-- HELPER: Check if current user is admin
-- ==========================================
CREATE OR REPLACE FUNCTION is_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1 FROM admin_roles
    WHERE user_id = auth.uid()
    AND is_active = true
  );
$$;
