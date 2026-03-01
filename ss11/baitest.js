
let products = [
    {id: "P01", name: "laptop macBOOk Pro m3", price: 2000, category: "Laptop ", instock: true },
    {id: "P02", name: "chuột ko dây logitech ", price: 45, category: "phụ kiện ", instock: true },
    {id: "P03", name: "bàn phím cơ ", price: 95, category: "phụ kiện  ", instock: false },
    {id: "P04", name: "Màn hình dell ", price: 450, category: "Màn hình  ", instock: true },
    {id: "P05", name: "tai nghe sony ", price: 350, category: "phụ kiện ", instock: true },
];
// các chức năng bắt tìm kiếm, lọc thì dùng filter hoặc find
// filter trả về 1 mảng mới 
// find giá trị trả về 1 kết quả đầu tiên tìm thấy  và là methor và phải dùng thêm 1 call back 
// yêu cầu 1 
const filterProducById = (idProduct,products) =>{
    let productsFindById = products.find((element) =>{
        return element.id == idProduct;
    });
    if (productsFindById == undefined){
        console.log("không tìm thấy sản phẩm nào!");
        
    } else{
    console.log(productsFindById);
    }
    productsFindById == undefined ? console.log("không tìm thấy sản phẩm nào!") : console.log(productsFindById);
};

filterProducById("P01",products)

// chức năng 2 kiểm tra xem hiện tại xem có mặt hàng nào price == 0 khoong 
// some chỉ cần 1 cái đúng là đúng hết 
// every tất cả phải đúng hết thì mới đúng 

const CheckProduct =(products) =>{
    let IsTrue = products.some((element) => {
        return element.price === 0;
    })
    console.log(IsTrue);

    IsTrue == true ? console.log("có hàng chưa cập nhật bảng giá ") : console.log(" đã đúng rồi !");
    
    
    
}

CheckProduct(products)

let findProduct = products.find(item => item.id = "P03");
if (!findProduct) {
    console.log("Khong tim thay san pham");
} else {
    console.log(findProduct);
};

let checkPrice = products.find(item => item.price <= 0);
if (!checkPrice) {
    console.log("Du lieu bang gia hop le");
} else {
    console.log("Phat hien san pham chua cap nhat gia");
}


 console.log("Chuẩn hóa dữ liệu hiển thị (Format Display) !");

 // chức năng 3: 

 const displayProducs =(products)=>{
    let catalogDisplay = products.forEach((products) => {
  
        console.log(`${products.name} - giá: $ ${products.price} | Trạng thái: ${stringInStock= products.instock == true ? "còn hàng" : "hết hàng "} .`);
        
    })
 }

 displayProducs(products);