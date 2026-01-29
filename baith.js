let userName = prompt("Nhập tên người dùng:");
let role = prompt("Nhập vai trò (admin | student | guest):");
let balance = prompt("Nhập số dư tài khoản:");
let cardStatus = prompt("Trạng thái thẻ thư viện (true / false):");
let lateDays = prompt("Nhập số ngày quá hạn:");

userName = userName ? userName.trim() : "";
role = role ? role.toLowerCase().trim() : "";
balance = Number(balance);
cardStatus = cardStatus === "true";
lateDays = Number(lateDays);

let roleMessage = "";

if (role === "admin") {
  roleMessage = "Chào Admin, bạn có toàn quyền hệ thống";
} else if (role === "student") {
  roleMessage = "Chào sinh viên, bạn có thể mượn sách";
} else if (role === "guest") {
  roleMessage = "Chào khách, bạn chỉ có thể đọc tại chỗ";
} else {
  roleMessage = "Vai trò không hợp lệ";
}

let canBorrow = true;
let borrowResult = "ĐƯỢC PHÉP MƯỢN SÁCH";
let denyReason = "";

if (userName === "") {
  canBorrow = false;
  denyReason += "Tên người dùng trống. ";
}

if (role !== "admin" && role !== "student") {
  canBorrow = false;
  denyReason += "Vai trò không được phép mượn sách. ";
}

if (balance <= 0) {
  canBorrow = false;
  denyReason += "Số dư không đủ. ";
}

if (cardStatus === false) {
  canBorrow = false;
  denyReason += "Thẻ thư viện bị khóa. ";
}

if (!canBorrow) {
  borrowResult = "YÊU CẦU BỊ TỪ CHỐI: " + denyReason;
}

let fine = 0;
let returnStatus = "";
let warning = "";

if (lateDays <= 0) {
  returnStatus = "Trả đúng hạn";
} else if (lateDays <= 5) {
  fine = lateDays * 5000;
  returnStatus = "Quá hạn " + lateDays + " ngày";
} else if (lateDays <= 10) {
  fine = lateDays * 10000;
  returnStatus = "Quá hạn " + lateDays + " ngày";
} else {
  fine = 200000;
  returnStatus = "Quá hạn " + lateDays + " ngày";
  warning = "TÀI KHOẢN BỊ KHÓA";
}

console.log(`
--- HỆ THỐNG MƯỢN TRẢ ---
Người dùng: ${userName.toUpperCase()}
Quyền hạn: ${roleMessage}
Kết quả mượn: ${borrowResult}
Tình trạng trả sách: ${returnStatus}
Tiền phạt: ${fine.toLocaleString("vi-VN")} VNĐ
${warning}
`);
