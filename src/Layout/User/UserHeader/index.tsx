import { Link, useLocation, useNavigate } from "react-router-dom";
import { memo, useState, useEffect, useRef  } from "react";
import useUser from "../../../Hooks/useUser";
import logo from "../../../assets/logo/logo.png";
import NotificationBell from "../../../Components/Notification/NotificationBell";
const UserHeader: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { user, logout } = useUser();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const mobileNavRef = useRef<HTMLDivElement | null>(null);
  const handleLogout = () => {
    logout();
    navigate("/login");
  };
    const loggedInUserId = JSON.parse(
      localStorage.getItem("User") || "{}"
    ).UserId;
 
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
          setIsDropdownOpen(false);
        }
      };
  
      if (isDropdownOpen) {
        document.addEventListener("mousedown", handleClickOutside);
      }
  
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [isDropdownOpen]);
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (mobileNavRef.current && !mobileNavRef.current.contains(event.target as Node)) {
          setIsMobileNavOpen(false);
        }
      };
  
      if (isMobileNavOpen) {
        document.addEventListener("mousedown", handleClickOutside);
      }
  
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [isMobileNavOpen]);

  const isActive = (path: string) => location.pathname === path;
  return (
    <header className="bg-white shadow-lg fixed top-0 left-0 right-0 z-50 w-full px-6">
  <div className="container mx-auto flex justify-between items-center h-[60px] lg:px-16">
        {/* Logo Section */}
        <div className="flex items-center justify-center pt-2">
          <Link to="/">
            <img
              src={logo}
              alt="logo"
              className="w-24 h-auto"
            />
          </Link>
        </div>


        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex font-semibold md:space-x-2 lg:space-x-4 text-black">
          <Link
            to="/"
            className={
              isActive("/")
                ? "text-green-600"
                : "hover:text-green-600"
            }
          >
            Trang chủ
          </Link>
          <Link
            to="/tim-cong-viec"
            className={
              isActive("/tim-cong-viec")
                ? "text-green-600"
                : "hover:text-green-600"
            }
          >
            Tìm công việc
          </Link>
          <Link
            to="/dang-tim-viec"
            className={
              isActive("/dang-tim-viec")
                ? "text-green-600"
                : "hover:text-green-600"
            }
          >
            Đăng công việc
          </Link>
          <Link
            to="/dich-vu"
            className={
              isActive("/dich-vu")
                ? "text-green-600"
                : "hover:text-green-600"
            }
          >
            Dịch vụ
          </Link>
          <Link
            to="/ve-chung-toi"
            className={
              isActive("/ve-chung-toi")
                ? "text-green-600"
                : "hover:text-green-600"
            }
          >
            Về chúng tôi
          </Link>
        </nav>

        {/* User or Login Button */}
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="focus:outline-none"
              >
                <img
                  src={
                    user.Avt ||
                    "data:image/png;base64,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"
                  }
                  alt="User Avatar"
                  className="w-10 h-10 rounded-full border border-gray-300"
                />
              </button>
              {/* Mobile menu button */}
              <button
                className="lg:hidden block text-gray-600"
                onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>

              {/* Dropdown menu for profile and logout */}
              {isDropdownOpen && (
                <div className="absolute right-16 top-16 w-48 bg-white rounded-md shadow-lg z-50"  ref={dropdownRef}>
                  <Link
                    to="/profile"
                    className="block px-4 py-2 text-gray-800 hover:bg-gray-200"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Thông Tin
                  </Link>
                  <Link
                    to="/chat"
                    className="block px-4 py-2 text-gray-800 hover:bg-gray-200"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Chat
                  </Link>
                  <Link
                    to="/order-history"
                    className="block px-4 py-2 text-gray-800 hover:bg-gray-200"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Lịch Sử Order
                  </Link>
                  {/* {user.UserType === "Employer" && (
                    <Link
                      to="/my-posts"
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-200"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      Bài Đăng Của Tôi
                    </Link>
                  )} */}
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-200"
                  >
                    Đăng xuất
                  </button>
                </div>
              )}
              <div className="flex">
                <NotificationBell userId={loggedInUserId} />
              </div>
            </>
          ) : 
          // location.pathname === "/" ? (
          //   <Link
          //     to="/tim-cong-viec"
          //     className="px-4 py-2 bg-green-500 text-white text-lg font-semibold rounded-md hover:bg-green-600 hover:scale-105 transition duration-300"
          //   >
          //     Tìm công việc <span aria-hidden="true">✈️</span>
          //   </Link>
          // ) : 
          (
            <>
               <Link
              to="/login"
              className="hidden md:block px-4 py-2 bg-green-500 text-white font-semibold rounded-full  hover:scale-105 transition duration-300 hover:bg-black"
            >
              Đăng nhập
            </Link>
            
            <button
                className="lg:hidden block text-gray-600"
                onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>

            </>
         
          )}

        </div>

      </div>


      {/* Mobile Navigation Links */}
      {isMobileNavOpen && (
        <div className="lg:hidden" ref={mobileNavRef}>
          <nav className="flex flex-col space-y-2 p-4 text-gray-600 bg-white border-t">
            <Link
              to="/"
              className={
                isActive("/")
                  ? "text-green-600 font-semibold"
                  : "hover:text-green-500"
              }
              onClick={() => setIsMobileNavOpen(false)}
            >
              Trang chủ
            </Link>

            <Link
              to="/tim-cong-viec"
              className={
                isActive("/tim-cong-viec")
                  ? "text-green-600 font-semibold"
                  : "hover:text-green-500"
              }
              onClick={() => setIsMobileNavOpen(false)}
            >
              Tìm công việc
            </Link>
            <Link
              to="/dang-tim-viec"
              className={
                isActive("/dang-tim-viec")
                  ? "text-green-600 font-semibold"
                  : "hover:text-green-500"
              }
              onClick={() => setIsMobileNavOpen(false)}
            >
              Đăng công việc
            </Link>
            <Link
              to="/dich-vu"
              className={
                isActive("/dich-vu")
                  ? "text-green-600 font-semibold"
                  : "hover:text-green-500"
              }
              onClick={() => setIsMobileNavOpen(false)}
            >
              Dịch vụ
            </Link>
            <Link
              to="/ve-chung-toi"
              className={
                isActive("/ve-chung-toi")
                  ? "text-green-600 font-semibold"
                  : "hover:text-green-500"
              }
              onClick={() => setIsMobileNavOpen(false)}
            >
              Về chúng tôi
            </Link>
          </nav>
        </div>
      )}


    </header>
  );
};

export default memo(UserHeader);
