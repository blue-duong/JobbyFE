import React, { useState, useEffect } from "react";
import { HiredEmployee } from "../../Types/user";
import { API_GET_EMPLOYEE_INFO } from "../../Service/UserAPI";
import { useNavigate } from "react-router-dom";

interface HiredEmployeesModalProps {
  isOpen: boolean;
  employees: HiredEmployee[];
  onClose: () => void;
}

const HiredEmployeesModal: React.FC<HiredEmployeesModalProps> = ({
  employees,
  onClose,
  isOpen,
}) => {
  const [employeeDetails, setEmployeeDetails] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (employees.length > 0) {
      const fetchEmployeeDetails = async () => {
        setLoading(true);
        try {
          const details = await Promise.all(
            employees.map((employee) =>
              API_GET_EMPLOYEE_INFO(employee.EmployeeId)
            )
          );
          setEmployeeDetails(details);
        } catch (err) {
          setError("Không thể tải thông tin nhân viên.");
        } finally {
          setLoading(false);
        }
      };

      fetchEmployeeDetails();
    }
  }, [employees]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-2xl"
        >
          &times;
        </button>
        <h2 className="text-2xl font-semibold mb-4 text-center">
          Danh sách nhân viên đã thuê
        </h2>
        <div className="max-h-96 overflow-y-auto p-2 border rounded">
          {loading && <p className="text-center">Đang tải thông tin...</p>}
          {error && <p className="text-red-500 text-center">{error}</p>}
          {employees.length === 0 ? (
            <p className="text-center">Không có nhân viên nào được thuê.</p>
          ) : (
            <ul className="space-y-4">
              {employeeDetails.map((employeeDetail, index) => (
                <li
                  key={employees[index].HireId}
                  className="p-4 border rounded-lg bg-gray-100"
                >
                  <p>
                    <strong>Tên:</strong> {employeeDetail.FirstName}{" "}
                    {employeeDetail.LastName}
                  </p>
                  <p>
                    <strong>Trạng thái:</strong> {employees[index].Status}
                  </p>
                  <p>
                    <strong>Ngày thuê:</strong>{" "}
                    {new Date(employees[index].HireDate).toLocaleString()}
                  </p>
                  <button
                    onClick={() => {
                      if (employeeDetail.UserID) {
                        navigate(`/profile/${employeeDetail.UserID}`);
                        window.scrollTo(0, 0);
                      } else {
                        alert("Không thể lấy thông tin hồ sơ.");
                      }
                    }}
                    className="mt-2 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition duration-300"
                  >
                    Xem Hồ Sơ
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default HiredEmployeesModal;
