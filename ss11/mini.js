
let students = [];


const createStudent = () => {
    const name = prompt("Nhập họ tên:");
    const age = +prompt("Nhập tuổi:");
    const gpa = +prompt("Nhập GPA:");
    const status = prompt("Trạng thái (active/inactive):").toLowerCase() || "active";

    if (!name || isNaN(age) || isNaN(gpa)) {
        alert("Dữ liệu không hợp lệ!");
        return;
    }

    const newStudent = {
        id: students.length === + 1,
        name,
        age,
        gpa,
        status
    };

    students.push(newStudent);
    alert(`Đã thêm: ${name} (ID: ${newStudent.id})`);
};

const readAllStudents = () => {
    if (students.length === 0) {
        alert("Danh sách trống!");
        return;
    }

    students.forEach(s => {
        alert(
            `ID:${s.id}  Name:${s.name}  Age:${s.age}  GPA:${s.gpa}  Status:${s.status}`
        );
    });

    console.log(`Total ${students.length} student(s)`);
};

const filterScholarship = () => {
    const candidates = students.filter(s => s.gpa > 8.0);
    
    if (candidates.length === 0) {
        alert("Không có sinh viên nào đạt học bổng (GPA > 8.0)");
        return;
    }

};

const updateStudent = () => {
    const id = +prompt("Nhập ID sinh viên cần sửa:");
    const student = students.find(s => s.id === id);

    if (!student) {
        alert("Không tìm thấy sinh viên!");
        return;
    }

    const newName = prompt(`tên mới (${student.name}):`) || student.name;
    const newGpa = prompt(`GPA mới ( ${student.gpa}):`);
    
    student.name = newName;
    
    alert(`Đã cập nhật sinh viên ID ${id}`);
};

const deleteStudent = () => {
    const id = +prompt("Nhập ID sinh viên cần xóa:");
    
    let index = -1;
    
    for (let i = 0; i < students.length; i++) {
        if (students[i].id === id) {
            index = i;
            break;        
        }
    }

    if (index === -1) {
        alert("không tìm thấy sinh viên!");
        return;
    }

    if (confirm(`xóa ${students[index].name} (ID: ${id})`)) {
        students.splice(index, 1);
        alert("Đã xóa thành công!");
    }
};
const checkCompliance = () => {
    const hasUnder18 = students.some(s => s.age < 18);
    const allActive = students.length > 0 && students.every(s => s.status === "active");

    alert(
        ` có SV dưới 18 tuổi: ${hasUnder18 ? "CÓ" : "KHÔNG"}\n` 
        ` tất cả đều ACTIVE: ${allActive ? "CÓ" : "KHÔNG"}`
    );
};

const showAverageGpa = () => {

    const avg = students.reduce((sum, s) => sum + s.gpa, 0) / students.length;
    
    alert(`Trung bình GPA: ${avg} (tổng ${students.length} SV)`);
};

const normalizeNames = () => {
    const normalized = students.map(s => ({
        ...s,
        name: s.name.toUpperCase()
    }));

    console.log(normalized);
};




let choice; 

do{
  choice = +prompt(
    
    "Chọn chức năng:\n" +
    "1. Create Student\n" +
    "2. Read All Students\n" +
    "3. Filter Scholarship Candidates\n" +
    "4. Update Student Profile\n" +
    "5. Delete Record\n" +
    "6. Compliance Verification\n" +
    "7. Academic Statistics\n" +
    "8. Data Normalization\n" +
    "9. Exit\n" +
    "Nhập số lựa chọn:");

    switch (choice) {
       case 1:
            createStudent();
            break;
        case 2:
            readAllStudents();       
            break;
        case 3:
            filterScholarship();
            break;
        case 4:
            updateStudent();
            break;
        case 5:
            deleteStudent();
            break;
        case 6:
            checkCompliance();
            break;
        case 7:
            showAverageGpa();
            break;
        case 8:
            normalizeNames();
            break;
        case 9:
            alert("thoát chương trình ! ")
            break;
    
        default:
            alert("ko có chức năng ! ")
            break;
    }


} while ( choice !== 9);