import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faGraduationCap, 
  faBook, 
  faUserGraduate,
  faChalkboardTeacher,
  faFlask,
  faUsers,
  faBuilding,
  faNewspaper,
  faPhone,
  faEnvelope,
  faMapMarkerAlt,
  faCalendar,
  faFileAlt,
  faLaptop,
  faAward,
  faGlobe,
  faChevronRight
} from '@fortawesome/free-solid-svg-icons'
import { 
  faFacebook, 
  faTwitter, 
  faLinkedin,
  faInstagram,
  faYoutube
} from '@fortawesome/free-brands-svg-icons'

import { useState } from 'react'
import AboutUs from './pages/AboutUs'
import Admissions from './pages/Admissions'
import Academics from './pages/Academics'
import Research from './pages/Research'
import CampusLife from './pages/CampusLife'
import Contact from './pages/Contact'
import Programs from './pages/Programs'
import News from './pages/News'
import Announcements from './pages/Announcements'
import StudentPortal from './pages/StudentPortal'
import StaffPortal from './pages/StaffPortal'
import Library from './pages/Library'
import LibraryPortal from './pages/LibraryPortal'
import ApplicationForm from './pages/ApplicationForm'
import AcademicCalendar from './pages/AcademicCalendar'

function Landing({ 
  onGetStarted, 
  onNavigateToAbout, 
  onNavigateToAdmissions, 
  onNavigateToAcademics, 
  onNavigateToResearch,
  onNavigateToCampusLife,
  onNavigateToLibrary,
  onNavigateToLibraryLogin,
  onNavigateToContact,
  onNavigateToPrograms,
  onNavigateToNews,
  onNavigateToAnnouncements,
  onNavigateToHome,
  onNavigateToStaffPortal,
  onNavigateToCalendar
}) {

  return (
    <div className="min-h-screen bg-white">
      {/* Top Bar */}
      <div className="bg-[#8B1A1A] text-white py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex gap-6">
            <span className="flex items-center gap-2">
              <FontAwesomeIcon icon={faEnvelope} />
              info@uok.ac.ke
            </span>
            <span className="flex items-center gap-2">
              <FontAwesomeIcon icon={faPhone} />
              +254 700 000 000
            </span>
            <span className="flex items-center gap-2">
              <FontAwesomeIcon icon={faMapMarkerAlt} />
              Nairobi, Kenya
            </span>
          </div>
          <div className="flex gap-3">
            <button className="hover:text-gray-300">
              <FontAwesomeIcon icon={faFacebook} />
            </button>
            <button className="hover:text-gray-300">
              <FontAwesomeIcon icon={faTwitter} />
            </button>
            <button className="hover:text-gray-300">
              <FontAwesomeIcon icon={faLinkedin} />
            </button>
            <button className="hover:text-gray-300">
              <FontAwesomeIcon icon={faInstagram} />
            </button>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-[#8B1A1A] text-white px-4 py-2 font-bold text-2xl rounded">
                <FontAwesomeIcon icon={faGraduationCap} />
              </div>
              <div>
                <div className="font-bold text-2xl text-[#8B1A1A]">University of Kenya</div>
                <div className="text-sm text-gray-600">Excellence in Education Since 1970</div>
              </div>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={onGetStarted}
                className="px-6 py-3 bg-[#8B1A1A] text-white rounded-lg hover:bg-[#6B0F0F] transition font-semibold"
              >
                Student Portal
              </button>
              <button 
                onClick={onNavigateToStaffPortal}
                className="px-6 py-3 bg-[#1A4D8B] text-white rounded-lg hover:bg-[#0F2E6B] transition font-semibold"
              >
                Staff Portal
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-[#6B0F0F] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex gap-8 py-4 text-sm font-medium">
            <li 
              onClick={onNavigateToHome}
              className="hover:text-gray-300 cursor-pointer transition"
            >
              Home
            </li>
            <li 
              onClick={onNavigateToAbout}
              className="hover:text-gray-300 cursor-pointer transition"
            >
              About Us
            </li>
            <li 
              onClick={onNavigateToAdmissions}
              className="hover:text-gray-300 cursor-pointer transition"
            >
              Admissions
            </li>
            <li 
              onClick={onNavigateToAcademics}
              className="hover:text-gray-300 cursor-pointer transition"
            >
              Academics
            </li>
            <li 
              onClick={onNavigateToResearch}
              className="hover:text-gray-300 cursor-pointer transition"
            >
              Research
            </li>
            <li 
              onClick={onNavigateToCampusLife}
              className="hover:text-gray-300 cursor-pointer transition"
            >
              Campus Life
            </li>
            <li 
              onClick={() => onNavigateToLibrary()}
              className="hover:text-gray-300 cursor-pointer transition"
            >
              Library
            </li>
            <li 
              onClick={onNavigateToContact}
              className="hover:text-gray-300 cursor-pointer transition"
            >
              Contact
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative bg-cover bg-center h-[600px]" style={{
        backgroundImage: 'linear-gradient(rgba(139, 26, 26, 0.75), rgba(107, 15, 15, 0.85)), url(https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600)',
        backgroundBlendMode: 'multiply'
      }}>
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center">
          <div className="text-white max-w-3xl">
            <h1 className="text-6xl font-bold mb-6 leading-tight">
              Welcome to<br />University of Kenya
            </h1>
            <p className="text-2xl mb-8 text-white/95">
              Empowering minds, shaping futures. Join Kenya's leading institution for academic excellence, 
              innovation, and research.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={onGetStarted}
                className="px-8 py-4 bg-white text-[#8B1A1A] rounded-lg hover:bg-gray-100 transition font-bold text-lg shadow-xl"
              >
                Apply Now
              </button>
              <button 
                onClick={onNavigateToPrograms}
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white/10 transition font-bold text-lg"
              >
                Explore Programs
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Links Bar */}
      <div className="bg-[#8B1A1A] py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <button 
              onClick={onGetStarted}
              className="bg-white/10 hover:bg-white/20 text-white py-4 px-6 rounded-lg transition flex flex-col items-center gap-2"
            >
              <FontAwesomeIcon icon={faLaptop} className="text-2xl" />
              <span className="text-sm font-semibold">Student Portal</span>
            </button>
            <button 
              onClick={onNavigateToAdmissions}
              className="bg-white/10 hover:bg-white/20 text-white py-4 px-6 rounded-lg transition flex flex-col items-center gap-2"
            >
              <FontAwesomeIcon icon={faFileAlt} className="text-2xl" />
              <span className="text-sm font-semibold">Apply Online</span>
            </button>
            <button 
              onClick={onNavigateToLibrary}
              className="bg-white/10 hover:bg-white/20 text-white py-4 px-6 rounded-lg transition flex flex-col items-center gap-2"
            >
              <FontAwesomeIcon icon={faBook} className="text-2xl" />
              <span className="text-sm font-semibold">E-Library</span>
            </button>
            <button 
              onClick={onNavigateToCalendar}
              className="bg-white/10 hover:bg-white/20 text-white py-4 px-6 rounded-lg transition flex flex-col items-center gap-2"
            >
              <FontAwesomeIcon icon={faCalendar} className="text-2xl" />
              <span className="text-sm font-semibold">Academic Calendar</span>
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white py-4 px-6 rounded-lg transition flex flex-col items-center gap-2">
              <FontAwesomeIcon icon={faEnvelope} className="text-2xl" />
              <span className="text-sm font-semibold">Webmail</span>
            </button>
          </div>
        </div>
      </div>

      {/* Welcome Section with Sidebar */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Welcome to University of Kenya</h2>
              <p className="text-gray-700 text-lg mb-4 leading-relaxed">
                The University of Kenya is a premier institution of higher learning committed to excellence in teaching, 
                research, and community service. Established in 1970, we have grown to become one of East Africa's leading 
                universities, offering a wide range of undergraduate and postgraduate programs.
              </p>
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                Our mission is to provide quality education that transforms lives and contributes to national development. 
                With state-of-the-art facilities, experienced faculty, and a vibrant campus community, UoK offers an 
                unparalleled learning experience.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white p-4 rounded-lg shadow text-center">
                  <div className="text-3xl font-bold text-[#8B1A1A] mb-1">15,000+</div>
                  <div className="text-gray-600 text-sm">Students</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow text-center">
                  <div className="text-3xl font-bold text-[#8B1A1A] mb-1">800+</div>
                  <div className="text-gray-600 text-sm">Faculty</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow text-center">
                  <div className="text-3xl font-bold text-[#8B1A1A] mb-1">50+</div>
                  <div className="text-gray-600 text-sm">Programs</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow text-center">
                  <div className="text-3xl font-bold text-[#8B1A1A] mb-1">98%</div>
                  <div className="text-gray-600 text-sm">Success Rate</div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Announcements */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-[#8B1A1A] text-white px-4 py-3 font-bold">
                  <FontAwesomeIcon icon={faNewspaper} className="mr-2" />
                  Latest Announcements
                </div>
                <div className="p-4 space-y-3">
                  <div className="border-b pb-3">
                    <div className="text-sm text-gray-500 mb-1">Dec 7, 2025</div>
                    <button 
                      onClick={onNavigateToAnnouncements}
                      className="text-[#8B1A1A] hover:underline font-medium text-left"
                    >
                      Semester Registration Now Open
                    </button>
                  </div>
                  <div className="border-b pb-3">
                    <div className="text-sm text-gray-500 mb-1">Dec 5, 2025</div>
                    <button 
                      onClick={onNavigateToAnnouncements}
                      className="text-[#8B1A1A] hover:underline font-medium text-left"
                    >
                      New Scholarship Opportunities
                    </button>
                  </div>
                  <div className="pb-3">
                    <div className="text-sm text-gray-500 mb-1">Dec 3, 2025</div>
                    <button 
                      onClick={onNavigateToAnnouncements}
                      className="text-[#8B1A1A] hover:underline font-medium text-left"
                    >
                      Campus Safety Guidelines Updated
                    </button>
                  </div>
                  <button 
                    onClick={onNavigateToAnnouncements}
                    className="text-[#8B1A1A] font-semibold text-sm hover:underline"
                  >
                    View All Announcements →
                  </button>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-[#6B0F0F] text-white px-4 py-3 font-bold">
                  Quick Actions
                </div>
                <div className="p-4 space-y-2">
                  <button 
                    onClick={onNavigateToAdmissions}
                    className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded flex items-center justify-between transition"
                  >
                    <span className="font-medium text-gray-700">Apply for Admission</span>
                    <FontAwesomeIcon icon={faChevronRight} className="text-gray-400" />
                  </button>
                  <button 
                    onClick={onNavigateToPrograms}
                    className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded flex items-center justify-between transition"
                  >
                    <span className="font-medium text-gray-700">Download Prospectus</span>
                    <FontAwesomeIcon icon={faChevronRight} className="text-gray-400" />
                  </button>
                  <button 
                    onClick={onNavigateToAdmissions}
                    className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded flex items-center justify-between transition"
                  >
                    <span className="font-medium text-gray-700">Fee Structure</span>
                    <FontAwesomeIcon icon={faChevronRight} className="text-gray-400" />
                  </button>
                  <button 
                    onClick={onNavigateToCampusLife}
                    className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded flex items-center justify-between transition"
                  >
                    <span className="font-medium text-gray-700">Campus Virtual Tour</span>
                    <FontAwesomeIcon icon={faChevronRight} className="text-gray-400" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>



      {/* Academic Programs */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Academic Programs</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg">Explore our diverse range of undergraduate and graduate programs</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg hover:shadow-xl transition cursor-pointer border-t-4 border-[#8B1A1A]">
              <FontAwesomeIcon icon={faChalkboardTeacher} className="text-5xl text-[#8B1A1A] mb-4" />
              <h3 className="text-2xl font-bold mb-3">School of Education</h3>
              <p className="text-gray-600 mb-4">
                Teacher Training, Educational Leadership, Curriculum Development, and Special Education
              </p>
              <button 
                onClick={onNavigateToPrograms}
                className="text-[#8B1A1A] font-semibold hover:underline"
              >
                Learn More →
              </button>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg hover:shadow-xl transition cursor-pointer border-t-4 border-[#8B1A1A]">
              <FontAwesomeIcon icon={faLaptop} className="text-5xl text-[#8B1A1A] mb-4" />
              <h3 className="text-2xl font-bold mb-3">School of Computing</h3>
              <p className="text-gray-600 mb-4">
                Computer Science, Information Technology, Software Engineering, Data Science, and Cybersecurity
              </p>
              <button 
                onClick={onNavigateToPrograms}
                className="text-[#8B1A1A] font-semibold hover:underline"
              >
                Learn More →
              </button>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg hover:shadow-xl transition cursor-pointer border-t-4 border-[#8B1A1A]">
              <FontAwesomeIcon icon={faUserGraduate} className="text-5xl text-[#8B1A1A] mb-4" />
              <h3 className="text-2xl font-bold mb-3">School of Engineering</h3>
              <p className="text-gray-600 mb-4">
                Civil, Mechanical, Electrical, Software Engineering, and Architecture
              </p>
              <button 
                onClick={onNavigateToPrograms}
                className="text-[#8B1A1A] font-semibold hover:underline"
              >
                Learn More →
              </button>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg hover:shadow-xl transition cursor-pointer border-t-4 border-[#8B1A1A]">
              <FontAwesomeIcon icon={faBook} className="text-5xl text-[#8B1A1A] mb-4" />
              <h3 className="text-2xl font-bold mb-3">School of Law</h3>
              <p className="text-gray-600 mb-4">
                Bachelor of Laws, Master of Laws, Legal Practice, International Law, and Human Rights
              </p>
              <button 
                onClick={onNavigateToPrograms}
                className="text-[#8B1A1A] font-semibold hover:underline"
              >
                Learn More →
              </button>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg hover:shadow-xl transition cursor-pointer border-t-4 border-[#8B1A1A]">
              <FontAwesomeIcon icon={faFlask} className="text-5xl text-[#8B1A1A] mb-4" />
              <h3 className="text-2xl font-bold mb-3">School of Nursing</h3>
              <p className="text-gray-600 mb-4">
                Bachelor of Nursing, Master of Nursing, Clinical Practice, Community Health, and Nursing Research
              </p>
              <button 
                onClick={onNavigateToPrograms}
                className="text-[#8B1A1A] font-semibold hover:underline"
              >
                Learn More →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose UoK */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose University of Kenya?</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-20 h-20 bg-[#8B1A1A] rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faAward} className="text-3xl text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Accredited Programs</h3>
              <p className="text-gray-600">
                All our programs are accredited by relevant professional bodies and recognized internationally.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-20 h-20 bg-[#8B1A1A] rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faChalkboardTeacher} className="text-3xl text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Expert Faculty</h3>
              <p className="text-gray-600">
                Learn from experienced professors and industry professionals with proven track records.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-20 h-20 bg-[#8B1A1A] rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faGlobe} className="text-3xl text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Global Partnerships</h3>
              <p className="text-gray-600">
                Exchange programs and collaborations with universities worldwide for global exposure.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-20 h-20 bg-[#8B1A1A] rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faBuilding} className="text-3xl text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Modern Facilities</h3>
              <p className="text-gray-600">
                State-of-the-art laboratories, libraries, and learning spaces equipped with latest technology.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* News & Events */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest News & Events</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'UoK Hosts International Research Conference', date: 'Dec 15, 2025', category: 'Research' },
              { title: 'New Engineering Lab Opens on Campus', date: 'Dec 10, 2025', category: 'Facilities' },
              { title: 'Student Innovation Challenge Winners Announced', date: 'Dec 5, 2025', category: 'Students' }
            ].map((news, i) => (
              <div key={i} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                <div className="h-48 bg-gradient-to-br from-[#8B1A1A] to-[#6B0F0F]"></div>
                <div className="p-6">
                  <div className="text-[#8B1A1A] text-sm font-semibold mb-2">{news.category}</div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">{news.title}</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">{news.date}</span>
                    <button 
                      onClick={onNavigateToNews}
                      className="text-[#8B1A1A] font-semibold hover:underline"
                    >
                      Read More →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* About */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-[#8B1A1A] text-white px-3 py-2 font-bold text-xl rounded">
                  <FontAwesomeIcon icon={faGraduationCap} />
                </div>
                <div>
                  <div className="font-bold text-lg">University of Kenya</div>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Excellence in Education Since 1970. Transforming lives through quality education and research.
              </p>
              <div className="flex gap-3">
                <button className="w-10 h-10 bg-gray-800 rounded hover:bg-[#8B1A1A] flex items-center justify-center transition">
                  <FontAwesomeIcon icon={faFacebook} />
                </button>
                <button className="w-10 h-10 bg-gray-800 rounded hover:bg-[#8B1A1A] flex items-center justify-center transition">
                  <FontAwesomeIcon icon={faTwitter} />
                </button>
                <button className="w-10 h-10 bg-gray-800 rounded hover:bg-[#8B1A1A] flex items-center justify-center transition">
                  <FontAwesomeIcon icon={faLinkedin} />
                </button>
                <button className="w-10 h-10 bg-gray-800 rounded hover:bg-[#8B1A1A] flex items-center justify-center transition">
                  <FontAwesomeIcon icon={faYoutube} />
                </button>
                <button className="w-10 h-10 bg-gray-800 rounded hover:bg-[#8B1A1A] flex items-center justify-center transition">
                  <FontAwesomeIcon icon={faInstagram} />
                </button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li 
                  onClick={onNavigateToAbout}
                  className="hover:text-white cursor-pointer transition"
                >
                  About Us
                </li>
                <li 
                  onClick={onNavigateToAdmissions}
                  className="hover:text-white cursor-pointer transition"
                >
                  Admissions
                </li>
                <li 
                  onClick={onNavigateToPrograms}
                  className="hover:text-white cursor-pointer transition"
                >
                  Academic Programs
                </li>
                <li 
                  onClick={onNavigateToResearch}
                  className="hover:text-white cursor-pointer transition"
                >
                  Research
                </li>
                <li 
                  onClick={onNavigateToCampusLife}
                  className="hover:text-white cursor-pointer transition"
                >
                  Campus Life
                </li>
                <li className="hover:text-white cursor-pointer transition">Alumni</li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-bold text-lg mb-4">Resources</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li 
                  onClick={onNavigateToLibrary}
                  className="hover:text-white cursor-pointer transition"
                >
                  E-Library
                </li>
                <li 
                  onClick={onGetStarted}
                  className="hover:text-white cursor-pointer transition"
                >
                  Student Portal
                </li>
                <li 
                  onClick={onNavigateToStaffPortal}
                  className="hover:text-white cursor-pointer transition"
                >
                  Staff Portal
                </li>
                <li 
                  onClick={onNavigateToCalendar}
                  className="hover:text-white cursor-pointer transition"
                >
                  Academic Calendar
                </li>
                <li className="hover:text-white cursor-pointer transition">Downloads</li>
                <li className="hover:text-white cursor-pointer transition">Tenders</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold text-lg mb-4">Contact Us</h3>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex items-start gap-2">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="mt-1" />
                  <span>University Way, P.O. Box 12345<br />Nairobi, Kenya</span>
                </li>
                <li className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faPhone} />
                  <span>+254 700 000 000</span>
                </li>
                <li className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faEnvelope} />
                  <span>info@uok.ac.ke</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 text-center">
            <p className="text-gray-400 text-sm">
              © 2025 University of Kenya. All Rights Reserved. | 
              <a href="#" className="hover:text-white ml-2">Privacy Policy</a> | 
              <a href="#" className="hover:text-white ml-2">Terms of Service</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function App() {
  const [currentView, setCurrentView] = useState('landing')

  const renderPage = () => {
    switch(currentView) {
      case 'landing':
        return (
          <Landing
            onGetStarted={() => setCurrentView('portal')}
            onNavigateToAbout={() => setCurrentView('about')}
            onNavigateToAdmissions={() => setCurrentView('admissions')}
            onNavigateToAcademics={() => setCurrentView('academics')}
            onNavigateToResearch={() => setCurrentView('research')}
            onNavigateToCampusLife={() => setCurrentView('campuslife')}
            onNavigateToLibrary={() => setCurrentView('library')}
            onNavigateToLibraryLogin={() => setCurrentView('libraryportal')}
            onNavigateToContact={() => setCurrentView('contact')}
            onNavigateToPrograms={() => setCurrentView('programs')}
            onNavigateToNews={() => setCurrentView('news')}
            onNavigateToAnnouncements={() => setCurrentView('announcements')}
            onNavigateToHome={() => setCurrentView('landing')}
            onNavigateToStaffPortal={() => setCurrentView('staffportal')}
            onNavigateToCalendar={() => setCurrentView('calendar')}
          />
        )
      case 'about':
        return <AboutUs onNavigateBack={() => setCurrentView('landing')} />
      case 'admissions':
        return <Admissions onNavigateBack={() => setCurrentView('landing')} onApply={() => setCurrentView('applicationform')} />
      case 'applicationform':
        return <ApplicationForm onNavigateBack={() => setCurrentView('landing')} />
      case 'academics':
        return <Academics onNavigateBack={() => setCurrentView('landing')} />
      case 'research':
        return <Research onNavigateBack={() => setCurrentView('landing')} />
      case 'campuslife':
        return <CampusLife onNavigateBack={() => setCurrentView('landing')} />
      case 'contact':
        return <Contact onNavigateBack={() => setCurrentView('landing')} />
      case 'programs':
        return <Programs onNavigateBack={() => setCurrentView('landing')} />
      case 'news':
        return <News onNavigateBack={() => setCurrentView('landing')} />
      case 'announcements':
        return <Announcements onNavigateBack={() => setCurrentView('landing')} />
      case 'portal':
        return <StudentPortal onNavigateBack={() => setCurrentView('landing')} />
      case 'staffportal':
        return <StaffPortal onNavigateBack={() => setCurrentView('landing')} />
      case 'library':
        return <Library onNavigateBack={() => setCurrentView('landing')} onNavigateToLibraryLogin={() => setCurrentView('libraryportal')} />
      case 'libraryportal':
        return <LibraryPortal onNavigateBack={() => setCurrentView('library')} />
      case 'calendar':
        return <AcademicCalendar onNavigateBack={() => setCurrentView('landing')} />
      default:
        return (
          <Landing
            onGetStarted={() => setCurrentView('portal')}
            onNavigateToAbout={() => setCurrentView('about')}
            onNavigateToAdmissions={() => setCurrentView('admissions')}
            onNavigateToAcademics={() => setCurrentView('academics')}
            onNavigateToResearch={() => setCurrentView('research')}
            onNavigateToCampusLife={() => setCurrentView('campuslife')}
            onNavigateToLibrary={() => setCurrentView('library')}
            onNavigateToLibraryLogin={() => setCurrentView('libraryportal')}
            onNavigateToContact={() => setCurrentView('contact')}
            onNavigateToPrograms={() => setCurrentView('programs')}
            onNavigateToNews={() => setCurrentView('news')}
            onNavigateToAnnouncements={() => setCurrentView('announcements')}
            onNavigateToHome={() => setCurrentView('landing')}
            onNavigateToStaffPortal={() => setCurrentView('staffportal')}
          />
        )
    }
  }

  return <div>{renderPage()}</div>
}

export default App
