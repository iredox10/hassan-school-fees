import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useStudent } from '../context/StudentContext';
import { 
  FiArrowLeft, 
  FiMail, 
  FiPhone, 
  FiMapPin, 
  FiCalendar,
  FiAward,
  FiDollarSign,
  FiPlus,
  FiCreditCard,
  FiCheckCircle,
  FiAlertCircle,
  FiEdit,
  FiRotateCcw
} from 'react-icons/fi';

const StudentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { 
    students, 
    fees, 
    getStudentPayments, 
    getStudentBalance, 
    getScholarshipById, 
    addPayment,
    updatePayment
  } = useStudent();

  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [editingPayment, setEditingPayment] = useState(null);
  const [paymentData, setPaymentData] = useState({
    feeId: '',
    amount: '',
    method: 'bank_transfer'
  });

  const student = students.find(s => s.id === parseInt(id));
  const payments = getStudentPayments(parseInt(id));
  const balance = getStudentBalance(parseInt(id));
  const scholarship = student?.scholarshipId ? getScholarshipById(student.scholarshipId) : null;

  if (!student) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-gray-900">Student not found</h2>
        <button
          onClick={() => navigate('/students')}
          className="mt-4 text-blue-600 hover:text-blue-800"
        >
          Return to Students
        </button>
      </div>
    );
  }

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    const fee = fees.find(f => f.id === parseInt(paymentData.feeId));
    
    // Calculate scholarship coverage
    let scholarshipCovered = 0;
    if (student.scholarshipId && scholarship) {
      const coverageAmount = (fee.amount * scholarship.coverage) / 100;
      scholarshipCovered = Math.min(coverageAmount, fee.amount);
    }

    const finalPaymentData = {
      studentId: student.id,
      feeId: parseInt(paymentData.feeId),
      amount: parseFloat(paymentData.amount),
      method: paymentData.method,
      status: 'completed',
      scholarshipCovered: scholarshipCovered
    };

    if (editingPayment) {
      updatePayment(editingPayment.id, finalPaymentData);
    } else {
      addPayment(finalPaymentData);
    }

    resetForm();
  };

  const handleEditClick = (payment) => {
    setEditingPayment(payment);
    setPaymentData({
      feeId: payment.feeId,
      amount: payment.amount,
      method: payment.method
    });
    setShowPaymentForm(true);
  };

  const resetForm = () => {
    setShowPaymentForm(false);
    setEditingPayment(null);
    setPaymentData({
      feeId: '',
      amount: '',
      method: 'bank_transfer'
    });
  };

  const sortedPayments = [...payments]
    .filter(p => p.status !== 'voided')
    .sort((a, b) => new Date(a.paymentDate) - new Date(b.paymentDate));
  
  let runningBalance = balance.totalFees;
  const paymentsWithBalance = sortedPayments.map(payment => {
    runningBalance -= (payment.amount + (payment.scholarshipCovered || 0));
    return { ...payment, balanceAfter: runningBalance };
  }).reverse();

  const getOriginalPayment = (id) => payments.find(p => p.id === id);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/students')}
            className="text-gray-400 hover:text-gray-600"
          >
            <FiArrowLeft className="h-6 w-6" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{student.name}</h1>
            <p className="text-gray-600">{student.class}</p>
          </div>
        </div>
        <button
          onClick={() => setShowPaymentForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors"
        >
          <FiPlus className="h-4 w-4" />
          <span>Add Payment</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Student Information */}
        <div className="lg:col-span-1 space-y-6">
          {/* Basic Info */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Student Information</h3>
            <div className="space-y-3">
              <div className="flex items-center text-sm">
                <FiMail className="h-4 w-4 text-gray-400 mr-3" />
                <span className="text-gray-600">{student.email}</span>
              </div>
              <div className="flex items-center text-sm">
                <FiPhone className="h-4 w-4 text-gray-400 mr-3" />
                <span className="text-gray-600">{student.phone}</span>
              </div>
              <div className="flex items-center text-sm">
                <FiMapPin className="h-4 w-4 text-gray-400 mr-3" />
                <span className="text-gray-600">{student.address}</span>
              </div>
              <div className="flex items-center text-sm">
                <FiCalendar className="h-4 w-4 text-gray-400 mr-3" />
                <span className="text-gray-600">Enrolled: {student.enrollmentDate}</span>
              </div>
            </div>
          </div>

          {/* Scholarship Information */}
          {student.hasScholarship && scholarship && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <FiAward className="h-5 w-5 text-yellow-500 mr-2" />
                Scholarship Details
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="font-medium text-gray-900">{scholarship.name}</p>
                  <p className="text-sm text-gray-600">{scholarship.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Amount</p>
                    <p className="font-semibold text-green-600">
                      ₦{scholarship.amount.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Coverage</p>
                    <p className="font-semibold text-green-600">{scholarship.coverage}%</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Criteria</p>
                  <p className="text-sm font-medium">{scholarship.criteria}</p>
                </div>
              </div>
            </div>
          )}

          {/* Financial Summary */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <FiDollarSign className="h-5 w-5 text-green-500 mr-2" />
              Financial Summary
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Fees</span>
                <span className="font-semibold">₦{balance.totalFees.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Amount Paid</span>
                <span className="font-semibold text-green-600">
                  ₦{balance.totalPaid.toLocaleString()}
                </span>
              </div>
              {balance.totalScholarshipCovered > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Scholarship Covered</span>
                  <span className="font-semibold text-yellow-600">
                    ₦{balance.totalScholarshipCovered.toLocaleString()}
                  </span>
                </div>
              )}
              <hr />
              <div className="flex justify-between">
                <span className="font-semibold text-gray-900">Balance Due</span>
                <span className={`font-bold ${balance.balance > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  ₦{Math.abs(balance.balance).toLocaleString()}
                  {balance.balance <= 0 && ' (Paid)'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment History */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Payment History</h3>
            </div>
            <div className="p-6">
              {payments.length > 0 ? (
                <div className="space-y-4">
                  {paymentsWithBalance.map((payment) => {
                    const fee = fees.find(f => f.id === payment.feeId);
                    const isVoided = payment.status === 'voided';
                    const originalPayment = payment.originalPaymentId ? getOriginalPayment(payment.originalPaymentId) : null;

                    return (
                      <div key={payment.id} className={`border rounded-lg p-4 ${isVoided ? 'bg-red-50 border-red-200' : 'border-gray-200'}`}>
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <FiCreditCard className={`h-4 w-4 ${isVoided ? 'text-red-400' : 'text-gray-400'}`} />
                              <span className={`font-medium ${isVoided ? 'text-red-700 line-through' : 'text-gray-900'}`}>{fee?.name}</span>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                isVoided 
                                  ? 'bg-red-100 text-red-800'
                                  : payment.status === 'completed' 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {isVoided ? 'Voided' : payment.status}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">
                              Payment method: {payment.method.replace('_', ' ')}
                            </p>
                            <p className="text-sm text-gray-600">
                              Date: {new Date(payment.paymentDate).toLocaleDateString()}
                            </p>
                            {payment.notes && <p className="text-xs text-gray-500 mt-1 italic">{payment.notes}</p>}
                          </div>
                          <div className="text-right">
                            <p className={`font-semibold ${isVoided ? 'text-red-700 line-through' : 'text-gray-900'}`}>
                              ₦{payment.amount.toLocaleString()}
                            </p>
                            {payment.scholarshipCovered > 0 && (
                              <p className={`text-sm ${isVoided ? 'text-red-500 line-through' : 'text-green-600'}`}>
                                + ₦{payment.scholarshipCovered.toLocaleString()} (Scholarship)
                              </p>
                            )}
                            {!isVoided && (
                              <button onClick={() => handleEditClick(payment)} className="text-xs text-blue-600 hover:underline mt-1">
                                <FiEdit className="h-3 w-3 inline mr-1"/>Edit
                              </button>
                            )}
                          </div>
                        </div>
                        {!isVoided && (
                          <div className="border-t mt-3 pt-3">
                            <div className="flex justify-end items-center text-sm">
                              <span className="text-gray-600">Balance after payment:</span>
                              <span className={`font-bold ml-2 ${payment.balanceAfter > 0 ? 'text-red-600' : 'text-green-600'}`}>
                                ₦{payment.balanceAfter.toLocaleString()}
                              </span>
                            </div>
                          </div>
                        )}
                        {originalPayment && (
                           <div className="bg-yellow-50 border-yellow-200 border rounded-md p-2 mt-3 text-xs">
                             <p className="font-semibold flex items-center"><FiRotateCcw className="h-3 w-3 mr-1"/>This payment updates a previous record.</p>
                             <p className="text-gray-600">Original Amount: ₦{originalPayment.amount.toLocaleString()} on {new Date(originalPayment.paymentDate).toLocaleDateString()}</p>
                           </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <FiCreditCard className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No payments yet</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    This student hasn't made any payments yet.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Add Payment Modal */}
      {showPaymentForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {editingPayment ? 'Update Payment' : 'Add Payment'}
              </h2>
              <form onSubmit={handlePaymentSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Fee Type
                  </label>
                  <select
                    required
                    value={paymentData.feeId}
                    onChange={(e) => setPaymentData({...paymentData, feeId: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Fee</option>
                    {fees.map((fee) => (
                      <option key={fee.id} value={fee.id}>
                        {fee.name} - ₦{fee.amount.toLocaleString()}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Amount
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={paymentData.amount}
                    onChange={(e) => setPaymentData({...paymentData, amount: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Payment Method
                  </label>
                  <select
                    value={paymentData.method}
                    onChange={(e) => setPaymentData({...paymentData, method: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="bank_transfer">Bank Transfer</option>
                    <option value="credit_card">Credit Card</option>
                    <option value="cash">Cash</option>
                    <option value="check">Check</option>
                  </select>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    {editingPayment ? 'Update Payment' : 'Add Payment'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDetail;
