CREATE TABLE german_universities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  city text NOT NULL,
  state text NOT NULL,
  type text NOT NULL CHECK (type IN ('public', 'private')),
  tuition_fees text NOT NULL,
  language text NOT NULL,
  programs text[] NOT NULL,
  ranking text,
  website text,
  description text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE german_universities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "select_universities_public" ON german_universities FOR SELECT
  TO public USING (true);

INSERT INTO german_universities (name, city, state, type, tuition_fees, language, programs, ranking, website, description) VALUES
('Technical University of Munich', 'Munich', 'Bavaria', 'public', 'nominal semester fee (~€85)', 'English/German', ARRAY['Computer Science', 'Data Engineering', 'Artificial Intelligence', 'Automotive Engineering', 'Mechanical Engineering'], 'QS #37', 'https://www.tum.de', 'One of Europe''s top universities, known for engineering and technology.'),
('Ludwig Maximilian University of Munich', 'Munich', 'Bavaria', 'public', 'nominal semester fee (~€85)', 'English/German', ARRAY['Physics', 'Chemistry', 'Biology', 'Economics', 'Psychology', 'Computer Science'], 'QS #64', 'https://www.uni-muenchen.de', 'Leading research university with strong programs in natural sciences and humanities.'),
('Heidelberg University', 'Heidelberg', 'Baden-Württemberg', 'public', 'nominal semester fee (~€150)', 'English/German', ARRAY['Medicine', 'Law', 'Molecular Biosciences', 'Economics', 'Computer Science', 'Physics'], 'QS #87', 'https://www.uni-heidelberg.de', 'Germany''s oldest university, renowned for medical research and life sciences.'),
('Humboldt University of Berlin', 'Berlin', 'Berlin', 'public', 'nominal semester fee (~€300)', 'English/German', ARRAY['Business Administration', 'Computer Science', 'Economics', 'Philosophy', 'Physics', 'Mathematics'], 'QS #120', 'https://www.hu-berlin.de', 'Historic university in the heart of Berlin with strong research programs.'),
('RWTH Aachen University', 'Aachen', 'North Rhine-Westphalia', 'public', 'nominal semester fee (~€300)', 'English/German', ARRAY['Mechanical Engineering', 'Electrical Engineering', 'Computer Science', 'Industrial Engineering', 'Materials Science'], 'QS #147', 'https://www.rwth-aachen.de', 'Germany''s largest technical university, famous for engineering excellence.'),
('University of Freiburg', 'Freiburg', 'Baden-Württemberg', 'public', 'nominal semester fee (~€150)', 'English/German', ARRAY['Environmental Sciences', 'Renewable Energy', 'Computer Science', 'Biology', 'Economics'], 'QS #217', 'https://www.uni-freiburg.de', 'Research university known for sustainability and environmental programs.'),
('TU Berlin', 'Berlin', 'Berlin', 'public', 'nominal semester fee (~€300)', 'English/German', ARRAY['Computer Science', 'Urban Planning', 'Engineering', 'Architecture', 'Business'], 'QS #158', 'https://www.tu-berlin.de', 'Major technical university in Berlin with diverse international programs.'),
('University of Stuttgart', 'Stuttgart', 'Baden-Württemberg', 'public', 'nominal semester fee (~€150)', 'English/German', ARRAY['Aerospace Engineering', 'Automotive Engineering', 'Computer Science', 'Civil Engineering', 'Architecture'], 'QS #173', 'https://www.uni-stuttgart.de', 'Technical university specializing in engineering and mobility.'),
('TU Dresden', 'Dresden', 'Saxony', 'public', 'nominal semester fee (~€200)', 'English/German', ARRAY['Computer Science', 'Electrical Engineering', 'Mechanical Engineering', 'Information Systems', 'Physics'], 'QS #183', 'https://www.tu-dresden.de', 'One of the largest technical universities in eastern Germany.'),
('Leipzig University', 'Leipzig', 'Saxony', 'public', 'nominal semester fee (~€200)', 'English/German', ARRAY['Business Administration', 'Physics', 'Chemistry', 'International Relations', 'Computer Science'], 'QS #264', 'https://www.uni-leipzig.de', 'Historic university with strong programs in sciences and humanities.'),
('ESMT Berlin', 'Berlin', 'Berlin', 'private', 'approx. €40,000 total', 'English', ARRAY['MBA', 'Master in Management', 'Master in Business Analytics'], 'Global Top 100 MBA', 'https://www.esmt.org', 'Top-ranked business school in Berlin offering English-only programs.'),
('Frankfurt School of Finance & Management', 'Frankfurt', 'Hesse', 'private', 'approx. €39,000 total', 'English', ARRAY['MBA', 'Master in Finance', 'Master in Management'], 'FT Ranked', 'https://www.frankfurt-school.de', 'Leading business school specializing in finance and management.'),
('Hertie School', 'Berlin', 'Berlin', 'private', 'approx. €32,000 total', 'English', ARRAY['Master of Public Policy', 'Master in International Affairs', 'Data Science for Public Policy'], 'Top Public Policy School', 'https://www.hertie-school.org', 'Specialized in public policy and governance studies.'),
('University of Bonn', 'Bonn', 'North Rhine-Westphalia', 'public', 'nominal semester fee (~€300)', 'English/German', ARRAY['Agricultural Sciences', 'Economics', 'Computer Science', 'Mathematics', 'Physics'], 'QS #227', 'https://www.uni-bonn.de', 'Research university with strong programs in mathematics and economics.'),
('FAU Erlangen-Nürnberg', 'Erlangen', 'Bavaria', 'public', 'nominal semester fee (~€100)', 'English/German', ARRAY['Artificial Intelligence', 'Medical Engineering', 'Computer Science', 'Advanced Materials', 'Chemical Engineering'], 'QS #259', 'https://www.fau.de', 'Innovative university strong in AI and medical engineering.');
