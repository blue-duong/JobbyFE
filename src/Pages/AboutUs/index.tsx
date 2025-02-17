import React from "react";
const AboutUs1 = new URL("../../assets/aboutUs/about-us1.JPG", import.meta.url)
  .href;
const AboutUs2 = new URL("../../assets/aboutUs/about-us2.JPG", import.meta.url)
  .href;
const AboutUs3 = new URL("../../assets/aboutUs/about-us3.JPG", import.meta.url)
  .href;
import logo from "../../assets/logo/logo.png";
const AboutUs: React.FC = () => {
  return (
    <div className="bg-gray-100 py-20">
      {/* Title */}
      <div className="text-center py-8 flex flex-col items-center justify-center">
        <img src={logo} alt="logo" className=" max-w-40 mb-[-60px]" />
        <p className="text-lg italic font-semibold ">
          Sự lựa chọn hàng đầu cho giải pháp việc làm tạm thời!
        </p>
      </div>

      {/* Introduction */}
      <div className="px-8 lg:px-32">
        <p className="text-center text-gray-700 leading-relaxed">
          Chúng mình là những sinh viên trẻ đầy nhiệt huyết từ học FPT Quy Nhơn,
          ấp ủ ước mơ mang đến sự tiện lợi cho cuộc sống của mọi người cùng
          phương pháp bạn có thể cân bằng giữa công việc và tận hưởng cuộc sống,
          đồng thời tìm kiếm những cơ hội giúp đỡ các bạn sinh viên nói riêng và
          tất cả mọi người nói chung kiếm thêm thu nhập trong thời gian rảnh
          rỗi.
        </p>

        {/* Image */}
        <div className="flex justify-center my-8 ">
          <img
            src={AboutUs1}
            alt="Calendar"
            className="rounded-md shadow-md max-h-[400px] hover:scale-105 transition-transform duration-500"
          />
        </div>

        <p className="text-center text-gray-700 leading-relaxed">
          Từ đó, chúng mình quyết tâm tạo ra <b>Jobby</b>, một nền tảng kết nối
          nhanh chóng và tiện lợi, nơi người cần làm và người cần việc dễ dàng
          tìm thấy nhau.
        </p>
      </div>

      {/* Features Section */}
      <div className="flex justify-center my-8">
        <img
          src={AboutUs2}
          alt="Calendar"
          className="rounded-md shadow-md max-h-[400px] hover:scale-105 transition-transform duration-500"
        />
      </div>
      {/* <div className="py-8 px-8 lg:px-32 grid lg:grid-cols-4 gap-2">
        <div className="flex justify-center">
          <img
            src={AboutUs2}
            alt="Feature 1"
            className="rounded-md shadow-md"
          />
        </div>
      </div> */}

      <div className="px-8 lg:px-32">
        <p className="text-center text-gray-700 leading-relaxed">
          Trong bối cảnh thị trường lao động ngày càng linh hoạt ngày nay, Jobby
          mang đến một giải pháp hiện đại, giúp người lao động dễ dàng tiếp cận
          các cơ hội việc làm phù hợp với năng lực và thời gian của mình, đồng
          thời hỗ trợ các doanh nghiệp nhanh chóng tìm kiếm nhân sự chất lượng
          để đáp ứng nhu cầu công việc.
        </p>
      </div>

      {/* Final Message */}
      <div className="my-8 px-8 lg:px-32">
        <p className="text-center text-gray-700 leading-relaxed">
          Với Jobby, người lao động có thể tạo hồ sơ trực tuyến trong vài phút
          và nhận thông báo ngay khi có công việc phù hợp. Đối với nhà tuyển
          dụng, Jobby mang lại sự thuận tiện trong việc quản lý quy trình tuyển
          dụng với hệ thống tìm kiếm và gợi ý việc làm hiệu quả cao.
        </p>
      </div>

      {/* Footer Image */}
      <div className="flex justify-center my-8">
        <img
          src={AboutUs3}
          alt="Calendar Footer"
          className="w-[650px] h-auto rounded-md shadow-md hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Conclusion */}
      <div className="px-8 lg:px-32">
        <p className="text-center text-gray-700 leading-relaxed">
          Chúng mình cam kết xây dựng một hệ sinh thái lao động minh bạch và
          đáng tin cậy, nơi mọi người có thể tìm thấy cơ hội phát triển. Không
          chỉ dừng lại ở việc là một nền tảng kết nối, Jobby còn hướng đến việc
          tạo ra giá trị bền vững cho cộng đồng lao động và doanh nghiệp, góp
          phần thúc đẩy sự phát triển thịnh vượng của nền kinh tế.
        </p>
      </div>

      <div className="text-center text-xl text-gray-800 font-bold mt-8">
        Jobby - Sự lựa chọn hàng đầu cho giải pháp việc làm tạm thời!
      </div>
    </div>
  );
};

export default AboutUs;
