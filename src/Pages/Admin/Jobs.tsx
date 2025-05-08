import {  useState } from 'react';
import { FiEdit2, FiTrash2, FiPlus, FiSearch } from 'react-icons/fi';
import { JobList_Response } from '../../Types/job';
import { useOutletContext } from 'react-router-dom';
import { User } from '../../Types/user';
type AdminContextType = {
    jobs: JobList_Response[];
    users: User[];
};
const AdminJobs = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
    const [selectedJob, setSelectedJob] = useState<JobList_Response | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);
    const [selectedJobs, setSelectedJobs] = useState<number[]>([]);
    const context = useOutletContext<AdminContextType>();
    const jobs = (context?.jobs ?? []).sort((a, b) => (a.JobId < b.JobId ? 1 : -1));
    // Filter jobs based on search term
    const filteredJobs = jobs.filter(job =>
        job.Title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        // job.employer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.Location?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Get current jobs for pagination
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentJobs = filteredJobs.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);

    const handleAdd = () => {
        setModalMode('add');
        setSelectedJob(null);
        setIsModalOpen(true);
    };

    const handleEdit = (job: JobList_Response) => {
        setModalMode('edit');
        setSelectedJob(job);
        setIsModalOpen(true);
    };


    const handleDelete = (jobId: number) => {
        if (confirm('Bạn chắc chắn xóa công việc này chứ?')) {
            // Add delete logic here
            console.log('Delete job:', jobId);
        }
    };

    const handleBulkDelete = () => {
        if (selectedJobs.length === 0) {
            alert('Vui lòng chọn ít nhất một công việc để xóa.');
            return;
        }
        if (confirm(`Bạn chắc chắn muốn xóa công việc ${selectedJobs.length}?`)) {
            // Add bulk delete logic here
            console.log('Delete jobs:', selectedJobs);
            setSelectedJobs([]);
        }
    };

    const handleSelectJob = (jobId: number) => {
        setSelectedJobs(prev => {
            if (prev.includes(jobId)) {
                return prev.filter(id => id !== jobId);
            }
            return [...prev, jobId];
        });
    };

    const handleSelectAll = () => {
        if (selectedJobs.length === currentJobs.length) {
            setSelectedJobs([]);
        } else {
            setSelectedJobs(currentJobs.map(job => job.JobId));
        }
    };

    const handlePageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
        setSelectedJobs([]);
    };

    const formatSalary = (salary: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(salary);
    };

    return (
        <div className="flex-1 overflow-auto">
            <header className="bg-white shadow-sm sticky top-0 z-10">
                <div className="flex items-center justify-between px-6 py-4">
                    <h1 className="text-2xl font-semibold text-gray-800">Jobs</h1>
                    <div className="flex space-x-3">
                        {selectedJobs.length > 0 && (
                            <button
                                onClick={handleBulkDelete}
                                className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                            >
                                <FiTrash2 className="w-5 h-5 mr-2" />
                                Xóa mục đã chọn ({selectedJobs.length})
                            </button>
                        )}
                        <button
                            onClick={handleAdd}
                            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                            <FiPlus className="w-5 h-5 mr-2" />
                            Thêm công việc
                        </button>
                    </div>
                </div>
            </header>

            <main className="p-6">
                <div className="mb-4">
                    <div className="relative">
                        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search jobs..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left">
                                        <input
                                            type="checkbox"
                                            checked={selectedJobs.length === currentJobs.length && currentJobs.length > 0}
                                            onChange={handleSelectAll}
                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                        />
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Salary</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Salary Unit</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date Range</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employer</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {currentJobs.map((job) => (
                                    <tr key={job.JobId} className={selectedJobs.includes(job.JobId) ? 'bg-blue-50' : ''}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <input
                                                type="checkbox"
                                                checked={selectedJobs.includes(job.JobId)}
                                                onChange={() => handleSelectJob(job.JobId)}
                                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">{job.JobId}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">{job.Title}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">{formatSalary(Number(job.Salary))}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">{job.SalaryUnit}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {(job.DateFrom ? new Date(job.DateFrom).toISOString().slice(0, 10) : "")}
                                            {" to "}
                                            {(job.DateTo ? new Date(job.DateTo).toISOString().slice(0, 10) : "")}
                                        </td>

                                        <td className="px-6 py-4 whitespace-nowrap capitalize">{job.JobType}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">{job.EmployerId}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">{job.JobCategoryId}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">{job.Location}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${job.IsClosed ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                                                {job.IsClosed ? 'Closed' : 'Active'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <button
                                                onClick={() => handleEdit(job)}
                                                className="text-blue-600 hover:text-blue-900 mr-4"
                                            >
                                                <FiEdit2 className="w-5 h-5" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(job.JobId)}
                                                className="text-red-600 hover:text-red-900"
                                            >
                                                <FiTrash2 className="w-5 h-5" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="px-6 py-3 flex items-center justify-between border-t border-gray-200">
                        <div className="text-sm text-gray-700">
                            Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredJobs.length)} of {filteredJobs.length} results
                        </div>
                        <div className="flex space-x-2">
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                <button
                                    key={page}
                                    onClick={() => handlePageChange(page)}
                                    className={`px-3 py-1 rounded ${currentPage === page
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                >
                                    {page}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            {/* Job Modal */}
            {isModalOpen && (
                <JobModal
                    mode={modalMode}
                    job={selectedJob}
                    onClose={() => setIsModalOpen(false)}
                    onSubmit={(data) => {
                        console.log('Form submitted:', data);
                        setIsModalOpen(false);
                    }}
                />
            )}
        </div>
    );
};

interface JobModalProps {
    mode: 'add' | 'edit';
    job: JobList_Response | null;
    onClose: () => void;
    onSubmit: (data: any) => void;
}

const JobModal = ({ mode, job, onClose, onSubmit }: JobModalProps) => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData(e.target as HTMLFormElement);
        const data = Object.fromEntries(formData);
        onSubmit(data);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <h2 className="text-xl font-semibold mb-4">{mode === 'add' ? 'Add Job' : 'Edit Job'}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Title</label>
                            <input
                                type="text"
                                name="Title"
                                defaultValue={job?.Title}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Salary</label>
                            <input
                                type="number"
                                name="salary"
                                defaultValue={job?.Salary}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Salary Unit</label>
                            <input
                                type="number"
                                name="amount"
                                defaultValue={job?.SalaryUnit}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Job Type</label>
                            <select
                                name="JobType"
                                defaultValue={job?.JobType}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                required
                            >
                                <option value="full-time">Full Time</option>
                                <option value="part-time">Part Time</option>
                                <option value="contract">Contract</option>
                                <option value="freelance">Freelance</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Date From</label>
                            <input
                                type="date"
                                name="dateFrom"
                                defaultValue={job?.DateFrom}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Date To</label>
                            <input
                                type="date"
                                name="dateTo"
                                defaultValue={job?.DateTo}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Employer</label>
                            <input
                                type="text"
                                name="employer"
                                defaultValue={job?.EmployerId}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Job Category</label>
                            <input
                                type="text"
                                name="jobCategory"
                                defaultValue={job?.JobCategoryId}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Location</label>
                            <input
                                type="text"
                                name="location"
                                defaultValue={job?.Location}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                required
                            />
                        </div>

                        {/* <div className="flex items-center">
                            <input
                                type="checkbox"
                                name="isClosed"
                                defaultChecked={job?.isClosed}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <label className="ml-2 block text-sm text-gray-900">Closed</label>
                        </div> */}
                    </div>

                    <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea
                            name="description"
                            defaultValue={job?.Description}
                            rows={4}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            required
                        />
                    </div>

                    <div className="mt-6 flex justify-end space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                        >
                            {mode === 'add' ? 'Add Job' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminJobs; 