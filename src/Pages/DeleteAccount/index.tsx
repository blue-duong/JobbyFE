import React from "react";

const DeleteAccountPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="ax-w-6xl mx-auto bg-white p-6 mt-10 shadow-md rounded-lg">
        <h1 className="text-2xl font-semibold text-darkgreen mt-6 flex justify-center uppercase">Hướng Dẫn Xóa Tài Khoản</h1>
        <p className="text-gray-600 mb-4">
          Nếu bạn muốn xóa tài khoản của mình trên Jobby, vui lòng gửi email yêu cầu đến địa chỉ:
        </p>
        <div className="bg-gray-200 p-3 rounded-md text-gray-800 font-medium">
          <a href="mailto:jobby.vieclammely@gmail.com" className="text-blue-600 hover:underline">
            jobby.vieclammely@gmail.com
          </a>
        </div>
        <p className="text-gray-600 mt-4">
          Trong email, vui lòng cung cấp thông tin tài khoản của bạn bao gồm:
        </p>
        <ul className="list-disc list-inside text-gray-600 mb-4">
          <li>Họ và tên</li>
          <li>Địa chỉ email đăng ký</li>
          <li>Số điện thoại</li>
          <li>Lý do bạn muốn xóa tài khoản</li>
        </ul>
        <p className="text-gray-600 mb-4">
          Sau khi nhận được yêu cầu, chúng tôi sẽ xử lý và phản hồi trong vòng 3-5 ngày làm việc.
          Nếu bạn có bất kỳ thắc mắc nào, vui lòng liên hệ qua email trên.
        </p>
        <p className="text-gray-600 font-semibold">
          Lưu ý: Việc xóa tài khoản là không thể khôi phục. Hãy chắc chắn rằng bạn đã sao lưu mọi thông tin quan trọng trước khi gửi yêu cầu.
        </p>
        <p className="text-red-600 font-bold mt-4">
          Khi xóa tài khoản, bạn sẽ mất vĩnh viễn tất cả dữ liệu liên quan, bao gồm:
        </p>
        <ul className="list-disc list-inside text-red-600 mb-4">
          <li>Tất cả thông tin cá nhân và hồ sơ của bạn</li>
          <li>Lịch sử ứng tuyển và tin tuyển dụng đã lưu</li>
          <li>Mọi tin nhắn và thông tin trao đổi với nhà tuyển dụng</li>
          <li>Không thể khôi phục lại tài khoản hoặc dữ liệu đã xóa</li>
        </ul>
        <p className="text-gray-600 font-semibold mt-4">
          Các vấn đề thường gặp khi xóa tài khoản:
        </p>
        <ul className="list-disc list-inside text-gray-600 mb-4">
          <li>Nếu bạn không nhận được phản hồi sau 5 ngày làm việc, hãy kiểm tra hộp thư spam hoặc gửi lại yêu cầu.</li>
          <li>Nếu bạn muốn tạm khóa tài khoản thay vì xóa vĩnh viễn, hãy liên hệ với chúng tôi để biết thêm chi tiết.</li>
          <li>Một số dữ liệu có thể vẫn được lưu trữ trong hệ thống trong một thời gian theo quy định pháp luật.</li>
          <li>Việc xóa tài khoản không ảnh hưởng đến bất kỳ hợp đồng hoặc giao dịch đang thực hiện.</li>
        </ul>
        <p className="text-gray-600">
          Hãy cân nhắc kỹ trước khi đưa ra quyết định xóa tài khoản.
        </p>
      </div>
    </div>
  );
};

export default DeleteAccountPage;
