-- Insert sample announcements data
-- Note: This assumes we have at least one staff member in the staff table

INSERT INTO announcements (title, content, category, priority, target_audience, published_at, expires_at) VALUES
('Semester Registration Now Open', 'All students are required to register for the upcoming semester by December 20, 2025. Late registration will incur additional fees of KES 5,000.', 'Academic', 'high', 'Students', '2025-12-07 09:00:00', '2025-12-20 23:59:59'),
('New Scholarship Opportunities', 'Applications are now open for merit-based scholarships for the 2026 academic year. Deadline: January 15, 2026.', 'Financial Aid', 'medium', 'Students', '2025-12-05 10:30:00', '2026-01-15 23:59:59'),
('Campus Safety Guidelines Updated', 'New campus safety protocols have been implemented. All students must review the updated guidelines on the student portal.', 'Safety', 'urgent', 'All', '2025-12-03 14:15:00', '2026-01-31 23:59:59'),
('Library Extended Hours', 'The library will extend operating hours during exam period (Dec 15-22). New hours: 6:00 AM - 11:00 PM daily.', 'Library', 'normal', 'Students', '2025-12-01 08:00:00', '2025-12-22 23:59:59'),
('Graduation Ceremony 2025', 'Graduation ceremony on December 18, 2025 at 10:00 AM. Confirm attendance by December 10.', 'Ceremony', 'high', 'Students', '2025-11-25 16:30:00', '2025-12-18 12:00:00');