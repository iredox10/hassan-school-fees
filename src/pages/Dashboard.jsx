import { useStudent } from '../context/StudentContext';
import { 
  FiUsers, 
  FiDollarSign, 
  FiAward, 
  FiAlertCircle,
  FiTrendingUp,
  FiCreditCard
} from 'react-icons/fi';

const Dashboard = () => {
  const { students, fees, scholarships, payments, getStudentBalance } = useStudent();

  // Calculate statistics
  const totalStudents = students.length;
  const scholarshipStudents = students.filter(s => s.hasScholarship).length;
  const totalFeesAmount = fees.reduce((sum, fee) => sum + fee.amount, 0);
  const totalScholarshipAmount = scholarships.reduce((sum, scholarship) => sum + scholarship.amount, 0);
  
  // Calculate total collected and pending amounts
  const totalCollected = payments.reduce((sum, payment) => sum + payment.amount, 0);
  const totalScholarshipCovered = payments.reduce((sum, payment) => sum + (payment.scholarshipCovered || 0), 0);
  const totalPending = (totalFeesAmount * totalStudents) - totalCollected - totalScholarshipCovered;

  // Recent activities
  const recentPayments = payments
    .sort((a, b) => new Date(b.paymentDate) - new Date(a.paymentDate))
    .slice(0, 5)
    .map(payment => {
      const student = students.find(s => s.id === payment.studentId);
      const fee = fees.find(f => f.id === payment.feeId);
      return { ...payment, studentName: student?.name, feeName: fee?.name };
    });

  const stats = [
    {
      title: 'Total Students',
      value: totalStudents,
      icon: FiUsers,
      color: 'bg-blue-500',
      change: '+5%'
    },
    {
      title: 'Students on Scholarship',
      value: scholarshipStudents,
      icon: FiAward,
      color: 'bg-green-500',
      change: `${((scholarshipStudents/totalStudents) * 100).toFixed(1)}%`
    },
    {
      title: 'Total Collected',
      value: `₦${totalCollected.toLocaleString()}`,
      icon: FiDollarSign,
      color: 'bg-purple-500',
      change: '+12%'
    },
    {
      title: 'Pending Amount',
      value: `₦${totalPending.toLocaleString()}`,
      icon: FiAlertCircle,
      color: 'bg-red-500',
      change: '-8%'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <div className="text-sm text-gray-500">
          Last updated: {new Date().toLocaleDateString()}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className={`${stat.color} rounded-lg p-3`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <FiTrendingUp className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium text-green-500 ml-1">{stat.change}</span>
                <span className="text-sm text-gray-500 ml-1">from last month</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scholarship Coverage Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Scholarship Coverage</h3>
          <div className="space-y-4">
            {scholarships.map((scholarship) => {
              const studentsWithScholarship = students.filter(s => s.scholarshipId === scholarship.id).length;
              const percentage = (studentsWithScholarship / totalStudents) * 100;
              
              return (
                <div key={scholarship.id}>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-gray-700">{scholarship.name}</span>
                    <span className="text-gray-500">{studentsWithScholarship} students</span>
                  </div>
                  <div className="mt-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {percentage.toFixed(1)}% of total students
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Payments */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Payments</h3>
          <div className="space-y-4">
            {recentPayments.map((payment) => (
              <div key={payment.id} className="flex items-center justify-between border-b pb-3">
                <div className="flex items-center">
                  <div className="bg-green-100 rounded-full p-2">
                    <FiCreditCard className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">{payment.studentName}</p>
                    <p className="text-xs text-gray-500">{payment.feeName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">
                    ₦{payment.amount.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-500">{payment.paymentDate}</p>
                  {payment.scholarshipCovered > 0 && (
                    <p className="text-xs text-green-600">
                      Scholarship: ₦{payment.scholarshipCovered}
                    </p>
                  )}
                </div>
              </div>
            ))}
            {recentPayments.length === 0 && (
              <p className="text-gray-500 text-center py-4">No recent payments</p>
            )}
          </div>
        </div>
      </div>

      {/* Fee Collection Overview */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Fee Collection Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">
              ₦{totalFeesAmount.toLocaleString()}
            </div>
            <div className="text-sm text-gray-500">Total Fees per Student</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">
              ₦{(totalCollected + totalScholarshipCovered).toLocaleString()}
            </div>
            <div className="text-sm text-gray-500">Total Collected</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600">
              ₦{totalScholarshipCovered.toLocaleString()}
            </div>
            <div className="text-sm text-gray-500">Scholarship Coverage</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
