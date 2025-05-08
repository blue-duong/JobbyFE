import React from "react";
// const AboutUs1 = new URL("../../assets/aboutUs/about-us1.JPG", import.meta.url)
//   .href;
const AboutUs2 = new URL("../../assets/aboutUs/about-us2.JPG", import.meta.url)
  .href;
const AboutUs3 = new URL("../../assets/aboutUs/about-us3.JPG", import.meta.url)
  .href;
import logo from "../../assets/logo/logo.png";
const AboutUs: React.FC = () => {
  return (
    <div className="bg-white py-10 px-2">
      {/* Title */}
      <div className="text-center py-8 flex flex-col items-center justify-center">
        <img src={logo} alt="logo" className=" max-w-40 mb-[-60px]" />
        <p className="text-lg italic font-semibold text-black">
          Jobby - Nền tảng kết nối việc làm linh hoạt
        </p>
      </div>

      {/* Introduction */}
      <div className="px-2 sm:px-4 md:px-16 lg:px-48">
        <p className="">
          Jobby là một nền tảng khởi nghiệp đầy tiềm năng, nhằm tạo ra một môi trường kết nối nhanh chóng và tiện lợi giữa người tìm việc và các nhà tuyển dụng. Với xu hướng lao động linh hoạt ngày càng gia tăng, Jobby ra đời để giải quyết bài toán tìm kiếm việc làm cho những người có nhu cầu kiếm thêm thu nhập trong thời gian rảnh rỗi, đặc biệt là cho sinh viên và người lao động tự do.
        </p>

        {/* Image */}
        <div className="flex justify-center my-8">
          <img
            src="https://res.cloudinary.com/dyilvah0c/image/upload/v1745356909/Jobby/qj0zagkbzdw1kadqb6fj.png"
            alt="About-Us-1"
            className="rounded-md w-[1000px] h-auto shadow-md mx-64 hover:scale-105 transition-transform duration-500"
          />
        </div>

        <h2 className="text-2xl font-bold mb-4">
          Sứ mệnh và Tầm nhìn
        </h2>

        <p className=" leading-relaxed">
          Jobby ra đời với sứ mệnh giúp người lao động dễ dàng tiếp cận các cơ hội việc làm phù hợp với năng lực và thời gian của mình. Nền tảng này cung cấp một giải pháp linh hoạt cho cả người lao động và các nhà tuyển dụng, giúp họ tìm kiếm đối tác nhanh chóng và thuận tiện, giảm thiểu chi phí và thời gian. Jobby sẽ giúp người tìm việc tạo hồ sơ trực tuyến chỉ trong vài phút và nhận thông báo việc làm khi có cơ hội phù hợp, đồng thời hỗ trợ nhà tuyển dụng tìm kiếm nhân sự chất lượng qua một quy trình đơn giản và hiệu quả.
        </p>
        <p className=" leading-relaxed" >
        Với tầm nhìn trở thành nền tảng việc làm tạm thời hàng đầu tại Việt Nam, Jobby đặt ra mục tiêu trong ngắn hạn là tăng số lượng người dùng, mở rộng đối tượng khách hàng và phát triển trên nhiều nền tảng khác nhau. Trong dài hạn, Jobby mong muốn xây dựng các lộ trình học tập cho nhiều ngành nghề khác nhau, mở rộng hệ thống sang các trường đại học trên toàn quốc, và tiến tới xây dựng các văn phòng đại diện ở nhiều thành phố lớn.
        </p>


        {/* Features Section */}
        <div className="flex justify-center my-8">
          <img
            src={AboutUs2}
            alt="About-us2"
            className="rounded-md w-[1000px] h-auto shadow-md mx-64 hover:scale-105 transition-transform duration-500"
          />
        </div>
        <h2 className="text-2xl font-bold mb-4">
        Cơ hội và Thách thức        </h2>
        <p className=" leading-relaxed" >
        Jobby đã đạt được nhiều thành công ban đầu khi giành khoản hỗ trợ khởi nghiệp từ Trường Đại học FPT, trị giá hơn 30 triệu đồng, tạo động lực lớn cho nhóm sáng lập tiếp tục phát triển nền tảng này. Dự án mang lại giải pháp giúp người lao động tiếp cận dễ dàng với cơ hội việc làm, trong khi các nhà tuyển dụng có thể dễ dàng tìm kiếm ứng viên phù hợp.        
        </p>
  
        <p className=" leading-relaxed" >
        Tuy nhiên, Jobby cũng phải đối mặt với nhiều thách thức trong việc xây dựng cơ sở hạ tầng công nghệ ổn định, bảo mật thông tin người dùng và tìm ra mô hình kinh doanh bền vững. Nhờ vào sự hỗ trợ từ giảng viên và cố vấn, cùng với tinh thần không ngại khó, đội ngũ sáng lập Jobby đã bước đầu vượt qua các thử thách này.        </p>

        <h2 className="text-2xl font-bold mb-4 mt-6">
        Phương pháp tiếp cận        </h2>
        <p className=" leading-relaxed" >
        Jobby áp dụng mô hình Lean Startup, tập trung vào việc nhanh chóng phát hành một sản phẩm tối giản, sau đó cải tiến liên tục dựa trên phản hồi của người dùng. Nền tảng này đặc biệt chú trọng vào việc tạo ra một cộng đồng lao động minh bạch và đáng tin cậy. Mô hình kinh doanh của Jobby chủ yếu dựa vào việc bán dịch vụ tuyển dụng và chia sẻ hoa hồng với các giảng viên, đối tác và nhà tuyển dụng.
        Đối tượng khách hàng chính của Jobby là sinh viên và các lao động tự do, những người tìm kiếm các cơ hội việc làm bán thời gian, linh hoạt. Bên cạnh đó, Jobby cũng phục vụ các doanh nghiệp vừa và nhỏ có nhu cầu tuyển dụng nhanh chóng và hiệu quả.        </p>
        
        <h2 className="text-2xl font-bold mb-4 mt-6">
        Kế hoạch phát triển
        </h2>
        <p className=" leading-relaxed" >
        Trong ngắn hạn, Jobby sẽ tập trung vào việc mở rộng thị trường, tăng cường số lượng người dùng và phát triển các tính năng mới như hệ thống tìm kiếm việc làm thông minh, tạo hồ sơ trực tuyến nhanh chóng và nhận thông báo công việc phù hợp. Nền tảng cũng sẽ tiếp tục mở rộng đối tượng khách hàng, bao gồm sinh viên, lao động tự do và các doanh nghiệp nhỏ.
        Về dài hạn, Jobby mong muốn mở rộng mạng lưới tuyển dụng ra toàn quốc, đồng thời xây dựng các lộ trình học tập cho nhiều ngành nghề khác nhau, từ đó kết nối được nhiều đối tượng lao động hơn. Jobby cũng đặt mục tiêu phát triển hệ sinh thái của mình với các văn phòng đại diện tại các thành phố lớn trong tương lai.
        </p>

        {/* Footer Image */}
        <div className="flex justify-center my-8">
          <img
            src={AboutUs3}
            alt="Calendar Footer"
            className="rounded-md w-[1000px] h-auto shadow-md mx-64 hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Conclusion */}
        <div className="">
          <p className="leading-relaxed">
            Jobby không chỉ là một nền tảng kết nối việc làm mà còn hướng đến việc xây dựng một hệ sinh thái lao động minh bạch, mang lại giá trị lâu dài cho người lao động và các nhà tuyển dụng, từ đó góp phần thúc đẩy sự phát triển thịnh vượng của nền kinh tế.
          </p>
        </div>

        <div className="text-center text-xl text-gray-800 font-bold mt-8">
          Jobby - Sự lựa chọn hàng đầu cho giải pháp việc làm tạm thời!
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
