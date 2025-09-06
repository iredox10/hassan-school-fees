import { createContext, useContext, useState, useEffect } from 'react';

const StudentContext = createContext();

export const useStudent = () => {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudent must be used within a StudentProvider');
  }
  return context;
};

export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState([]);
  const [fees, setFees] = useState([]);
  const [scholarships, setScholarships] = useState([]);
  const [payments, setPayments] = useState([]);

  // Initialize with sample data
  useEffect(() => {
    // Sample students data
    const sampleStudents = [
      { 
        id: 1, name: 'Chukwudi Adebayo', class: 'JSS 1', gender: 'Male', 
        dob: '2010-05-15', parentName: 'Mr. & Mrs. Adebayo', parentPhone: '08012345678', 
        email: 'chukwudi.adebayo@example.com', phone: '08012345678', 
        enrollmentDate: '2023-09-05', status: 'active', 
        address: '123, Adeola Odeku Street, Victoria Island, Lagos', scholarshipId: 1 
      },
      { 
        id: 2, name: 'Aisha Bello', class: 'SSS 2', gender: 'Female', 
        dob: '2007-08-22', parentName: 'Alhaji Bello', parentPhone: '08023456789', 
        email: 'aisha.bello@example.com', phone: '08023456789', 
        enrollmentDate: '2021-09-01', status: 'active', 
        address: '45, Aminu Kano Crescent, Wuse II, Abuja', scholarshipId: null 
      },
      { 
        id: 3, name: 'Emeka Okafor', class: 'JSS 3', gender: 'Male', 
        dob: '2008-11-30', parentName: 'Chief Okafor', parentPhone: '08034567890', 
        email: 'emeka.okafor@example.com', phone: '08034567890', 
        enrollmentDate: '2022-09-10', status: 'active', 
        address: '78, Okpara Avenue, Enugu', scholarshipId: 2 
      },
      { 
        id: 4, name: 'Fatima Sani', class: 'SSS 1', gender: 'Female', 
        dob: '2008-02-10', parentName: 'Mrs. Sani', parentPhone: '08045678901', 
        email: 'fatima.sani@example.com', phone: '08045678901', 
        enrollmentDate: '2022-09-15', status: 'inactive', 
        address: '10, Sultan Bello Road, Kaduna', scholarshipId: null 
      },
      { 
        id: 5, name: 'Tunde Williams', class: 'SSS 3', gender: 'Male', 
        dob: '2006-06-25', parentName: 'Dr. Williams', parentPhone: '08056789012', 
        email: 'tunde.williams@example.com', phone: '08056789012', 
        enrollmentDate: '2020-09-01', status: 'active', 
        address: '22, Awolowo Road, Ikoyi, Lagos', scholarshipId: 3 
      },
      { 
        id: 6, name: 'Ngozi Eze', class: 'JSS 2', gender: 'Female', 
        dob: '2009-09-05', parentName: 'Mr. Eze', parentPhone: '08067890123', 
        email: 'ngozi.eze@example.com', phone: '08067890123', 
        enrollmentDate: '2023-09-05', status: 'active', 
        address: '33, Aba Road, Port Harcourt', scholarshipId: null 
      },
    ];

    // Sample fees data
    const sampleFees = [
      { id: 1, name: 'Tuition Fee', amount: 150000, type: 'academic', frequency: 'termly' },
      { id: 2, name: 'Uniform Fee', amount: 25000, type: 'one-time', frequency: 'once' },
      { id: 3, name: 'Textbook Fee', amount: 30000, type: 'academic', frequency: 'annually' },
      { id: 4, name: 'Bus Service', amount: 45000, type: 'optional', frequency: 'termly' },
      { id: 5, name: 'PTA Levy', amount: 5000, type: 'administrative', frequency: 'termly' },
    ];

    // Sample scholarships data
    const sampleScholarships = [
      { id: 1, name: 'Academic Excellence Scholarship', amount: 75000, type: 'merit-based', coverage: 50, criteria: 'Top 5% in class' },
      { id: 2, name: 'Sports Scholarship', amount: 50000, type: 'talent-based', coverage: 33, criteria: 'Member of school sports team' },
      { id: 3, name: 'PTA Financial Aid', amount: 150000, type: 'need-based', coverage: 100, criteria: 'Family income below ₦500,000/annum' },
    ];

    // Sample payments data
    const samplePayments = [
      { id: 1, studentId: 1, feeId: 1, amount: 75000, scholarshipCovered: 75000, paymentDate: '2025-09-01', method: 'bank_transfer' },
      { id: 2, studentId: 2, feeId: 1, amount: 150000, scholarshipCovered: 0, paymentDate: '2025-09-02', method: 'pos' },
      { id: 3, studentId: 3, feeId: 1, amount: 0, scholarshipCovered: 150000, paymentDate: '2025-09-03', method: 'scholarship' },
      { id: 4, studentId: 4, feeId: 1, amount: 150000, scholarshipCovered: 0, paymentDate: '2025-09-04', method: 'cash' },
      { id: 5, studentId: 2, feeId: 2, amount: 25000, scholarshipCovered: 0, paymentDate: '2025-09-05', method: 'pos' },
    ];

    setStudents(sampleStudents);
    setFees(sampleFees);
    setScholarships(sampleScholarships);
    setPayments(samplePayments);
  }, []);

  // Helper functions
  const addStudent = (student) => {
    const newStudent = {
      ...student,
      id: Math.max(...students.map(s => s.id), 0) + 1
    };
    setStudents([...students, newStudent]);
  };

  const updateStudent = (id, updatedData) => {
    setStudents(students.map(student => 
      student.id === id ? { ...student, ...updatedData } : student
    ));
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
    setPayments(payments.filter(payment => payment.studentId !== id));
  };

  const addPayment = (payment) => {
    const newPayment = {
      ...payment,
      id: Math.max(...payments.map(p => p.id), 0) + 1,
      paymentDate: new Date().toISOString().split('T')[0]
    };
    setPayments([...payments, newPayment]);
  };

  const updatePayment = (id, updatedData) => {
    const now = new Date();
    const originalPayment = payments.find(p => p.id === id);

    const newPayment = {
      ...originalPayment,
      ...updatedData,
      id: Math.max(...payments.map(p => p.id), 0) + 1,
      updatedAt: now.toISOString(),
      originalPaymentId: id,
      notes: `Updated from ₦${originalPayment.amount} on ${now.toLocaleDateString()}`
    };

    setPayments(payments.map(p => 
      p.id === id 
        ? { ...p, status: 'voided', voidedAt: now.toISOString(), notes: `Voided and replaced by payment #${newPayment.id}` } 
        : p
    ).concat(newPayment));
  };

  const getStudentPayments = (studentId) => {
    return payments.filter(payment => payment.studentId === studentId);
  };

  const getStudentBalance = (studentId) => {
    const student = students.find(s => s.id === studentId);
    const studentPayments = getStudentPayments(studentId);
    
    const totalFees = fees.reduce((sum, fee) => sum + fee.amount, 0);
    const totalPaid = studentPayments.reduce((sum, payment) => sum + payment.amount, 0);
    const totalScholarshipCovered = studentPayments.reduce((sum, payment) => sum + (payment.scholarshipCovered || 0), 0);
    
    return {
      totalFees,
      totalPaid,
      totalScholarshipCovered,
      balance: totalFees - totalPaid - totalScholarshipCovered
    };
  };

  const getScholarshipById = (id) => {
    return scholarships.find(scholarship => scholarship.id === id);
  };

  const value = {
    students,
    fees,
    scholarships,
    payments,
    addStudent,
    updateStudent,
    deleteStudent,
    addPayment,
    updatePayment,
    getStudentPayments,
    getStudentBalance,
    getScholarshipById,
    setFees,
    setScholarships
  };

  return (
    <StudentContext.Provider value={value}>
      {children}
    </StudentContext.Provider>
  );
};
