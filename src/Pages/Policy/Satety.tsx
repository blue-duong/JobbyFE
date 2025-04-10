import React from "react";

const SafetyStandardsPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-lg p-6 max-w-3xl w-full mt-20">
        <h1 className="text-2xl font-bold text-darkgreen mb-4 text-center">Tiêu Chuẩn An Toàn & Chính Sách Bảo Vệ Trẻ Em</h1>

        <p className="text-gray-600 mb-4">
          Jobby cam kết cung cấp một môi trường trực tuyến an toàn và lành mạnh cho tất cả người dùng, đặc biệt là trẻ em và thanh thiếu niên. Chúng tôi thực hiện các tiêu chuẩn an toàn nghiêm ngặt để bảo vệ dữ liệu cá nhân, ngăn chặn nội dung không phù hợp, đồng thời tuân thủ các quy định và chính sách pháp luật liên quan đến bảo vệ trẻ em trên môi trường mạng.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mb-2">Các Tiêu Chuẩn An Toàn Đã Công Bố</h2>
        <ul className="list-disc list-inside text-gray-600 mb-4">
          <li>Không cho phép đăng tải nội dung có hại, bạo lực, gợi dục hoặc không phù hợp với trẻ em.</li>
          <li>Áp dụng kiểm duyệt nội dung tự động và thủ công để phát hiện và xử lý vi phạm kịp thời.</li>
          <li>Không thu thập dữ liệu cá nhân từ người dùng dưới 13 tuổi mà không có sự đồng ý từ phụ huynh hoặc người giám hộ.</li>
          <li>Thiết lập các lớp bảo mật để bảo vệ thông tin tài khoản và dữ liệu cá nhân người dùng.</li>
          <li>Đảm bảo minh bạch trong việc sử dụng và xử lý thông tin cá nhân theo đúng quy định của pháp luật.</li>
        </ul>

        <h2 className="text-xl font-semibold text-gray-800 mb-2">Chống Hành Vi Bóc Lột và Xâm Hại Tình Dục Trẻ Em (CSAE)</h2>
        <p className="text-gray-600 mb-4">
          Jobby áp dụng các biện pháp nghiêm ngặt nhằm ngăn chặn và xử lý các hành vi liên quan đến bóc lột và xâm hại tình dục trẻ em trên nền tảng. Các tiêu chuẩn công khai của chúng tôi bao gồm:
        </p>
        <ul className="list-disc list-inside text-gray-600 mb-4">
          <li>Chặn và báo cáo ngay lập tức tất cả nội dung có dấu hiệu CSAE thông qua hệ thống kiểm duyệt nội dung.</li>
          <li>Hợp tác chặt chẽ với cơ quan thực thi pháp luật và các tổ chức bảo vệ trẻ em trong việc điều tra và xử lý các trường hợp nghi ngờ.</li>
          <li>Xây dựng cơ chế báo cáo dễ tiếp cận, cho phép người dùng báo cáo nội dung hoặc hành vi đáng ngờ chỉ với một vài thao tác.</li>
          <li>Tập huấn cho đội ngũ kiểm duyệt về nhận diện và xử lý nội dung CSAE một cách hiệu quả và nhạy cảm.</li>
          <li>Cam kết không lưu trữ, chia sẻ hay cho phép lan truyền bất kỳ hình ảnh hoặc nội dung nào liên quan đến CSAE dưới mọi hình thức.</li>
        </ul>

        <h2 className="text-xl font-semibold text-gray-800 mb-2">Chính Sách Bảo Vệ Trẻ Em</h2>
        <p className="text-gray-600 mb-4">
          Jobby thực hiện chính sách bảo vệ trẻ em thông qua việc xác minh độ tuổi, kiểm soát quyền truy cập và gỡ bỏ nội dung có dấu hiệu không phù hợp. Chúng tôi cũng tích cực hợp tác với các cơ quan chức năng và tổ chức xã hội nhằm xử lý nghiêm các hành vi gây hại đến trẻ em trên nền tảng.
        </p>

        <p className="text-gray-600 mb-4">
          Đội ngũ hỗ trợ của Jobby luôn sẵn sàng tiếp nhận và xử lý các báo cáo về nội dung không phù hợp hoặc hành vi vi phạm liên quan đến trẻ em. Chúng tôi cam kết phản hồi nhanh chóng và thực hiện các biện pháp cần thiết để duy trì môi trường mạng an toàn.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mb-2">Thông Tin Liên Hệ</h2>
        <p className="text-gray-600 mb-4">
          Nếu bạn có bất kỳ thắc mắc, phản ánh hay yêu cầu liên quan đến tiêu chuẩn an toàn hoặc chính sách bảo vệ trẻ em, vui lòng liên hệ với chúng tôi qua địa chỉ email:
        </p>
        <div className="bg-gray-200 p-3 rounded-md text-gray-800 font-medium mb-4">
          <a href="mailto:jobby.vieclammely@gmail.com" className="text-blue-600 hover:underline">
            jobby.vieclammely@gmail.com
          </a>
        </div>

        <p className="text-gray-600">
          Jobby luôn đặt quyền lợi và sự an toàn của trẻ em lên hàng đầu trong quá trình vận hành và phát triển nền tảng. Chúng tôi mong nhận được sự hợp tác từ cộng đồng để xây dựng một môi trường mạng an toàn, tích cực và lành mạnh cho tất cả mọi người.
        </p>
      </div>
    </div>
  );
};

export default SafetyStandardsPage;
