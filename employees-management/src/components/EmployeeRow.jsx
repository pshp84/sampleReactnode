import { useState } from "react";

const EmployeeRow = ({ employee, isExpanded, onExpand, onUpdate }) => {
  const [editData, setEditData] = useState({
    name: employee.name,
    position: employee.position,
    experience: employee.experience,
    team: employee.team,
    birthday: employee.birthday,
    email: employee.email,
    phone: employee.phone,
    address: employee.address,
    status: employee.status,
  });

  const handleSave = () => {
    onUpdate(employee.id, editData);
  };

  const handleInputChange = (field, value) => {
    setEditData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <>
      <tr className={`hover:bg-gray-50 ${isExpanded ? "bg-gray-50" : ""}`}>
        <td className="py-3 px-4 border-b border-gray-100">
          <input type="checkbox" className="rounded border-gray-300" />
        </td>

        <td className="py-3 px-4 border-b border-gray-100">
          <div>
            <div className="font-semibold text-gray-900">{employee.name}</div>
            <div className="text-xs text-gray-500">ID: {employee.id}</div>
          </div>
        </td>

        <td className="py-3 px-4 border-b border-gray-100">
          <div>
            <div className="font-medium">{employee.position}</div>
            <div className="text-xs text-gray-500">{employee.experience}</div>
          </div>
        </td>

        <td className="py-3 px-4 border-b border-gray-100">{employee.team}</td>
        <td className="py-3 px-4 border-b border-gray-100">
          {employee.birthday}
        </td>

        <td className="py-3 px-4 border-b border-gray-100">
          <div>
            <div className="text-primary-600">{employee.email}</div>
            <div className="text-xs text-gray-500">{employee.phone}</div>
          </div>
        </td>

        <td className="py-3 px-4 border-b border-gray-100">
          {employee.address}
        </td>

        <td className="py-3 px-4 border-b border-gray-100">
          <span
            className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
              employee.status === "Full-time"
                ? "bg-green-100 text-green-700"
                : employee.status === "Part-time"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-blue-100 text-blue-700"
            }`}
          >
            {employee.status}
          </span>
        </td>

        <td className="py-3 px-4 border-b border-gray-100">
          <button
            onClick={() => onExpand(employee.id)}
            className="p-1 hover:bg-gray-200 rounded transition"
          >
            <svg
              className={`w-4 h-4 transition-transform ${
                isExpanded ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </td>
      </tr>

      {isExpanded && (
        <tr>
          <td colSpan="9" className="bg-gray-50">
            <div className="p-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    value={editData.name.split(" ")[0] || ""}
                    onChange={(e) =>
                      handleInputChange(
                        "name",
                        `${e.target.value} ${editData.name.split(" ")[1] || ""}`
                      )
                    }
                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                {/* Surname */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Surname
                  </label>
                  <input
                    type="text"
                    value={editData.name.split(" ")[1] || ""}
                    onChange={(e) =>
                      handleInputChange(
                        "name",
                        `${editData.name.split(" ")[0]} ${e.target.value}`
                      )
                    }
                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                {/* Position */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Position
                  </label>
                  <select
                    value={editData.position}
                    onChange={(e) =>
                      handleInputChange("position", e.target.value)
                    }
                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-primary-500"
                  >
                    <option>Product manager</option>
                    <option>Designer</option>
                    <option>Developer</option>
                  </select>
                </div>

                {/* Team */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Team
                  </label>
                  <select
                    value={editData.team}
                    onChange={(e) => handleInputChange("team", e.target.value)}
                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-primary-500"
                  >
                    <option>10</option>
                    <option>15</option>
                    <option>21</option>
                    <option>35</option>
                  </select>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={editData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                {/* Experience */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Experience
                  </label>
                  <select
                    value={editData.experience}
                    onChange={(e) =>
                      handleInputChange("experience", e.target.value)
                    }
                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-primary-500"
                  >
                    <option>1 year</option>
                    <option>2 years</option>
                    <option>3 years</option>
                    <option>5+ years</option>
                  </select>
                </div>

                {/* Birthday */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Birthday
                  </label>
                  <input
                    type="text"
                    value={editData.birthday}
                    onChange={(e) =>
                      handleInputChange("birthday", e.target.value)
                    }
                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Address
                  </label>
                  <select
                    value={editData.address}
                    onChange={(e) =>
                      handleInputChange("address", e.target.value)
                    }
                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-primary-500"
                  >
                    <option>Minsk, Pobeditelay, 135</option>
                    <option>Minsk, Derzinskogo, 47</option>
                  </select>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Phone
                  </label>
                  <input
                    type="text"
                    value={editData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Status
                  </label>
                  <select
                    value={editData.status}
                    onChange={(e) =>
                      handleInputChange("status", e.target.value)
                    }
                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-primary-500"
                  >
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                  </select>
                </div>
              </div>

              {/* Save Button */}
              <div className="flex justify-end mt-6 border-t border-gray-200 pt-4">
                <button
                  onClick={handleSave}
                  className="bg-primary-500 hover:bg-primary-600 text-white px-5 py-2 rounded-lg font-medium transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
};

export default EmployeeRow;
