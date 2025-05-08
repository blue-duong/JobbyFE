import { Link, useLocation, useNavigate } from "react-router-dom";
import { memo, useState, useEffect, useRef } from "react";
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

  // useEffect(() => {
  //   const hasReloaded = sessionStorage.getItem("hasReloaded");

  //   if (!hasReloaded) {
  //     sessionStorage.setItem("hasReloaded", "true");
  //     navigate("/login", { replace: true }); // Chuyển hướng về chính nó
  //   }
  // }, [navigate]);
  const handleLogout = () => {
    logout();
    setTimeout(() => {
      window.location.href = "/login";
    }, 100);
 
  };
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    navigate("/tim-cong-viec", { state: { search: "search" } });
    // console.log(e.currentTarget);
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
    <header className="bg-white shadow-lg fixed top-0 left-0 right-0 z-50 w-full">
      <div className="mx-4 lg:mx-12 flex justify-between items-center h-[60px]">
        {/* Logo Section */}
        <div className="flex items-center justify-center pt-2">
          <Link to="/">
            <img src={logo} alt="logo" className="w-20 lg:w-24 h-auto transition-transform duration-300 hover:scale-105" />
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex md:space-x-4 lg:space-x-6 text-black">
          {[
            { path: '/', label: 'Trang chủ' },
            { path: '/tim-cong-viec', label: 'Tìm công việc' },
            { path: '/dang-tim-viec', label: 'Đăng công việc' },
            { path: '/dich-vu', label: 'Dịch vụ' },
            { path: '/blogs', label: 'Blogs' },
            { path: '/ve-chung-toi', label: 'Về chúng tôi' }
          ].map(({ path, label }) => (
            <Link
              key={path}
              to={path}
              className={`transition-colors duration-200 ${isActive(path) ? 'text-darkgreen' : 'hover:text-darkgreen'}`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <form onSubmit={handleSearch} className="relative w-full max-w-xs hidden xl:flex flex-1 justify-center mx-4">
          <input
            type="text"
            placeholder="Tìm kiếm..."
            className="w-full pl-4 pr-8 py-1 border border-gray-300 rounded-full focus:outline-none focus:border-darkgreen transition "
          />

          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-darkgreen transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-4.35-4.35M16.5 10.5a6 6 0 11-12 0 6 6 0 0112 0z"
              />
            </svg>
          </button>
        </form>


        {/* User or Login Button */}
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="focus:outline-none">
                <img
                  src={user.Avt || logo}
                  alt="User Avatar"
                  className="w-10 h-10 rounded-full border border-gray-300 hover:shadow-lg transition-shadow"
                />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-16 top-16 w-48 bg-white rounded-lg shadow-md z-50" ref={dropdownRef}>
                  <div className="flex xs:hidden justify-center">
                    <NotificationBell userId={loggedInUserId} />
                  </div>
                  {[
                    { path: '/profile', label: 'Thông Tin' },
                    { path: '/chat', label: 'Chat' },
                    { path: '/order-history', label: 'Lịch Sử Order' }
                  ].map(({ path, label }) => (
                    <Link
                      key={path}
                      to={path}
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      {label}
                    </Link>
                  ))}
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-red-100"
                  >
                    Đăng xuất
                  </button>
                </div>
              )}

              <div className="flex hidden xs:block">
                <NotificationBell userId={loggedInUserId} />
              </div>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden xs:block px-4 py-2 bg-greenlogo text-bluelogo font-semibold rounded-full hover:scale-105 transition-transform hover:bg-bluelogo hover:text-greenlogo"
              >
                Đăng nhập
              </Link>
            </>
          )}
          <button
            className="lg:hidden p-2 focus:outline-none"
            onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
          >  <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-gray-700"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg> </button>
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
                  ? "text-darkgreen font-semibold"
                  : "hover:text-darkgreen"
              }
              onClick={() => setIsMobileNavOpen(false)}
            >
              Trang chủ
            </Link>

            <Link
              to="/tim-cong-viec"
              className={
                isActive("/tim-cong-viec")
                  ? "text-darkgreen font-semibold"
                  : "hover:text-darkgreen"
              }
              onClick={() => setIsMobileNavOpen(false)}
            >
              Tìm công việc
            </Link>
            <Link
              to="/dang-tim-viec"
              className={
                isActive("/dang-tim-viec")
                  ? "text-darkgreen font-semibold"
                  : "hover:text-darkgreen"
              }
              onClick={() => setIsMobileNavOpen(false)}
            >
              Đăng công việc
            </Link>
            <Link
              to="/dich-vu"
              className={
                isActive("/dich-vu")
                  ? "text-darkgreen font-semibold"
                  : "hover:text-darkgreen"
              }
              onClick={() => setIsMobileNavOpen(false)}
            >
              Dịch vụ
            </Link>
        
            <Link
              to="/blogs"
              className={
                isActive("/blogs")
                  ? "text-darkgreen font-semibold"
                  : "hover:text-darkgreen"
              }
              onClick={() => setIsMobileNavOpen(false)}
            >
              Blogs
            </Link>
            <Link
              to="/ve-chung-toi"
              className={
                isActive("/ve-chung-toi")
                  ? "text-darkgreen font-semibold"
                  : "hover:text-darkgreen"
              }
              onClick={() => setIsMobileNavOpen(false)}
            >
              Về chúng tôi
            </Link>
            { user ? (<></>) : (
              <>
               <Link
                to="/login"
                className={
                  isActive("/login")
                    ? "text-darkgreen font-semibold xs:hidden"
                    : "hover:text-darkgreen xs:hidden"
                }
                onClick={() => setIsMobileNavOpen(false)}           
                   >
                Đăng nhập
              </Link>
              </>
            )

            }
           
          </nav>
        </div>
      )}


    </header>
  );
};

export default memo(UserHeader);
