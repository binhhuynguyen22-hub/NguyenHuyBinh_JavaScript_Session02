let bookName = prompt("Nhập tên sách")
let userName = prompt("Nhập tên người mượn");
let rate = prompt("Nhập mức độ yêu thích (1-5)");

rate = Number(rate);

if(rate ===4 ||rate === 5){
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
    
}else if(rate ===2 || rate ===1){
    console.log("Sách này bạn có thể cân nhắc mượn lại sau");
    
}else{
    console.log("Sách này khá ổn, có thể mượn");
}
