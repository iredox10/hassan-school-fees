import { useState } from 'react';
import { useStudent } from '../context/StudentContext';
import { 
  FiPlus, 
  FiEdit, 
  FiTrash2, 
  FiAward,
  FiUsers,
  FiPercent,
  FiDollarSign
} from 'react-icons/fi';

const Scholarships = () => {
  const { scholarships, setScholarships, students } = useStudent();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingScholarship, setEditingScholarship] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    type: 'academic',
    coverage: '',
    criteria: '',
    description: ''
  });

  const scholarshipTypes = [
    { value: 'academic', label: 'Academic Excellence', color: 'bg-blue-100 text-blue-800' },
    { value: 'need-based', label: 'Need-Based', color: 'bg-green-100 text-green-800' },
    { value: 'sports', label: 'Sports', color: 'bg-orange-100 text-orange-800' },
    { value: 'arts', label: 'Arts & Culture', color: 'bg-purple-100 text-purple-800' },
    { value: 'minority', label: 'Minority', color: 'bg-pink-100 text-pink-800' },
    { value: 'other', label: 'Other', color: 'bg-gray-100 text-gray-800' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const scholarshipData = {
      ...formData,
      amount: parseFloat(formData.amount),
      coverage: parseFloat(formData.coverage),
      id: editingScholarship ? editingScholarship.id : Math.max(...scholarships.map(s => s.id), 0) + 1
    };

    if (editingScholarship) {
      setScholarships(scholarships.map(scholarship => 
        scholarship.id === editingScholarship.id ? scholarshipData : scholarship
      ));
    } else {
      setScholarships([...scholarships, scholarshipData]);
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      amount: '',
      type: 'academic',
      coverage: '',
      criteria: '',
      description: ''
    });
    setShowAddForm(false);
    setEditingScholarship(null);
  };

  const handleEdit = (scholarship) => {
    setFormData({
      name: scholarship.name,
      amount: scholarship.amount.toString(),
      type: scholarship.type,
      coverage: scholarship.coverage.toString(),
      criteria: scholarship.criteria,
      description: scholarship.description
    });
    setEditingScholarship(scholarship);
    setShowAddForm(true);
  };

  const handleDelete = (id) => {
    const studentsWithScholarship = students.filter(s => s.scholarshipId === id);
    if (studentsWithScholarship.length > 0) {
      alert(`Cannot delete this scholarship. ${studentsWithScholarship.length} student(s) are currently using it.`);
      return;
    }

    if (window.confirm('Are you sure you want to delete this scholarship?')) {
      setScholarships(scholarships.filter(scholarship => scholarship.id !== id));
    }
  };

  const getScholarshipTypeInfo = (type) => {
    return scholarshipTypes.find(st => st.value === type) || scholarshipTypes[scholarshipTypes.length - 1];
  };

  const getScholarshipStats = (scholarshipId) => {
    const studentsWithScholarship = students.filter(s => s.scholarshipId === scholarshipId);
    return {
      studentCount: studentsWithScholarship.length,
      students: studentsWithScholarship
    };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Scholarship Management</h1>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors"
        >
          <FiPlus className="h-4 w-4" />
          <span>Add Scholarship</span>
        </button>
      </div>

      {/* Scholarship Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="bg-blue-500 rounded-lg p-3">
              <FiAward className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Scholarships</p>
              <p className="text-2xl font-semibold text-gray-900">{scholarships.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="bg-green-500 rounded-lg p-3">
              <FiUsers className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Students Benefiting</p>
              <p className="text-2xl font-semibold text-gray-900">
                {students.filter(s => s.hasScholarship).length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="bg-purple-500 rounded-lg p-3">
              <FiDollarSign className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Value</p>
              <p className="text-2xl font-semibold text-gray-900">
                ₦{scholarships.reduce((sum, s) => sum + s.amount, 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="bg-orange-500 rounded-lg p-3">
              <FiPercent className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Avg Coverage</p>
              <p className="text-2xl font-semibold text-gray-900">
                {scholarships.length > 0 
                  ? Math.round(scholarships.reduce((sum, s) => sum + s.coverage, 0) / scholarships.length)
                  : 0}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scholarships Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {scholarships.map((scholarship) => {
          const typeInfo = getScholarshipTypeInfo(scholarship.type);
          const stats = getScholarshipStats(scholarship.id);
          
          return (
            <div key={scholarship.id} className="bg-white rounded-lg shadow hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{scholarship.name}</h3>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${typeInfo.color}`}>
                      {typeInfo.label}
                    </span>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(scholarship)}
                      className="text-gray-400 hover:text-blue-600"
                    >
                      <FiEdit className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => handleDelete(scholarship.id)}
                      className="text-gray-400 hover:text-red-600"
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Amount</p>
                      <p className="font-semibold text-green-600">
                        ₦{scholarship.amount.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Coverage</p>
                      <p className="font-semibold text-blue-600">{scholarship.coverage}%</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600">Criteria</p>
                    <p className="text-sm font-medium text-gray-900">{scholarship.criteria}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600">Description</p>
                    <p className="text-sm text-gray-700">{scholarship.description}</p>
                  </div>

                  <div className="border-t pt-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-600">
                        <FiUsers className="h-4 w-4 mr-1" />
                        <span>{stats.studentCount} student{stats.studentCount !== 1 ? 's' : ''}</span>
                      </div>
                      {stats.studentCount > 0 && (
                        <div className="text-xs text-gray-500">
                          Current beneficiaries
                        </div>
                      )}
                    </div>
                    {stats.students.length > 0 && (
                      <div className="mt-2">
                        <div className="flex flex-wrap gap-1">
                          {stats.students.slice(0, 3).map((student) => (
                            <span
                              key={student.id}
                              className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
                            >
                              {student.name}
                            </span>
                          ))}
                          {stats.students.length > 3 && (
                            <span className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                              +{stats.students.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add/Edit Scholarship Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {editingScholarship ? 'Edit Scholarship' : 'Add New Scholarship'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Scholarship Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Academic Excellence Scholarship"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Scholarship Type
                  </label>
                  <select
                    required
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {scholarshipTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Amount (₦)
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="0.01"
                      value={formData.amount}
                      onChange={(e) => setFormData({...formData, amount: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="0.00"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Coverage (%)
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      max="100"
                      value={formData.coverage}
                      onChange={(e) => setFormData({...formData, coverage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Eligibility Criteria
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.criteria}
                    onChange={(e) => setFormData({...formData, criteria: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., GPA above 3.8, Family income below ₦500,000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Brief description of the scholarship"
                  />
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
                    {editingScholarship ? 'Update Scholarship' : 'Add Scholarship'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {scholarships.length === 0 && (
        <div className="text-center py-12">
          <FiAward className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No scholarships available</h3>
          <p className="mt-1 text-sm text-gray-500">
            Get started by adding your first scholarship program.
          </p>
        </div>
      )}
    </div>
  );
};

export default Scholarships;
