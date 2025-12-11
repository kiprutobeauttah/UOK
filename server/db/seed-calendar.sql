-- Seed data for academic_calendar table

INSERT INTO academic_calendar (title, description, event_type, start_date, end_date, semester) VALUES
-- Semester 1 Events (September - December 2025)
('Registration & Orientation', 'New and returning student registration and orientation week', 'registration', '2025-09-01', '2025-09-07', 'Semester 1'),
('Classes Begin', 'First day of classes for Semester 1', 'classes', '2025-09-08', '2025-09-08', 'Semester 1'),
('Moi Day', 'Public holiday - University closed', 'holiday', '2025-10-10', '2025-10-10', 'Semester 1'),
('Mashujaa Day', 'Public holiday - University closed', 'holiday', '2025-10-20', '2025-10-20', 'Semester 1'),
('Mid-Semester Break', 'Mid-semester break for all students', 'break', '2025-11-10', '2025-11-14', 'Semester 1'),
('Jamhuri Day', 'Public holiday - University closed', 'holiday', '2025-12-12', '2025-12-12', 'Semester 1'),
('End of Semester Exams', 'Final examinations for Semester 1', 'exam', '2025-12-15', '2025-12-19', 'Semester 1'),
('Semester 1 Ends', 'Last day of Semester 1', 'classes', '2025-12-20', '2025-12-20', 'Semester 1'),

-- Semester 2 Events (January - April 2026)
('Registration', 'Student registration for Semester 2', 'registration', '2026-01-11', '2026-01-17', 'Semester 2'),
('Classes Begin', 'First day of classes for Semester 2', 'classes', '2026-01-18', '2026-01-18', 'Semester 2'),
('Mid-Semester Break', 'Mid-semester break for all students', 'break', '2026-03-09', '2026-03-13', 'Semester 2'),
('Good Friday', 'Public holiday - University closed', 'holiday', '2026-04-03', '2026-04-03', 'Semester 2'),
('Easter Monday', 'Public holiday - University closed', 'holiday', '2026-04-06', '2026-04-06', 'Semester 2'),
('End of Semester Exams', 'Final examinations for Semester 2', 'exam', '2026-04-20', '2026-04-24', 'Semester 2'),
('Semester 2 Ends', 'Last day of Semester 2', 'classes', '2026-04-25', '2026-04-25', 'Semester 2'),

-- Semester 3 Events (May - August 2026)
('Labour Day', 'Public holiday - University closed', 'holiday', '2026-05-01', '2026-05-01', 'Semester 3'),
('Registration', 'Student registration for Semester 3', 'registration', '2026-05-04', '2026-05-10', 'Semester 3'),
('Classes Begin', 'First day of classes for Semester 3', 'classes', '2026-05-11', '2026-05-11', 'Semester 3'),
('Madaraka Day', 'Public holiday - University closed', 'holiday', '2026-06-01', '2026-06-01', 'Semester 3'),
('Mid-Semester Break', 'Mid-semester break for all students', 'break', '2026-07-06', '2026-07-10', 'Semester 3'),
('Eid al-Adha', 'Public holiday - University closed', 'holiday', '2026-08-10', '2026-08-10', 'Semester 3'),
('End of Semester Exams', 'Final examinations for Semester 3', 'exam', '2026-08-17', '2026-08-21', 'Semester 3'),
('Semester 3 Ends', 'Last day of Semester 3', 'classes', '2026-08-22', '2026-08-22', 'Semester 3'),
('Inter-Semester Break', 'Break between academic years', 'break', '2026-08-23', '2026-08-31', 'Semester 3'),

-- Important Academic Dates
('Applications Open', 'University applications open for 2026 intake', 'application', '2025-01-15', '2025-01-15', 'General'),
('Application Deadline', 'Final deadline for university applications', 'application', '2025-03-31', '2025-03-31', 'General'),
('Admission Letters Sent', 'Admission letters sent to successful applicants', 'admission', '2025-05-15', '2025-05-15', 'General'),
('Academic Year Begins', 'Start of 2025/2026 academic year', 'academic', '2025-09-01', '2025-09-01', 'General'),
('Graduation Ceremony', 'Annual graduation ceremony', 'graduation', '2025-12-18', '2025-12-18', 'General'),

-- Public Holidays
('New Year Day', 'Public holiday - University closed', 'holiday', '2026-01-01', '2026-01-01', 'General'),
('Christmas Day', 'Public holiday - University closed', 'holiday', '2025-12-25', '2025-12-25', 'General'),
('Boxing Day', 'Public holiday - University closed', 'holiday', '2025-12-26', '2025-12-26', 'General');