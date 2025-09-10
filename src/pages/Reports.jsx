import { useStudent } from '../context/StudentContext';
import {
  FiBarChart2,
  FiUsers,
  FiDollarSign,
  FiDownload,
  FiFilter,
} from 'react-icons/fi';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

const Reports = () => {
  const { students, fees, payments, scholarships } = useStudent();

  // --- Data Processing for Charts ---

  // 1. Fee Collection by Month
  const monthlyCollection = payments.reduce((acc, payment) => {
    const month = new Date(payment.paymentDate).toLocaleString('default', {
      month: 'short',
      year: 'numeric',
    });
    acc[month] = (acc[month] || 0) + payment.amount;
    return acc;
  }, {});

  const feeCollectionData = {
    labels: Object.keys(monthlyCollection),
    datasets: [
      {
        label: 'Fee Collection',
        data: Object.values(monthlyCollection),
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      },
    ],
  };

  // 2. Scholarship Distribution
  const scholarshipDistribution = scholarships.map((scholarship) => {
    return students.filter((s) => s.scholarshipId === scholarship.id).length;
  });

  const scholarshipDistributionData = {
    labels: scholarships.map((s) => s.name),
    datasets: [
      {
        data: scholarshipDistribution,
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 206, 86, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(153, 102, 255, 0.6)',
        ],
      },
    ],
  };

  // 3. Payment Methods
  const paymentMethods = payments.reduce((acc, payment) => {
    const method = payment.method.replace('_', ' ');
    acc[method] = (acc[method] || 0) + 1;
    return acc;
  }, {});

  const paymentMethodsData = {
    labels: Object.keys(paymentMethods),
    datasets: [
      {
        data: Object.values(paymentMethods),
        backgroundColor: [
          'rgba(75, 192, 192, 0.6)',
          'rgba(255, 159, 64, 0.6)',
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
        ],
      },
    ],
  };

  // 4. Overdue Payments (Conceptual)
  const totalFeesDue = students.length * fees.reduce((sum, f) => sum + f.amount, 0);
  const totalPaid = payments.reduce((sum, p) => sum + p.amount, 0);
  const totalScholarship = payments.reduce((sum, p) => sum + (p.scholarshipCovered || 0), 0);
  const overdueAmount = totalFeesDue - totalPaid - totalScholarship;

  const overdueData = {
    labels: ['Paid', 'Scholarship', 'Overdue'],
    datasets: [
      {
        data: [totalPaid, totalScholarship, overdueAmount > 0 ? overdueAmount : 0],
        backgroundColor: [
          'rgba(75, 192, 192, 0.6)',
          'rgba(255, 206, 86, 0.6)',
          'rgba(255, 99, 132, 0.6)',
        ],
      },
    ],
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50">
            <FiFilter className="h-4 w-4" />
            <span>Filter</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <FiDownload className="h-4 w-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <FiUsers className="h-8 w-8 text-blue-500 mb-2" />
          <p className="text-sm text-gray-600">Total Students</p>
          <p className="text-2xl font-semibold">{students.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <FiDollarSign className="h-8 w-8 text-green-500 mb-2" />
          <p className="text-sm text-gray-600">Total Revenue</p>
          <p className="text-2xl font-semibold">₦{totalPaid.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <FiDollarSign className="h-8 w-8 text-red-500 mb-2" />
          <p className="text-sm text-gray-600">Overdue Amount</p>
          <p className="text-2xl font-semibold">₦{overdueAmount > 0 ? overdueAmount.toLocaleString() : 0}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <FiBarChart2 className="h-8 w-8 text-purple-500 mb-2" />
          <p className="text-sm text-gray-600">Total Transactions</p>
          <p className="text-2xl font-semibold">{payments.length}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fee Collection by Month */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Fee Collection by Month</h3>
          <div className="h-72">
            <Line data={feeCollectionData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        {/* Scholarship Distribution */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Scholarship Distribution</h3>
          <div className="h-72">
            <Pie data={scholarshipDistributionData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Payment Methods</h3>
          <div className="h-72">
            <Bar data={paymentMethodsData} options={{ responsive: true, maintainAspectRatio: false, indexAxis: 'y' }} />
          </div>
        </div>

        {/* Overdue Payments */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Financial Overview</h3>
          <div className="h-72">
            <Pie data={overdueData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold">Student Financial Summary</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Class</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Fees</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Paid</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Scholarship</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Balance</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y">
              {students.map((student) => {
                const studentPayments = payments.filter(p => p.studentId === student.id);
                const totalPaid = studentPayments.reduce((sum, p) => sum + p.amount, 0);
                const totalScholarship = studentPayments.reduce((sum, p) => sum + (p.scholarshipCovered || 0), 0);
                const totalFees = fees.reduce((sum, f) => sum + f.amount, 0);
                const balance = totalFees - totalPaid - totalScholarship;

                return (
                  <tr key={student.id}>
                    <td className="px-6 py-4 whitespace-nowrap">{student.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{student.class}</td>
                    <td className="px-6 py-4 whitespace-nowrap">₦{totalFees.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-green-600">₦{totalPaid.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-yellow-600">₦{totalScholarship.toLocaleString()}</td>
                    <td className={`px-6 py-4 whitespace-nowrap font-semibold ${balance > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      ₦{balance.toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
