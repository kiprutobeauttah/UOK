-- CockroachDB Schema for Campus Management System

-- Programs table
CREATE TABLE IF NOT EXISTS programs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  code VARCHAR(50) UNIQUE NOT NULL,
  degree_type VARCHAR(100),
  department VARCHAR(255),
  duration VARCHAR(50),
  description TEXT,
  requirements TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Units table
CREATE TABLE IF NOT EXISTS units (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  credits INT,
  hours VARCHAR(50),
  department VARCHAR(255),
  school VARCHAR(100),
  level VARCHAR(50),
  prerequisites VARCHAR(255),
  objectives TEXT[],
  assessment VARCHAR(500),
  instructor VARCHAR(255),
  schedule VARCHAR(255),
  capacity INT,
  enrolled INT DEFAULT 0,
  semester VARCHAR(50),
  program_id UUID REFERENCES programs(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Students table
CREATE TABLE IF NOT EXISTS students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id VARCHAR(50) UNIQUE NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  program_id UUID REFERENCES programs(id),
  year INT,
  gpa DECIMAL(3,2),
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Staff table
CREATE TABLE IF NOT EXISTS staff (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  staff_id VARCHAR(50) UNIQUE NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255),
  department VARCHAR(255),
  school VARCHAR(100),
  position VARCHAR(100),
  staff_type VARCHAR(50) DEFAULT 'faculty',
  phone VARCHAR(50),
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Staff-Unit assignments (which units a staff member teaches)
CREATE TABLE IF NOT EXISTS staff_units (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  staff_id UUID REFERENCES staff(id) ON DELETE CASCADE,
  unit_id UUID REFERENCES units(id) ON DELETE CASCADE,
  role VARCHAR(50) DEFAULT 'instructor',
  assigned_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(staff_id, unit_id)
);


-- Enrollments table (student-unit relationship)
CREATE TABLE IF NOT EXISTS enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES students(id),
  unit_id UUID REFERENCES units(id),
  grade VARCHAR(5),
  status VARCHAR(50) DEFAULT 'enrolled',
  enrolled_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(student_id, unit_id)
);

-- Announcements table
CREATE TABLE IF NOT EXISTS announcements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  category VARCHAR(100),
  priority VARCHAR(50) DEFAULT 'normal',
  target_audience VARCHAR(100),
  author_id UUID REFERENCES staff(id),
  published_at TIMESTAMPTZ DEFAULT now(),
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- News table
CREATE TABLE IF NOT EXISTS news (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  summary TEXT,
  category VARCHAR(100),
  image_url VARCHAR(500),
  author_id UUID REFERENCES staff(id),
  published_at TIMESTAMPTZ DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Library books table
CREATE TABLE IF NOT EXISTS books (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  isbn VARCHAR(20) UNIQUE,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255),
  publisher VARCHAR(255),
  category VARCHAR(100),
  copies_total INT DEFAULT 1,
  copies_available INT DEFAULT 1,
  location VARCHAR(100),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Book borrowings table
CREATE TABLE IF NOT EXISTS borrowings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  book_id UUID REFERENCES books(id),
  student_id UUID REFERENCES students(id),
  borrowed_at TIMESTAMPTZ DEFAULT now(),
  due_date TIMESTAMPTZ NOT NULL,
  returned_at TIMESTAMPTZ,
  status VARCHAR(50) DEFAULT 'borrowed'
);

-- Academic calendar table
CREATE TABLE IF NOT EXISTS academic_calendar (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  event_type VARCHAR(100),
  start_date DATE NOT NULL,
  end_date DATE,
  semester VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Fee structures table
CREATE TABLE IF NOT EXISTS fee_structures (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  program_id UUID REFERENCES programs(id),
  fee_type VARCHAR(100) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  semester VARCHAR(50),
  academic_year VARCHAR(20),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_units_program ON units(program_id);
CREATE INDEX IF NOT EXISTS idx_units_school ON units(school);
CREATE INDEX IF NOT EXISTS idx_students_program ON students(program_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_student ON enrollments(student_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_unit ON enrollments(unit_id);
CREATE INDEX IF NOT EXISTS idx_announcements_published ON announcements(published_at);
CREATE INDEX IF NOT EXISTS idx_news_published ON news(published_at);
CREATE INDEX IF NOT EXISTS idx_borrowings_student ON borrowings(student_id);
CREATE INDEX IF NOT EXISTS idx_borrowings_status ON borrowings(status);
