const Functionality = ({selectedDepartment, searchTerm, setSearchTerm, setSelectedDepartment, salarySort, setSalarySort}) => {
  return (
    <div className="container mx-auto pt-10">
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="mb-5 flex-1">
          <input
            type="text"
            placeholder="Search by name, email, phone"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          />
        </div>

        <div className="mb-5 flex-1">
          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          >
            <option value="">Filter By Department</option>
            <option value="1">Finance</option>
            <option value="2">IT</option>
            <option value="3">Sales</option>
            <option value="4">Marketing</option>
          </select>
        </div>

        <div className="mb-5 flex-1">
          <select
            value={salarySort}
            onChange={(e) => setSalarySort(e.target.value)}
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          >
            <option value="">Sort by Salary</option>
            <option value="asc">Salary ↑ (Low to High)</option>
            <option value="desc">Salary ↓ (High to Low)</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default Functionality