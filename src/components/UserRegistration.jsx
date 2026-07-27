import { useState } from "react";

const departmentOptions = [
  {
    value: "accounting",
    label: "Accounting",
    positions: [
      { value: "accountant", label: "Accountant" },
      { value: "senior-accountant", label: "Senior Accountant" },
      { value: "payroll-officer", label: "Payroll Officer" },
    ],
  },
  {
    value: "development",
    label: "Development",
    positions: [
      { value: "frontend-developer", label: "Frontend Developer" },
      { value: "backend-developer", label: "Backend Developer" },
      { value: "system-analyst", label: "System Analyst" },
    ],
  },
  {
    value: "human-resources",
    label: "Human Resources",
    positions: [
      { value: "hr-officer", label: "HR Officer" },
      { value: "hr-manager", label: "HR Manager" },
    ],
  },
];

const hobbies = [
  { value: "music", label: "Music" },
  { value: "movie", label: "Movies" },
  { value: "plastic-model", label: "Plastic Model" },
];

const genders = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "others", label: "Others" },
];

const initialForm = {
  username: "",
  firstname: "",
  lastname: "",
  gender: "",
  hobbies: [],
  department: "",
  jobPosition: "",
};

function UserRegistration() {
  const [formData, setFormData] = useState(initialForm);
  const [submittedData, setSubmittedData] = useState(null);

  const selectedDepartment = departmentOptions.find(
    (department) => department.value === formData.department,
  );

  const jobPositions = selectedDepartment?.positions ?? [];

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    if (type === "checkbox" && name === "hobbies") {
      setFormData((previous) => ({
        ...previous,
        hobbies: checked
          ? [...previous.hobbies, value]
          : previous.hobbies.filter((hobby) => hobby !== value),
      }));
      return;
    }

    if (name === "department") {
      const nextDepartment = departmentOptions.find(
        (department) => department.value === value,
      );

      setFormData((previous) => ({
        ...previous,
        department: value,
        jobPosition: nextDepartment?.positions[0]?.value ?? "",
      }));
      return;
    }

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedData(formData);
  };

  const handleReset = () => {
    setFormData(initialForm);
    setSubmittedData(null);
  };

  return (
    <div className="registration-page">
      <form className="registration-card" onSubmit={handleSubmit}>
        <h1>User Registration</h1>

        <div className="form-grid">
          <div className="form-row">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <label htmlFor="firstname">Firstname</label>
            <input
              id="firstname"
              name="firstname"
              type="text"
              value={formData.firstname}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <label htmlFor="lastname">Lastname</label>
            <input
              id="lastname"
              name="lastname"
              type="text"
              value={formData.lastname}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <span>Gender</span>
            <div className="option-group">
              {genders.map((gender) => (
                <label key={gender.value} className="option-item">
                  <input
                    type="radio"
                    name="gender"
                    value={gender.value}
                    checked={formData.gender === gender.value}
                    onChange={handleChange}
                  />
                  {gender.label}
                </label>
              ))}
            </div>
          </div>

          <div className="form-row">
            <span>Hobbies</span>
            <div className="option-group">
              {hobbies.map((hobby) => (
                <label key={hobby.value} className="option-item">
                  <input
                    type="checkbox"
                    name="hobbies"
                    value={hobby.value}
                    checked={formData.hobbies.includes(hobby.value)}
                    onChange={handleChange}
                  />
                  {hobby.label}
                </label>
              ))}
            </div>
          </div>

          <div className="form-row">
            <label htmlFor="department">Department</label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
            >
              <option value="">Select department</option>
              {departmentOptions.map((department) => (
                <option key={department.value} value={department.value}>
                  {department.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <label htmlFor="jobPosition">Job Position</label>
            <select
              id="jobPosition"
              name="jobPosition"
              value={formData.jobPosition}
              onChange={handleChange}
              disabled={!selectedDepartment}
            >
              <option value="">
                {selectedDepartment
                  ? "Select job position"
                  : "Choose department first"}
              </option>
              {jobPositions.map((position) => (
                <option key={position.value} value={position.value}>
                  {position.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="button-row">
          <button
            type="button"
            className="secondary-button"
            onClick={handleReset}
          >
            Reset
          </button>
          <button type="submit" className="primary-button">
            Submit
          </button>
        </div>
      </form>

      {submittedData && (
        <div className="result-card">
          <h2>Submitted Data</h2>
          <div className="summary-grid">
            <span>Username</span>
            <strong>{submittedData.username || "-"}</strong>

            <span>Firstname</span>
            <strong>{submittedData.firstname || "-"}</strong>

            <span>Lastname</span>
            <strong>{submittedData.lastname || "-"}</strong>

            <span>Gender</span>
            <strong>{submittedData.gender || "-"}</strong>

            <span>Hobbies</span>
            <strong>
              {submittedData.hobbies.length
                ? submittedData.hobbies.join(", ")
                : "-"}
            </strong>

            <span>Job Position</span>
            <strong>{submittedData.jobPosition || "-"}</strong>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserRegistration;
