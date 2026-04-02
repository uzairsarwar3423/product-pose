-- supabase/seed.sql

-- Insert pose templates for clothing
INSERT INTO pose_templates (name, category, description, control_image_url, thumbnail_url, sort_order) VALUES
  ('Front View', 'clothing', 'Direct front angle, model facing camera', '/poses/front-control.png', '/poses/front.png', 1),
  ('Back View', 'clothing', 'Direct back angle, model facing away', '/poses/back-control.png', '/poses/back.png', 2),
  ('Left Side', 'clothing', 'Left profile view', '/poses/side-left-control.png', '/poses/side-left.png', 3),
  ('Right Side', 'clothing', 'Right profile view', '/poses/side-right-control.png', '/poses/side-right.png', 4),
  ('Three-Quarter Front', 'clothing', 'Angled front view (3/4)', '/poses/3q-front-control.png', '/poses/three-quarter-front.png', 5),
  ('Three-Quarter Back', 'clothing', 'Angled back view (3/4)', '/poses/3q-back-control.png', '/poses/three-quarter-back.png', 6);

-- Insert pose templates for shoes
INSERT INTO pose_templates (name, category, description, thumbnail_url, sort_order) VALUES
  ('Top View', 'shoes', 'Birds eye view from above', '/poses/shoes-top.png', 1),
  ('Side View', 'shoes', 'Profile view from side', '/poses/shoes-side.png', 2),
  ('Front View', 'shoes', 'Toe-on view', '/poses/shoes-front.png', 3),
  ('Back View', 'shoes', 'Heel view', '/poses/shoes-back.png', 4);
