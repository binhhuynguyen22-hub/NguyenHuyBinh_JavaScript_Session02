let bookName = prompt("Nhập tên sách");
let bookType = prompt("Nhập thể loại");
let bookStatus = prompt("Trạng thái (có sẵn / đã mượn)");

bookType = bookType.toLowerCase();
bookStatus = bookStatus.toLowerCase();

console.log(`
Tên sách: ${bookName}
Thể loại: ${bookType}
Trạng thái: ${bookStatus}
`);

if (bookType === "khoa học" || bookType === "lịch sử") {
    if (bookStatus === "có sẵn") {
        console.log("Sách này có sẵn trong thư viện");
    } else {
        console.log("Sách đã được mượn");
    }
} else if (bookType === "văn học" || bookType === "truyện") {
    console.log("Sách này có thể đọc giải trí");
} else {
    console.log("Thể loại sách không hợp lệ");
}
