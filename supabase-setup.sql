-- Supabase SQL Setup for Doodle Book
-- Run this in your Supabase project's SQL editor

-- Create notes table
CREATE TABLE IF NOT EXISTS notes (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  color INTEGER NOT NULL DEFAULT 0,
  pinned BOOLEAN NOT NULL DEFAULT false,
  deleted BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  user_id TEXT DEFAULT 'anonymous'
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_notes_user_id ON notes(user_id);
CREATE INDEX IF NOT EXISTS idx_notes_deleted ON notes(deleted);
CREATE INDEX IF NOT EXISTS idx_notes_updated_at ON notes(updated_at DESC);

-- Enable Row Level Security (optional - remove if you want public access)
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

-- Allow anonymous access (for demo purposes)
-- In production, you should implement proper authentication
CREATE POLICY "Allow anonymous read" ON notes
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow anonymous insert" ON notes
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow anonymous update" ON notes
  FOR UPDATE
  TO anon
  USING (true);

CREATE POLICY "Allow anonymous delete" ON notes
  FOR DELETE
  TO anon
  USING (true);
