let students = [  
{ id: 1734567890, name: "Nguyễn Văn A",   age: 20, class: "CNTT-12" },  
{ id: 1734567891, name: "Trần Thị B",     age: 21, class: "KTPM-11" },  
{ id: 1734567892, name: "Lê Văn C",       age: 19, class: "CNTT-12" },  
{ id: 1734567893, name: "Phạm Thị D",     age: 22, class: "MKT-10"  },  
{ id: 1734567894, name: "Hoàng Văn E",    age: 20, class: "CNTT-11" },
];

let studentList = document.getElementById("studentList");

let renderData = () => {
    studentList.innerHTML = "";
    students.forEach((student,index) => {
        li = document.createElement("li");
        li.innerHTML = `
            ${index+1}. ${student.name} (${student.age} - ${student.class})
        `;
        studentList.appendChild(li);
    });
    localStorage.setItem('studentList',JSON.stringify(students));
}
renderData();