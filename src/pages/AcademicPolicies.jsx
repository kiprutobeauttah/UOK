import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faGavel,
  faCheckCircle,
  faExclamationTriangle,
  faUserGraduate,
  faClipboardCheck,
  faClock,
  faBook,
  faShieldAlt,
  faDownload,
  faFileAlt
} from '@fortawesome/free-solid-svg-icons'

function AcademicPolicies({ onNavigateBack }) {
  const policies = [
    {
      icon: faUserGraduate,
      title: 'Grading System',
      color: 'blue',
      sections: [
        {
          subtitle: 'Grading Scale',
          content: [
            'A: 70-100% - Excellent',
            'B: 60-69% - Good',
            'C: 50-59% - Satisfactory',
            'D: 40-49% - Pass',
            'E: 0-39% - Fail'
          ]
        },
        {
          subtitle: 'Grade Point Average (GPA)',
          content: [
            'GPA is calculated on a 4.0 scale',
            'Minimum GPA of 2.0 required for graduation',
            'Dean\'s List: GPA 3.5 and above',
            'Academic probation: GPA below 2.0'
          ]
        }
      ]
    },
    {
      icon: faClock,
      title: 'Attendance Policy',
      color: 'green',
      sections: [
        {
          subtitle: 'Attendance Requirements',
          content: [
            'Minimum 75% attendance required for all courses',
            'Students must sign attendance register for each class',
            'Late arrival (after 15 minutes) counts as absence',
            'Medical certificates required for extended absences'
          ]
        },
        {
          subtitle: 'Consequences of Poor Attendance',
          content: [
            'Below 75%: Not eligible to sit for final exam',
            'Below 60%: Automatic course failure',
            'Repeated absences may lead to disciplinary action'
          ]
        }
      ]
    },
    {
      icon: faShieldAlt,
      title: 'Academic Integrity',
      color: 'red',
      sections: [
        {
          subtitle: 'Prohibited Conduct',
          content: [
            'Plagiarism: Using others\' work without proper citation',
            'Cheating: Unauthorized assistance during exams',
            'Fabrication: Falsifying data or citations',
            'Collusion: Unauthorized collaboration on individual work'
          ]
        },
        {
          subtitle: 'Penalties',
          content: [
            'First offense: Zero grade on assignment',
            'Second offense: Fail the course',
            'Third offense: Suspension or expulsion',
            'All cases recorded in student file'
          ]
        }
      ]
    },
    {
      icon: faClipboardCheck,
      title: 'Examination Rules',
      color: 'purple',
      sections: [
        {
          subtitle: 'Exam Conduct',
          content: [
            'Arrive 15 minutes before exam start time',
            'Bring valid student ID and exam admission slip',
            'No electronic devices allowed unless specified',
            'No communication with other students during exam'
          ]
        },
        {
          subtitle: 'Special Arrangements',
          content: [
            'Students with disabilities: Contact Disability Services',
            'Medical emergencies: Provide documentation within 48 hours',
            'Missed exams: Supplementary exams available with valid reason',
            'Exam deferral requests must be submitted in advance'
          ]
        }
      ]
    },
    {
      icon: faBook,
      title: 'Course Registration',
      color: 'yellow',
      sections: [
        {
          subtitle: 'Registration Process',
          content: [
            'Register during designated registration period',
            'Minimum 12 credits, maximum 21 credits per semester',
            'Prerequisites must be completed before enrollment',
            'Late registration incurs additional fees'
          ]
        },
        {
          subtitle: 'Add/Drop Policy',
          content: [
            'Add courses: Within first week of semester',
            'Drop without penalty: Within first two weeks',
            'Withdraw with "W" grade: Up to week 10',
            'No refunds after second week'
          ]
        }
      ]
    },
    {
      icon: faFileAlt,
      title: 'Academic Standing',
      color: 'indigo',
      sections: [
        {
          subtitle: 'Good Standing',
          content: [
            'Maintain minimum GPA of 2.0',
            'Complete required credits per semester',
            'No outstanding disciplinary issues',
            'Meet attendance requirements'
          ]
        },
        {
          subtitle: 'Academic Probation',
          content: [
            'GPA below 2.0 for one semester',
            'Must meet with academic advisor',
            'Limited to 15 credits per semester',
            'Must achieve 2.0 GPA to return to good standing'
          ]
        },
        {
          subtitle: 'Academic Suspension',
          content: [
            'GPA below 2.0 for two consecutive semesters',
            'Suspended for one semester',
            'May petition for readmission',
            'Must demonstrate plan for academic improvement'
          ]
        }
      ]
    }
  ]

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-800',
      green: 'bg-green-100 text-green-800',
      red: 'bg-red-100 text-red-800',
      purple: 'bg-purple-100 text-purple-800',
      yellow: 'bg-yellow-100 text-yellow-800',
      indigo: 'bg-indigo-100 text-indigo-800'
    }
    return colors[color] || colors.blue
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#8B1A1A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <button 
            onClick={onNavigateBack}
            className="mb-4 text-white/80 hover:text-white transition"
          >
            ← Back to Academics
          </button>
          <div className="flex items-center gap-4 mb-4">
            <FontAwesomeIcon icon={faGavel} className="text-5xl" />
            <div>
              <h1 className="text-5xl font-bold">Academic Policies</h1>
              <p className="text-xl text-white/90 mt-2">Rules, Regulations, and Standards</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="bg-white border-b shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-wrap gap-3">
            {policies.map((policy, i) => (
              <a
                key={i}
                href={`#${policy.title.toLowerCase().replace(/\s+/g, '-')}`}
                className="px-4 py-2 bg-gray-100 hover:bg-[#8B1A1A] hover:text-white rounded-lg transition font-semibold text-sm"
              >
                {policy.title}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Introduction */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-lg">
            <div className="flex items-start gap-4">
              <FontAwesomeIcon icon={faExclamationTriangle} className="text-3xl text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Important Notice</h3>
                <p className="text-gray-700">
                  All students are expected to familiarize themselves with and adhere to these academic policies. 
                  Ignorance of university policies does not excuse violations. These policies are subject to change; 
                  students will be notified of any updates via official university channels.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Policies Sections */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="space-y-12">
          {policies.map((policy, index) => (
            <div 
              key={index} 
              id={policy.title.toLowerCase().replace(/\s+/g, '-')}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              {/* Policy Header */}
              <div className={`p-6 ${getColorClasses(policy.color)}`}>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                    <FontAwesomeIcon icon={policy.icon} className="text-3xl text-gray-800" />
                  </div>
                  <h2 className="text-3xl font-bold">{policy.title}</h2>
                </div>
              </div>

              {/* Policy Content */}
              <div className="p-8">
                <div className="space-y-8">
                  {policy.sections.map((section, sIndex) => (
                    <div key={sIndex}>
                      <h3 className="text-xl font-bold text-gray-900 mb-4">{section.subtitle}</h3>
                      <ul className="space-y-3">
                        {section.content.map((item, iIndex) => (
                          <li key={iIndex} className="flex items-start gap-3">
                            <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A] mt-1 flex-shrink-0" />
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Student Rights and Responsibilities */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Student Rights and Responsibilities</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Rights */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Student Rights</h3>
              <ul className="space-y-3">
                {[
                  'Right to quality education and fair treatment',
                  'Right to appeal academic decisions',
                  'Right to access academic records',
                  'Right to freedom of expression',
                  'Right to participate in student governance',
                  'Right to privacy and confidentiality',
                  'Right to reasonable accommodations'
                ].map((right, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-green-600 mt-1" />
                    <span className="text-gray-700">{right}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Responsibilities */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Student Responsibilities</h3>
              <ul className="space-y-3">
                {[
                  'Maintain academic integrity',
                  'Attend classes regularly',
                  'Complete assignments on time',
                  'Respect university property',
                  'Follow university policies',
                  'Pay fees on time',
                  'Represent university positively'
                ].map((resp, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A] mt-1" />
                    <span className="text-gray-700">{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Download Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Download Policy Documents</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Access the complete academic policy handbook and related documents for detailed information.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-4 bg-[#8B1A1A] text-white rounded-lg hover:bg-[#6B0F0F] transition font-bold text-lg flex items-center gap-2">
              <FontAwesomeIcon icon={faDownload} />
              Academic Policy Handbook
            </button>
            <button className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-bold text-lg flex items-center gap-2">
              <FontAwesomeIcon icon={faDownload} />
              Student Code of Conduct
            </button>
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-[#8B1A1A] text-white rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Questions About Academic Policies?</h3>
            <p className="text-white/90 mb-6">Contact the Office of the Dean of Students for clarification</p>
            <div className="flex gap-6 justify-center text-sm">
              <div>
                <p className="font-semibold mb-1">Email</p>
                <p className="text-white/90">dean.students@uok.ac.ke</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Phone</p>
                <p className="text-white/90">+254 700 000 000</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Office Hours</p>
                <p className="text-white/90">Mon-Fri: 8:00 AM - 5:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AcademicPolicies
