const DisplayTable = ({ employees, deleteEmployee, updateEmployee }) => {
  const getDepartment = (id) => {
    switch (Number(id)) {
      case 1:
        return "Finance";
      case 2:
        return "IT";
      case 3:
        return "sales";
      case 4:
        return "Marketing";
    }
  };

  return (
    <div className="py-20 md:py-10 sm:py-8">
      <div className="container mx-auto relative overflow-x-auto shadow-md sm:rounded-lg ">
        <h1 className="text-center text-white text-3xl my-7">Employee List</h1>
        <table className="rounded-lg w-full text-xs sm:text-sm text-left text-gray-500 dark:text-gray-400 ">
          <thead className="text-xs text-white-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-white-400">
            <tr>
              <th scope="col" className="px-6 py-3">
                NO
              </th>
              <th scope="col" className="px-6 py-3">
                Name
              </th>
              <th scope="col" className="px-6 py-3">
                Email
              </th>
              <th scope="col" className="px-6 py-3">
                Gender
              </th>
              <th scope="col" className="px-6 py-3">
                Phone NUmber
              </th>
              <th scope="col" className="px-6 py-3">
                Salary
              </th>
              <th scope="col" className="px-6 py-3">
                Department
              </th>
              <th scope="col" className="px-6 py-3">
                Emp ID
              </th>
              <th scope="col" className="px-6 py-3">
                Hobbies
              </th>
              <th scope="col" className="px-6 py-3">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td 
                  colSpan="10"
                  className="px-6 py-6 text-center text-gray-500 dark:text-gray-300">
                  No employee found
                </td>
            </tr>
            ): (
              employees.map((emp, idx) => {
              return (
                <tr
                  className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                  key={emp.id}
                >
                  <th
                    scope="row"
                    className="px-6 py-4 font-medium text-white whitespace-nowrap dark:text-white"
                  >
                    {idx + 1}
                  </th>
                  <td className="px-6 py-4">{emp.name}</td>
                  <td className="px-6 py-4">{emp.email}</td>
                  <td className="px-6 py-4">{emp.gender}</td>
                  <td className="px-6 py-4">{emp.phone}</td>
                  <td className="px-6 py-4">{emp.salary}</td>
                  <td className="px-6 py-4">{getDepartment(emp.department)}</td>
                  <td className="px-6 py-4">{emp.empId}</td>
                  <td className="px-6 py-4">{emp.hobbies.join(", ")}</td>
                  <td className="px-6 py-4 flex flex-col sm:flex-row gap-2 sm:gap-3">
                    <button
                      className="font-medium text-blue-600 dark:text-blue-500 hover:underline"
                      onClick={() => {
                        updateEmployee(emp.id);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="font-medium text-red-600 dark:text-red-500 hover:underline"
                      onClick={() => {
                        deleteEmployee(emp.id);
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DisplayTable;
