import React from "react";
import { useState, useEffect } from "react";
import EmployeeRow from "./EmployeeRow";
import { io } from "socket.io-client";

const Employee = () => {
  const socket = io("http://localhost:3001");
  const [employees, setEmployees] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All categories");
  const [expandedRow, setExpandedRow] = useState(null);
  const [viewMode, setViewMode] = useState("table");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  // New state for filters and sorting
  const [filters, setFilters] = useState({
    name: "",
    position: "",
    team: "",
    birthday: "",
    email: "",
    address: "",
    status: "",
  });
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "asc",
  });

  const uniquePositions = React.useMemo(
    () => [...new Set(employees.map((e) => e.position))],
    [employees]
  );
  const uniqueAddresses = React.useMemo(
    () => [...new Set(employees.map((e) => e.address))],
    [employees]
  );
  const uniqueStatuses = React.useMemo(
    () => [...new Set(employees.map((e) => e.status))],
    [employees]
  );

  useEffect(() => {
    function onConnect() {
      console.log("Connected to socket server!");
    }

    function onInitialData(data) {
      console.log("Received initial data:", data);
      setEmployees(data);
    }

    socket.on("connect", onConnect);
    socket.on("initial_data", onInitialData);

    return () => {
      socket.off("connect", onConnect);
      socket.off("initial_data", onInitialData);
    };
  }, []);

  // Filter function
  const handleFilterChange = (column, value) => {
    setFilters((prev) => ({
      ...prev,
      [column]: value,
    }));
  };

  // Sort function
  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  // Apply filters and sorting
  const filteredAndSortedEmployees = employees
    .filter((employee) => {
      // Apply search term filter
      const searchMatch =
        employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.email.toLowerCase().includes(searchTerm.toLowerCase());

      // Apply column filters
      const nameMatch = employee.name
        .toLowerCase()
        .includes(filters.name.toLowerCase());
      const positionMatch =
        !filters.position || employee.position === filters.position;
      const teamMatch = employee.team.toString().includes(filters.team);
      // Birthday filter: match YYYY-MM-DD
      const birthdayMatch =
        !filters.birthday ||
        (() => {
          // Convert "Aug 15, 1986" to YYYY-MM-DD
          const date = new Date(employee.birthday);
          if (isNaN(date.getTime())) return false;
          const formatted = date.toISOString().slice(0, 10);
          return formatted === filters.birthday;
        })();
      const emailMatch = employee.email
        .toLowerCase()
        .includes(filters.email.toLowerCase());
      const addressMatch =
        !filters.address || employee.address === filters.address;
      const statusMatch = !filters.status || employee.status === filters.status;

      return (
        searchMatch &&
        nameMatch &&
        positionMatch &&
        teamMatch &&
        birthdayMatch &&
        emailMatch &&
        addressMatch &&
        statusMatch
      );
    })
    .sort((a, b) => {
      if (!sortConfig.key) return 0;

      let aValue = a[sortConfig.key];
      let bValue = b[sortConfig.key];

      // Handle numeric sorting for team
      if (sortConfig.key === "team") {
        aValue = parseInt(aValue);
        bValue = parseInt(bValue);
      }

      if (aValue < bValue) {
        return sortConfig.direction === "asc" ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === "asc" ? 1 : -1;
      }
      return 0;
    });

  // Pagination logic
  const totalEmployees = filteredAndSortedEmployees.length;
  const totalPages = Math.ceil(totalEmployees / pageSize);
  const paginatedEmployees = filteredAndSortedEmployees.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Reset page when filters/search change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [filters, searchTerm]);

  const handleExpandRow = (id) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  const handleUpdateEmployee = (id, updatedData) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === id ? { ...emp, ...updatedData } : emp))
    );
    setExpandedRow(null);
  };

  return (
    <div className="">
      {/* Header */}
      <div className="flex flex-col gap-16 p-5">
        <h1 className="text-primary-700 text-3xl font-bold">Employees</h1>
        <div className="flex justify-between w-full">
          {/* Left Side */}
          <div className="flex items-center border border-gray-300 rounded-lg w-[500px] bg-white overflow-hidden">
            {/* Dropdown */}
            <select
              className="bg-gray-50 px-3 py-2 text-gray-700 focus:outline-none border-gray-300 border-r-1 h-10 w-36"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option>All categories</option>
              <option>Designer</option>
              <option>Product manager</option>
            </select>

            {/* Search Input */}
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 px-3 py-2 focus:outline-none h-10 w-20"
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <button className="bg-teal-500 hover:bg-teal-600 text-white flex items-center justify-center px-3 h-10">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35m2.1-5.4a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0z"
                />
              </svg>
            </button>
          </div>

          {/* Right Side */}
          <div className="flex space-x-3 mr-2">
            <button className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              <span>Add employee</span>
            </button>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode("table")}
                className={`p-2 rounded ${
                  viewMode === "table" ? "bg-gray-200" : "hover:bg-gray-100"
                }`}
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded ${
                  viewMode === "grid" ? "bg-gray-200" : "hover:bg-gray-100"
                }`}
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm mt-5">
        <div className="overflow-x-auto w-full">
          <table className="min-w-full table-fixed">
            <thead>
              {/* Column Headers */}
              <tr>
                <th className="bg-gray-50 text-gray-600 text-sm font-medium py-3 px-4 text-left w-12"></th>
                <th className="bg-gray-50 text-gray-600 text-sm font-medium py-3 px-4 text-left">
                  <div className="flex items-center justify-between">
                    <span>Name/ID</span>
                    <button
                      onClick={() => handleSort("name")}
                      className="ml-2 p-1 hover:bg-gray-200 rounded"
                    >
                      {sortConfig.key === "name" ? (
                        sortConfig.direction === "asc" ? (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 15l7-7 7 7"
                            />
                          </svg>
                        ) : (
                          <svg
                            className="w-4 h-4"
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
                        )
                      ) : (
                        <svg
                          className="w-4 h-4 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                          />
                        </svg>
                      )}
                    </button>
                  </div>
                </th>
                <th className="bg-gray-50 text-gray-600 text-sm font-medium py-3 px-4 text-left">
                  <div className="flex items-center justify-between">
                    <span>Position</span>
                    <button
                      onClick={() => handleSort("position")}
                      className="ml-2 p-1 hover:bg-gray-200 rounded"
                    >
                      {sortConfig.key === "position" ? (
                        sortConfig.direction === "asc" ? (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 15l7-7 7 7"
                            />
                          </svg>
                        ) : (
                          <svg
                            className="w-4 h-4"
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
                        )
                      ) : (
                        <svg
                          className="w-4 h-4 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                          />
                        </svg>
                      )}
                    </button>
                  </div>
                </th>
                <th className="bg-gray-50 text-gray-600 text-sm font-medium py-3 px-4 text-left">
                  <div className="flex items-center justify-between">
                    <span>Team</span>
                    <button
                      onClick={() => handleSort("team")}
                      className="ml-2 p-1 hover:bg-gray-200 rounded"
                    >
                      {sortConfig.key === "team" ? (
                        sortConfig.direction === "asc" ? (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 15l7-7 7 7"
                            />
                          </svg>
                        ) : (
                          <svg
                            className="w-4 h-4"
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
                        )
                      ) : (
                        <svg
                          className="w-4 h-4 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                          />
                        </svg>
                      )}
                    </button>
                  </div>
                </th>
                <th className="bg-gray-50 text-gray-600 text-sm font-medium py-3 px-4 text-left">
                  <div className="flex items-center justify-between">
                    <span>BDay</span>
                    <button
                      onClick={() => handleSort("birthday")}
                      className="ml-2 p-1 hover:bg-gray-200 rounded"
                    >
                      {sortConfig.key === "birthday" ? (
                        sortConfig.direction === "asc" ? (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 15l7-7 7 7"
                            />
                          </svg>
                        ) : (
                          <svg
                            className="w-4 h-4"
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
                        )
                      ) : (
                        <svg
                          className="w-4 h-4 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                          />
                        </svg>
                      )}
                    </button>
                  </div>
                </th>
                <th className="bg-gray-50 text-gray-600 text-sm font-medium py-3 px-4 text-left">
                  <div className="flex items-center justify-between">
                    <span>E-mail / Mobile</span>
                    <button
                      onClick={() => handleSort("email")}
                      className="ml-2 p-1 hover:bg-gray-200 rounded"
                    >
                      {sortConfig.key === "email" ? (
                        sortConfig.direction === "asc" ? (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 15l7-7 7 7"
                            />
                          </svg>
                        ) : (
                          <svg
                            className="w-4 h-4"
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
                        )
                      ) : (
                        <svg
                          className="w-4 h-4 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                          />
                        </svg>
                      )}
                    </button>
                  </div>
                </th>
                <th className="bg-gray-50 text-gray-600 text-sm font-medium py-3 px-4 text-left">
                  <div className="flex items-center justify-between">
                    <span>Address</span>
                    <button
                      onClick={() => handleSort("address")}
                      className=" hover:bg-gray-200 rounded"
                    >
                      {sortConfig.key === "address" ? (
                        sortConfig.direction === "asc" ? (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 15l7-7 7 7"
                            />
                          </svg>
                        ) : (
                          <svg
                            className="w-4 h-4"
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
                        )
                      ) : (
                        <svg
                          className="w-4 h-4 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                          />
                        </svg>
                      )}
                    </button>
                  </div>
                </th>
                <th className="bg-gray-50 text-gray-600 text-sm font-medium py-3 px-4 text-left">
                  <div className="flex items-center justify-between">
                    <span>Status</span>
                    <button
                      onClick={() => handleSort("status")}
                      className="ml-2 p-1 hover:bg-gray-200 rounded"
                    >
                      {sortConfig.key === "status" ? (
                        sortConfig.direction === "asc" ? (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 15l7-7 7 7"
                            />
                          </svg>
                        ) : (
                          <svg
                            className="w-4 h-4"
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
                        )
                      ) : (
                        <svg
                          className="w-4 h-4 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                          />
                        </svg>
                      )}
                    </button>
                  </div>
                </th>
                <th className="bg-gray-50 text-gray-600 text-sm font-medium py-3 px-4 text-left w-12"></th>
              </tr>
              {/* Filter Row */}
              <tr>
                <th className="bg-gray-50 px-4 py-2"></th>
                <th className="bg-gray-50 px-4 py-2">
                  <input
                    type="text"
                    placeholder="Filter name..."
                    value={filters.name}
                    onChange={(e) => handleFilterChange("name", e.target.value)}
                    className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </th>
                <th className="bg-gray-50 px-4 py-2">
                  <select
                    value={filters.position}
                    onChange={(e) =>
                      handleFilterChange("position", e.target.value)
                    }
                    className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="">All</option>
                    {uniquePositions.map((pos) => (
                      <option key={pos} value={pos}>
                        {pos}
                      </option>
                    ))}
                  </select>
                </th>
                <th className="bg-gray-50 px-4 py-2">
                  <input
                    type="text"
                    placeholder="Filter team..."
                    value={filters.team}
                    onChange={(e) => handleFilterChange("team", e.target.value)}
                    className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </th>
                <th className="bg-gray-50 px-4 py-2">
                  <input
                    type="date"
                    value={filters.birthday}
                    onChange={(e) =>
                      handleFilterChange("birthday", e.target.value)
                    }
                    className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </th>
                <th className="bg-gray-50 px-4 py-2">
                  <input
                    type="text"
                    placeholder="Filter email..."
                    value={filters.email}
                    onChange={(e) =>
                      handleFilterChange("email", e.target.value)
                    }
                    className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </th>
                <th className="bg-gray-50 px-4 py-2">
                  <select
                    value={filters.address}
                    onChange={(e) =>
                      handleFilterChange("address", e.target.value)
                    }
                    className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="">All</option>
                    {uniqueAddresses.map((addr) => (
                      <option key={addr} value={addr}>
                        {addr}
                      </option>
                    ))}
                  </select>
                </th>
                <th className="bg-gray-50 px-4 py-2">
                  <select
                    value={filters.status}
                    onChange={(e) =>
                      handleFilterChange("status", e.target.value)
                    }
                    className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="">All</option>
                    {uniqueStatuses.map((stat) => (
                      <option key={stat} value={stat}>
                        {stat}
                      </option>
                    ))}
                  </select>
                </th>
                <th className="bg-gray-50 px-4 py-2"></th>
              </tr>
            </thead>
            <tbody>
              {paginatedEmployees.map((employee) => (
                <EmployeeRow
                  key={employee.id}
                  employee={employee}
                  isExpanded={expandedRow === employee.id}
                  onExpand={handleExpandRow}
                  onUpdate={handleUpdateEmployee}
                />
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between p-6 border-t border-gray-100">
          <div className="flex items-center space-x-2">
            <button
              className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            {/* Page numbers */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                className={`w-8 h-8 flex items-center justify-center rounded ${
                  currentPage === page
                    ? "bg-primary-500 text-white"
                    : "hover:bg-gray-100 text-gray-700"
                }`}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
            <button
              className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages || totalPages === 0}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
          <span className="text-sm text-gray-500">
            {totalEmployees} employees
          </span>
          <select
            className="ml-4 px-2 py-1 border rounded text-sm"
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
          >
            {[5, 10, 20, 50].map((size) => (
              <option key={size} value={size}>
                {size} / page
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default Employee;
