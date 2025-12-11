-- Seed data for announcements table

-- First, let's get a staff member ID to use as author
-- We'll use the first staff member from the staff table

INSERT INTO announcements (title, content, category, priority, target_audience, author_id, published_at, expires_at) VALUES
(
  'Semester Registration Now Open',
  'All students are required to register for the upcoming semester by December 20, 2025. Late registration will incur additional fees of KES 5,000. Please ensure you have cleared all outstanding fees before attempting to register. Registration can be done through the student portal or at the registrar''s office.',
  'Academic',
  'high',
  'Students',
  (SELECT id FROM staff LIMIT 1),
  '2025-12-07 09:00:00',
  '2025-12-20 23:59:59'
),
(
  'New Scholarship Opportunities Available',
  'Applications are now open for merit-based scholarships for the 2026 academic year. Scholarships cover up to 75% of tuition fees for qualifying students. Eligibility criteria include a minimum GPA of 3.5 and demonstrated financial need. Application deadline: January 15, 2026.',
  'Financial Aid',
  'medium',
  'Students',
  (SELECT id FROM staff LIMIT 1),
  '2025-12-05 10:30:00',
  '2026-01-15 23:59:59'
),
(
  'Campus Safety Guidelines Updated',
  'New campus safety protocols have been implemented effective immediately. All students and staff must review the updated guidelines on the student portal. Key changes include new visitor registration procedures and updated emergency contact numbers. Compliance is mandatory for all campus community members.',
  'Safety',
  'urgent',
  'All',
  (SELECT id FROM staff LIMIT 1),
  '2025-12-03 14:15:00',
  '2026-01-31 23:59:59'
),
(
  'Library Extended Hours During Exam Period',
  'The university library will extend its operating hours during the examination period from December 15-22, 2025. New hours: Monday-Sunday 6:00 AM - 11:00 PM. Additional study spaces have been made available in the main hall. Silent study zones will be strictly enforced.',
  'Library',
  'normal',
  'Students',
  (SELECT id FROM staff LIMIT 1),
  '2025-12-01 08:00:00',
  '2025-12-22 23:59:59'
),
(
  'Staff Development Workshop - Digital Teaching Tools',
  'All faculty members are invited to attend a workshop on digital teaching tools and online pedagogy. The workshop will be held on December 15, 2025, from 9:00 AM - 4:00 PM in the Faculty Development Center. Lunch will be provided. RSVP required by December 12.',
  'Professional Development',
  'medium',
  'Staff',
  (SELECT id FROM staff LIMIT 1),
  '2025-11-28 11:00:00',
  '2025-12-15 16:00:00'
),
(
  'Graduation Ceremony 2025 - Important Information',
  'The 2025 graduation ceremony will be held on December 18, 2025, at 10:00 AM in the University Auditorium. Graduating students must confirm attendance by December 10. Academic regalia can be collected from the bookstore starting December 15. Family members are welcome (maximum 4 guests per graduate).',
  'Ceremony',
  'high',
  'Students',
  (SELECT id FROM staff LIMIT 1),
  '2025-11-25 16:30:00',
  '2025-12-18 12:00:00'
);