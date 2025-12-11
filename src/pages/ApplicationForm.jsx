import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faUser,
  faGraduationCap,
  faCheckCircle,
  faPrint,
  faSpinner,
  faSearch
} from '@fortawesome/free-solid-svg-icons'
import { applicationsApi, programsApi } from '../services/api'

function ApplicationForm({ onNavigateBack }) {
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [applicationResult, setApplicationResult] = useState(null)
  const [programs, setPrograms] = useState([])
  const [checkingStatus, setCheckingStatus] = useState(false)
  const [statusResult, setStatusResult] = useState(null)
  const [appNumberToCheck, setAppNumberToCheck] = useState('')
  
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', dateOfBirth: '', gender: '', nationalId: '',
    email: '', phone: '', city: '', address: '', country: 'Kenya',
    programId: '', programName: '', educationLevel: 'KCSE',
    previousSchool: '', graduationYear: '', gradeAchieved: '',
    guardianName: '', guardianPhone: '', guardianRelationship: ''
  })

  useEffect(() => {
    programsApi.getAll().then(setPrograms).catch(console.error)
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => {
      const updated = { ...prev, [name]: value }
      if (name === 'programId') {
        const program = programs.find(p => p.id === value)
        updated.programName = program ? program.name : ''
      }
      return updated
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const result = await applicationsApi.submit({
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        date_of_birth: formData.dateOfBirth,
        gender: formData.gender,
        national_id: formData.nationalId,
        address: formData.address,
        city: formData.city,
        country: formData.country,
        program_id: formData.programId || null,
        program_name: formData.programName,
        education_level: formData.educationLevel,
        previous_school: formData.previousSchool,
        graduation_year: parseInt(formData.graduationYear) || null,
        grade_achieved: formData.gradeAchieved,
        guardian_name: formData.guardianName,
        guardian_phone: formData.guardianPhone,
        guardian_relationship: formData.guardianRelationship
      })
      setApplicationResult(result)
      setSubmitted(true)
    } catch (err) {
      setError(err.message || 'Failed to submit application')
    } finally {
      setSubmitting(false)
    }
  }

  const checkStatus = async () => {
    if (!appNumberToCheck) return
    setCheckingStatus(true)
    setStatusResult(null)
    try {
      const result = await applicationsApi.checkStatus(appNumberToCheck)
      setStatusResult(result)
    } catch (err) {
      setStatusResult({ error: 'Application not found' })
    } finally {
      setCheckingStatus(false)
    }
  }

  const nextStep = () => setStep(step + 1)
  const prevStep = () => setStep(step - 1)

  if (submitted && applicationResult) {
    return (
      <>
        <style>{`
          @media print {
            .no-print { display: none !important; }
            body { background: white !important; }
            .print-page { box-shadow: none !important; max-width: 100% !important; }
          }
        `}</style>
        <div className="min-h-screen bg-gray-100 py-8 px-4">
          {/* Action Buttons - No Print */}
          <div className="no-print max-w-4xl mx-auto mb-6 flex justify-between items-center">
            <button onClick={onNavigateBack} className="text-gray-600 hover:text-gray-900">← Back to Home</button>
            <button onClick={() => window.print()} className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2">
              <FontAwesomeIcon icon={faPrint} /> Download / Print PDF
            </button>
          </div>

          {/* Printable Document */}
          <div className="print-page max-w-4xl mx-auto bg-white shadow-xl">
            {/* Header */}
            <div className="bg-[#8B1A1A] text-white p-8 text-center">
              <h1 className="text-3xl font-bold mb-2">UNIVERSITY OF KENYA</h1>
              <p className="text-white/80">Office of Admissions</p>
              <h2 className="text-xl mt-4">STUDENT APPLICATION FORM</h2>
              <p className="text-sm text-white/70 mt-1">Academic Year 2025/2026</p>
            </div>

            {/* Registration Info Box */}
            <div className="bg-green-50 border-b-4 border-green-500 p-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-white rounded-lg border-2 border-green-200">
                  <p className="text-sm text-gray-500 mb-1">Registration Number</p>
                  <p className="text-2xl font-bold text-[#8B1A1A] font-mono">{applicationResult.registration_number}</p>
                </div>
                <div className="text-center p-4 bg-white rounded-lg border-2 border-blue-200">
                  <p className="text-sm text-gray-500 mb-1">Application Number</p>
                  <p className="text-2xl font-bold text-blue-600 font-mono">{applicationResult.application_number}</p>
                </div>
              </div>
              <div className="mt-4 p-3 bg-yellow-100 rounded-lg text-center">
                <p className="text-sm font-medium text-yellow-800">
                  🔐 Your default password is your phone number: <span className="font-mono font-bold">{applicationResult.default_password}</span>
                </p>
              </div>
            </div>

            {/* Personal Information */}
            <div className="p-6 border-b">
              <h3 className="text-lg font-bold text-[#8B1A1A] mb-4 pb-2 border-b-2 border-[#8B1A1A]">PERSONAL INFORMATION</h3>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div><p className="text-gray-500">First Name</p><p className="font-semibold">{applicationResult.first_name}</p></div>
                <div><p className="text-gray-500">Last Name</p><p className="font-semibold">{applicationResult.last_name}</p></div>
                <div><p className="text-gray-500">Date of Birth</p><p className="font-semibold">{applicationResult.date_of_birth || '-'}</p></div>
                <div><p className="text-gray-500">Gender</p><p className="font-semibold capitalize">{applicationResult.gender}</p></div>
                <div><p className="text-gray-500">National ID</p><p className="font-semibold">{applicationResult.national_id}</p></div>
                <div><p className="text-gray-500">Country</p><p className="font-semibold">{applicationResult.country}</p></div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="p-6 border-b">
              <h3 className="text-lg font-bold text-[#8B1A1A] mb-4 pb-2 border-b-2 border-[#8B1A1A]">CONTACT INFORMATION</h3>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div><p className="text-gray-500">Email</p><p className="font-semibold">{applicationResult.email}</p></div>
                <div><p className="text-gray-500">Phone</p><p className="font-semibold">{applicationResult.phone}</p></div>
                <div><p className="text-gray-500">City</p><p className="font-semibold">{applicationResult.city}</p></div>
                <div className="col-span-3"><p className="text-gray-500">Address</p><p className="font-semibold">{applicationResult.address || '-'}</p></div>
              </div>
            </div>

            {/* Academic Information */}
            <div className="p-6 border-b">
              <h3 className="text-lg font-bold text-[#8B1A1A] mb-4 pb-2 border-b-2 border-[#8B1A1A]">ACADEMIC INFORMATION</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="col-span-2"><p className="text-gray-500">Program Applied</p><p className="font-semibold text-lg">{applicationResult.program_name}</p></div>
                <div><p className="text-gray-500">Previous School</p><p className="font-semibold">{applicationResult.previous_school}</p></div>
                <div><p className="text-gray-500">Graduation Year</p><p className="font-semibold">{applicationResult.graduation_year}</p></div>
                <div><p className="text-gray-500">Grade Achieved</p><p className="font-semibold">{applicationResult.grade_achieved}</p></div>
                <div><p className="text-gray-500">Education Level</p><p className="font-semibold">{applicationResult.education_level}</p></div>
              </div>
            </div>

            {/* Guardian Information */}
            <div className="p-6 border-b">
              <h3 className="text-lg font-bold text-[#8B1A1A] mb-4 pb-2 border-b-2 border-[#8B1A1A]">GUARDIAN INFORMATION</h3>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div><p className="text-gray-500">Guardian Name</p><p className="font-semibold">{applicationResult.guardian_name}</p></div>
                <div><p className="text-gray-500">Relationship</p><p className="font-semibold capitalize">{applicationResult.guardian_relationship}</p></div>
                <div><p className="text-gray-500">Guardian Phone</p><p className="font-semibold">{applicationResult.guardian_phone}</p></div>
              </div>
            </div>

            {/* Status & Instructions */}
            <div className="p-6 bg-gray-50">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-500">Application Status</p>
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded font-bold uppercase">{applicationResult.status}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Submission Date</p>
                  <p className="font-semibold">{new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                </div>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                <h4 className="font-bold text-blue-800 mb-2">Important Information:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Keep this document safe - it contains your login credentials</li>
                  <li>• Login to Student Portal using Registration Number: <strong>{applicationResult.registration_number}</strong></li>
                  <li>• Your default password is: <strong>{applicationResult.default_password}</strong></li>
                  <li>• Application review takes 5-7 business days</li>
                  <li>• Check your email for updates on your application status</li>
                </ul>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-100 p-4 text-center text-sm text-gray-600 border-t">
              <p className="font-semibold">University of Kenya - Admissions Office</p>
              <p>P.O. Box 12345, Nairobi, Kenya | Tel: +254 700 000 000 | admissions@uok.ac.ke</p>
              <p className="mt-2 text-xs">This is a computer-generated document. No signature required.</p>
            </div>
          </div>
        </div>
      </>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-[#8B1A1A] text-white py-8">
        <div className="max-w-4xl mx-auto px-4">
          <button onClick={onNavigateBack} className="mb-4 text-white/80 hover:text-white">← Back to Home</button>
          <h1 className="text-4xl font-bold mb-2">Student Application Form</h1>
          <p className="text-white/90">University of Kenya - 2025 Intake</p>
        </div>
      </div>

      {/* Check Status Section */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <h3 className="font-bold text-gray-900 mb-3">Already applied? Check your status:</h3>
          <div className="flex gap-2">
            <input 
              type="text" 
              value={appNumberToCheck}
              onChange={(e) => setAppNumberToCheck(e.target.value)}
              placeholder="Enter application number (e.g., APP20250001)"
              className="flex-1 px-4 py-2 border rounded-lg"
            />
            <button onClick={checkStatus} disabled={checkingStatus} className="px-6 py-2 bg-[#8B1A1A] text-white rounded-lg hover:bg-[#6B0F0F] flex items-center gap-2">
              {checkingStatus ? <FontAwesomeIcon icon={faSpinner} spin /> : <FontAwesomeIcon icon={faSearch} />}
              Check
            </button>
          </div>
          {statusResult && (
            <div className={`mt-4 p-4 rounded-lg ${statusResult.error ? 'bg-red-50 text-red-700' : statusResult.status === 'approved' ? 'bg-green-50' : 'bg-yellow-50'}`}>
              {statusResult.error ? (
                <p>{statusResult.error}</p>
              ) : (
                <div>
                  <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                    <div><span className="text-gray-500">Name:</span> {statusResult.first_name} {statusResult.last_name}</div>
                    <div><span className="text-gray-500">Program:</span> {statusResult.program_name}</div>
                    <div><span className="text-gray-500">Submitted:</span> {new Date(statusResult.submitted_at).toLocaleDateString()}</div>
                    <div><span className="text-gray-500">Status:</span> <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                      statusResult.status === 'approved' ? 'bg-green-100 text-green-700' :
                      statusResult.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>{statusResult.status}</span></div>
                  </div>
                  {statusResult.status === 'approved' && statusResult.registration_number && (
                    <div className="mt-3 pt-3 border-t border-green-200">
                      <p className="font-bold text-green-800 mb-2">🎉 Congratulations! Your application has been approved!</p>
                      <div className="bg-white rounded p-3">
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-600">Registration Number:</span>
                          <span className="font-mono font-bold text-[#8B1A1A]">{statusResult.registration_number}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Default Password:</span>
                          <span className="font-mono font-bold">{statusResult.phone?.replace(/[^0-9]/g, '')}</span>
                        </div>
                      </div>
                      <p className="text-sm text-green-700 mt-2">{statusResult.login_info}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white shadow">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= s ? 'bg-[#8B1A1A] text-white' : 'bg-gray-200 text-gray-600'}`}>{s}</div>
                {s < 4 && <div className={`flex-1 h-1 mx-2 ${step > s ? 'bg-[#8B1A1A]' : 'bg-gray-200'}`}></div>}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-sm">
            <span className={step >= 1 ? 'text-[#8B1A1A] font-semibold' : 'text-gray-600'}>Personal</span>
            <span className={step >= 2 ? 'text-[#8B1A1A] font-semibold' : 'text-gray-600'}>Contact</span>
            <span className={step >= 3 ? 'text-[#8B1A1A] font-semibold' : 'text-gray-600'}>Academic</span>
            <span className={step >= 4 ? 'text-[#8B1A1A] font-semibold' : 'text-gray-600'}>Guardian</span>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8">
          {error && <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">{error}</div>}

          {/* Step 1: Personal */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Personal Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">First Name *</label>
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#8B1A1A]" required />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Last Name *</label>
                  <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#8B1A1A]" required />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Date of Birth *</label>
                  <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#8B1A1A]" required />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Gender *</label>
                  <select name="gender" value={formData.gender} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#8B1A1A]" required>
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-gray-700 font-medium mb-2">National ID / Passport *</label>
                  <input type="text" name="nationalId" value={formData.nationalId} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#8B1A1A]" required />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Contact */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Email *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#8B1A1A]" required />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Phone *</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+254 7XX XXX XXX" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#8B1A1A]" required />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">City/Town *</label>
                  <input type="text" name="city" value={formData.city} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#8B1A1A]" required />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Country</label>
                  <input type="text" name="country" value={formData.country} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#8B1A1A]" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-gray-700 font-medium mb-2">Address</label>
                  <textarea name="address" value={formData.address} onChange={handleChange} rows="2" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#8B1A1A]"></textarea>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Academic */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Academic Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-gray-700 font-medium mb-2">Program of Study *</label>
                  <select name="programId" value={formData.programId} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#8B1A1A]" required>
                    <option value="">Select Program</option>
                    {programs.map(p => (
                      <option key={p.id} value={p.id}>{p.name} ({p.code}) - {p.degree_type}</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-gray-700 font-medium mb-2">Previous School/Institution *</label>
                  <input type="text" name="previousSchool" value={formData.previousSchool} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#8B1A1A]" required />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Graduation Year *</label>
                  <input type="number" name="graduationYear" value={formData.graduationYear} onChange={handleChange} min="2000" max="2025" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#8B1A1A]" required />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Grade Achieved *</label>
                  <select name="gradeAchieved" value={formData.gradeAchieved} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#8B1A1A]" required>
                    <option value="">Select Grade</option>
                    <option value="A">A</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B">B</option>
                    <option value="B-">B-</option>
                    <option value="C+">C+</option>
                    <option value="C">C</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Guardian */}
          {step === 4 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Guardian Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Guardian Name *</label>
                  <input type="text" name="guardianName" value={formData.guardianName} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#8B1A1A]" required />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Relationship *</label>
                  <select name="guardianRelationship" value={formData.guardianRelationship} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#8B1A1A]" required>
                    <option value="">Select Relationship</option>
                    <option value="father">Father</option>
                    <option value="mother">Mother</option>
                    <option value="guardian">Guardian</option>
                    <option value="sibling">Sibling</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-gray-700 font-medium mb-2">Guardian Phone *</label>
                  <input type="tel" name="guardianPhone" value={formData.guardianPhone} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-[#8B1A1A]" required />
                </div>
              </div>

              <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                <label className="flex items-start gap-3">
                  <input type="checkbox" required className="mt-1" />
                  <span className="text-sm text-gray-700">I declare that the information provided is true and correct. I understand that false information may result in cancellation of my application.</span>
                </label>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t">
            {step > 1 ? (
              <button type="button" onClick={prevStep} className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">Previous</button>
            ) : <div></div>}
            
            {step < 4 ? (
              <button type="button" onClick={nextStep} className="px-6 py-3 bg-[#8B1A1A] text-white rounded-lg hover:bg-[#6B0F0F]">Next</button>
            ) : (
              <button type="submit" disabled={submitting} className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2 disabled:opacity-50">
                {submitting && <FontAwesomeIcon icon={faSpinner} spin />}
                {submitting ? 'Submitting...' : 'Submit Application'}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

export default ApplicationForm
