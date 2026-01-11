import React, { useEffect, useState } from "react";

const Form = ({ addEmployee, editEmployee, updateEmployeeData }) => {
  const [input, setInput] = useState({
    name: "",
    salary: "",
    phone: "",
    email: "",
    department: "",
    gender: "",
    empId: "",
    hobbies: [],
  });
  const [err, setErr] = useState({});

  useEffect(() => {
    if (editEmployee) {
      setInput(editEmployee);
    }
  }, [editEmployee]);

  const handleChange = (e) => {
    const { name, id, value, type, checked } = e.target;

    if (type === "checkbox" && name === "skills") {
      setInput((prev) => ({
        ...prev,
        hobbies: checked
          ? [...prev.hobbies, value]
          : prev.hobbies.filter((hobby) => hobby !== value),
      }));

      setErr((prev) => ({ ...prev, hobbiesError: "" }));
      return;
    }

    setInput((prev) => ({
      ...prev,
      [type === "radio" ? name : id]: value,
    }));

    const field = type === "radio" ? name : id;
    setErr((prev) => ({ ...prev, [field + "Error"]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // form validation
    const errors = {};
    const emailRgx = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (input.name.trim() === "") {
      errors.nameError = "Please Enter Valid Name";
    }

    if (input.email.trim() === "" || !emailRgx.test(input.email.trim())) {
      errors.emailError = "Please Enter valid Email";
    }

    if (input.salary.trim() === "") {
      errors.salaryError = "Please Enter Salary";
    }

    if (input.department === "") {
      errors.departmentError = "Please select Department";
    }

    if (input.phone.trim() === "" || input.phone.length !== 10) {
      errors.phoneError = "Please Enter Valid Phone Number";
    }

    if (input.gender === "") {
      errors.genderError = "Plese Select Your Gender";
    }

    if (input.empId.trim() === "" || input.empId.length !== 4) {
      errors.empIdError = "Empoyee ID must be 4 digit";
    }

    if (input.hobbies.length < 1) {
      errors.hobbiesError = "Please Select atleast 1 Hobby";
    }

    setErr(errors);
    if (Object.keys(errors).length > 0) return;

    if (editEmployee) {
      updateEmployeeData(input);
    } else {
      const emp = {
        id: Date.now(),
        ...input,
      };

      addEmployee(emp);
    }
    setInput({
      name: "",
      salary: "",
      phone: "",
      email: "",
      department: "",
      gender: "",
      empId: "",
      hobbies: [],
    });
  };

  const inputClass = (hasError) =>
    hasError
      ? "bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 dark:bg-gray-700 focus:border-red-500 block w-full p-2.5 dark:text-red-500 dark:placeholder-red-500 dark:border-red-500"
      : "bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white";

  const errorTextClass = "mt-2 text-sm text-red-600 dark:text-red-500";

  return (
    <div>
      <form className="max-w-4xl mx-auto" noValidate onSubmit={handleSubmit}>
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-6/12 px-0 md:px-4">
            <div className="mb-5">
              <label
                htmlFor="name"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                Your Name :
              </label>
              <input
                type="text"
                id="name"
                className={inputClass(err.nameError)}
                required
                value={input.name}
                onChange={handleChange}
              />
              {err.nameError && (
                <p className={errorTextClass}>{err.nameError}</p>
              )}
            </div>
            <div className="mb-5">
              <label
                htmlFor="salary"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                Your salary :
              </label>
              <input
                type="number"
                id="salary"
                className={inputClass(err.salaryError)}
                required
                value={input.salary}
                onChange={handleChange}
              />

              {err.salaryError && (
                <p className={errorTextClass}>{err.salaryError}</p>
              )}
            </div>
            <div className="mb-5">
              <label
                htmlFor="phone"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                Your Phone Number :
              </label>
              <input
                type="number"
                id="phone"
                className={inputClass(err.phoneError)}
                required
                value={input.phone}
                onChange={handleChange}
              />
              {err.phoneError && (
                <p className={errorTextClass}>{err.phoneError}</p>
              )}
            </div>
            <div className="mb-5">
              <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                Employee ID :
              </label>
              <input
                type="text"
                id="empId"
                required
                value={input.empId}
                onChange={handleChange}
                className={inputClass(err.empIdError)}
              />
              {err.empIdError && (
                <p className={errorTextClass}>{err.empIdError}</p>
              )}
            </div>
          </div>
          <div className="w-full md:w-6/12 px-0 md:px-4">
            <div className="mb-5">
              <label
                htmlFor="email"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                Your email :
              </label>
              <input
                type="email"
                id="email"
                className={inputClass(err.emailError)}
                placeholder="name@flowbite.com"
                required
                value={input.email}
                onChange={handleChange}
              />
              {err.emailError && (
                <p className={errorTextClass}>{err.emailError}</p>
              )}
            </div>
            <div className="mb-5">
              <label
                htmlFor="department"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                Your Department
              </label>
              <select
                id="department"
                className={inputClass(err.departmentError)}
                value={input.department}
                onChange={handleChange}
              >
                <option value="">Please Select Your Department</option>
                <option value="1">Finanace</option>
                <option value="2">IT</option>
                <option value="3">Sales</option>
                <option value="4">Marketing</option>
              </select>
              {err.departmentError && (
                <p className={errorTextClass}>{err.departmentError}</p>
              )}
            </div>
            <div className="mb-5">
              <label className="block mb-4 text-sm font-medium text-gray-900 dark:text-white">
                Gender :
              </label>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center mb-4">
                  <input
                    id="female"
                    type="radio"
                    name="gender"
                    value="female"
                    onChange={handleChange}
                    checked={input.gender === "female"}
                    className="w-4 h-4 border-gray-300 focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-600 dark:focus:bg-blue-600 dark:bg-gray-700 dark:border-gray-600"
                  />
                  <label
                    htmlFor="female"
                    className="block ms-2  text-sm font-medium text-gray-900 dark:text-gray-300"
                  >
                    Female
                  </label>
                </div>
                <div className="flex  items-center mb-4">
                  <input
                    id="male"
                    type="radio"
                    name="gender"
                    value="male"
                    onChange={handleChange}
                    checked={input.gender === "male"}
                    className="w-4 h-4 border-gray-300 focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-600 dark:focus:bg-blue-600 dark:bg-gray-700 dark:border-gray-600"
                  />
                  <label
                    htmlFor="male"
                    className="block ms-2  text-sm font-medium text-gray-900 dark:text-gray-300"
                  >
                    Male
                  </label>
                </div>
              </div>
              {err.genderError && (
                <p className={errorTextClass}>{err.genderError}</p>
              )}
            </div>
            <div className="mb-5">
              <label className="block mb-3 text-sm font-medium text-gray-900 dark:text-white">
                Hobbies :
              </label>
              <div className="flex flex-wrap items-center gap-4">
                {["Sports", "Reading", "Travel", "Music"].map((hobby) => (
                  <label
                    key={hobby}
                    className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                  >
                    <input
                      type="checkbox"
                      id={hobby.toLowerCase()}
                      name="skills"
                      value={hobby}
                      checked={input.hobbies.includes(hobby)}
                      onChange={handleChange}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                    />
                    {hobby}
                  </label>
                ))}
              </div>
              {err.hobbiesError && (
                <p className={errorTextClass}>{err.hobbiesError}</p>
              )}
            </div>
          </div>
        </div>
        <div className="mb-5 text-center">
          <button
            type="submit"
            className={`text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center ${
              editEmployee
                ? "dark:bg-emerald-600 dark:hover:bg-emerald-700 dark:focus:ring-emerald-800"
                : "dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            }`}
          >
            {editEmployee ? "Update" : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Form;
