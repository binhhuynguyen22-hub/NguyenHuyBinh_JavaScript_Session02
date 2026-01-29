let bookNumber = +prompt("Nhập số lượng sách");

if(bookNumber >30 ){
    console.log("Thư viện có nhiều sách");
}else if((bookNumber<=20) && (bookNumber>=10)){
    console.log( "Thư viện có số lượng sách vừa đủ");
    
}else{
    console.log("Thư viện có ít sách");
    
}