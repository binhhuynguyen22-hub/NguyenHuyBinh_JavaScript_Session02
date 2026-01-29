let bookName = prompt("Nhập tên sách");
let authorName = prompt("Tên tác giả");
let publish = prompt("Năm xuất bản");

publish = Number(publish);

let year = new Date().getFullYear();
console.log(`
    Tên sách: ${bookName}
    Tên tác giả: ${authorName}
    Năm xuất bản: ${publish}
`);

if(publish === year){
    console.log("Đây là sách mới");
    
}else if(publish >= (year - 5)){
    console.log("Sách khá mới");
    
}else{
    console.log("Sách đã cũ");
    
}