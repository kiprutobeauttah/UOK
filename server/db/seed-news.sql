DELETE FROM news;

INSERT INTO news (title, content, summary, category, image_url, published_at) VALUES
(
  'Fall Semester Registration Now Open',
  'The University of Kenya is pleased to announce that registration for the Fall 2025 semester is now open for all students. This semester promises to be an exciting one with new courses, enhanced facilities, and expanded research opportunities.

Students can access the registration portal through their student accounts starting today. The registration period will remain open until August 15, 2025. We encourage all students to register early to secure their preferred course schedules.

New this semester includes introduction of 15 new elective courses across various departments, extended library hours during peak registration period, online advising sessions available for course selection guidance, and new student orientation programs for freshmen.

For any registration-related queries, please contact the Registrar Office at registrar@uok.edu or visit the Student Services Center during business hours.

Important Dates: Early Registration July 1-15, Regular Registration July 16 - August 15, Late Registration with fee August 16-22, Classes Begin August 25, 2025.',
  'Register for Fall 2025 courses now. New courses and enhanced facilities await students this semester.',
  'Academic',
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800',
  NOW()
),
(
  'New State-of-the-Art AI Research Laboratory Opens',
  'The University of Kenya proudly inaugurated its new Artificial Intelligence Research Laboratory in the Engineering building yesterday. The facility represents a KES 500 million investment in cutting-edge technology and research infrastructure.

The laboratory features high-performance computing cluster with 50 NVIDIA A100 GPUs, dedicated machine learning workstations for student projects, robotics testing area with industrial-grade equipment, virtual reality development suite, and quantum computing simulation environment.

Dr. James Ochieng, Dean of Engineering, stated that this laboratory positions UoK at the forefront of AI research in East Africa. Students and faculty will now have access to world-class facilities that rival those of leading global institutions.

The lab will support research in Natural Language Processing for African languages, Computer Vision applications in agriculture, Healthcare AI and diagnostic systems, Smart city infrastructure development, and Climate modeling and environmental monitoring.

Industry partners including Google, Microsoft, and Safaricom have committed to collaborative research projects and internship programs for students working in the facility.',
  'KES 500 million AI research facility opens with world-class computing infrastructure and industry partnerships.',
  'Research',
  'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800',
  NOW() - INTERVAL '2 days'
),
(
  'Student Innovation Challenge Winners Announced',
  'Three innovative projects have won top prizes at the annual Student Innovation Challenge, showcasing exceptional creativity and problem-solving skills among University of Kenya students.

First Place - SmartFarm AI: A team of Computer Science students developed an AI-powered agricultural monitoring system that uses drone imagery and soil sensors to optimize crop yields. The system has already been piloted on three farms in Kiambu County with impressive results showing 30% improvement in water efficiency.

Second Place - MediConnect: Medical students created a telemedicine platform specifically designed for rural healthcare delivery. The app connects patients in remote areas with specialists in Nairobi, featuring offline capability and support for local languages.

Third Place - EcoTrack: Environmental Science students built a community-based waste management tracking system that gamifies recycling and connects waste collectors with households. The platform has registered over 5,000 users in its pilot phase.

The winning teams received cash prizes totaling KES 2 million, mentorship from industry leaders, and incubation support at the university innovation hub. All projects will be showcased at the upcoming East African Technology Summit.',
  'Three innovative student projects win top prizes totaling KES 2 million at annual innovation challenge.',
  'Students',
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800',
  NOW() - INTERVAL '5 days'
),
(
  'Strategic Partnership with Global Tech Giants',
  'The University of Kenya has signed landmark memoranda of understanding with leading technology companies including IBM, Amazon Web Services, and Intel, marking a significant milestone in the institutions industry collaboration efforts.

The partnerships will provide UoK students with access to cloud computing credits worth over USD 1 million annually, professional certification programs at subsidized rates, internship placements at regional and global offices, guest lectures and workshops by industry experts, and joint research funding opportunities.

Vice Chancellor Prof. Mary Wanjiku emphasized that these partnerships bridge the gap between academic learning and industry requirements. Students will graduate not just with degrees, but with practical skills and certifications that employers value.

IBM will establish an Innovation Center on campus, while AWS will provide cloud infrastructure for university research projects. Intel has committed to donating hardware for the new Computer Engineering laboratory.

The first cohort of students will begin internships in January 2026, with applications opening next month through the Career Services portal.',
  'Landmark agreements with IBM, AWS, and Intel bring USD 1 million in resources and internship opportunities.',
  'Partnerships',
  'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800',
  NOW() - INTERVAL '1 week'
),
(
  'Distinguished Alumni Making Global Impact',
  'The University of Kenya celebrates the remarkable achievements of its alumni who are making significant contributions across various fields worldwide.

Dr. Sarah Kimani, Class of 2005, has been appointed Chief Medical Officer at a leading hospital in London. Her groundbreaking research in tropical diseases has earned her recognition from the World Health Organization.

James Mwangi, Class of 2008, recently led his fintech startup to a successful USD 50 million Series B funding round. His mobile banking platform now serves over 2 million users across East Africa.

Prof. Elizabeth Oduya, Class of 1998, has been awarded the prestigious MacArthur Fellowship for her work in sustainable agriculture. She currently leads a research team at MIT focused on climate-resilient crops.

These success stories demonstrate the quality of education and values instilled at UoK. The Alumni Association continues to strengthen connections between graduates and current students through mentorship programs and networking events.

The annual Alumni Homecoming is scheduled for November 15, 2025, where these distinguished graduates will share their experiences with current students.',
  'UoK graduates excel globally in medicine, technology, and research, earning international recognition.',
  'Alumni',
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800',
  NOW() - INTERVAL '10 days'
),
(
  'New Merit Scholarship Program Launched',
  'The University of Kenya has launched an expanded scholarship program aimed at supporting talented students from underserved communities across the country.

The new program, funded by a KES 200 million endowment from the university foundation and corporate partners, will provide full tuition coverage for 100 students annually, monthly stipends for living expenses, laptop and learning materials allowance, mentorship from faculty and industry professionals, and guaranteed internship placements.

Eligibility criteria include demonstrated academic excellence with minimum B+ in KCSE, financial need assessment, community involvement and leadership potential, and commitment to giving back through community service.

Applications are now open and will close on February 28, 2026. Shortlisted candidates will be invited for interviews in March, with final selections announced in April.

The scholarship covers all undergraduate programs, with special consideration for students pursuing STEM fields, healthcare, and education. Recipients are expected to maintain a minimum GPA of 3.0 and participate in community outreach programs.

For more information and to apply, visit the Financial Aid Office or access the online application portal at scholarships.uok.edu.',
  'KES 200 million scholarship fund to support 100 talented students annually from underserved communities.',
  'Scholarships',
  'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800',
  NOW() - INTERVAL '3 days'
),
(
  'Campus Sustainability Initiative Wins National Award',
  'The University of Kenya has been recognized with the National Environmental Excellence Award for its comprehensive campus sustainability initiative launched two years ago.

Key achievements include 60% reduction in carbon emissions through solar power installation, zero-waste dining halls with composting and recycling programs, electric shuttle buses replacing diesel fleet, rainwater harvesting systems providing 40% of campus water needs, and native plant gardens replacing water-intensive lawns.

The initiative has also integrated sustainability into the curriculum, with all students now required to complete an environmental literacy course. Student-led green clubs have planted over 10,000 trees in surrounding communities.

The award comes with a KES 10 million grant that will fund the next phase of the initiative, including installation of additional solar panels and creation of a campus biodiversity reserve.

UoK aims to achieve carbon neutrality by 2030, setting an example for other institutions in the region.',
  'University receives national recognition for achieving 60% carbon reduction and zero-waste dining facilities.',
  'Campus',
  'https://images.unsplash.com/photo-1518173946687-a4c036bc6c9f?w=800',
  NOW() - INTERVAL '4 days'
),
(
  'International Exchange Program Expands to 25 Countries',
  'The University of Kenya has announced the expansion of its international exchange program, now offering opportunities in 25 countries across five continents.

New partner universities include institutions in Germany, Japan, Brazil, South Korea, and Canada. Students can now spend a semester or full academic year abroad while earning credits toward their UoK degree.

Program highlights include tuition waiver at partner institutions, travel grants for qualifying students, language preparation courses, cultural orientation programs, and dedicated support staff at each location.

Last year, 150 UoK students participated in exchanges, while the university hosted 80 international students. The expanded program aims to double these numbers within three years.

Prof. Daniel Mutua, Director of International Programs, noted that global exposure is essential for todays graduates. Students return with new perspectives, language skills, and international networks that enhance their career prospects.

Information sessions will be held throughout October. Interested students should contact the International Office or attend the Study Abroad Fair on October 15.',
  'Exchange opportunities now available at partner universities across 25 countries on five continents.',
  'International',
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800',
  NOW() - INTERVAL '6 days'
);
