let students = [
  { id: 1734567890, name: "Nguyễn Văn A", age: 20, class: "CNTT-12" },
  { id: 1734567891, name: "Trần Thị B", age: 21, class: "KTPM-11" },
  { id: 1734567892, name: "Lê Văn C", age: 19, class: "CNTT-12" },
  { id: 1734567893, name: "Phạm Thị D", age: 22, class: "MKT-10" },
  { id: 1734567894, name: "Hoàng Văn E", age: 20, class: "CNTT-11" }
];

let tbodyElement = document.getElementById("tbody");
let nameElement = document.getElementById("name");
let ageElement = document.getElementById("age");
let classElement = document.getElementById("class");
let formElement = document.getElementById("form");

let btnSubmit = document.getElementById("btn-submit");
let btnCancel = document.getElementById("btn-cancel");

let editId = null;

let dataLocal = JSON.parse(localStorage.getItem("studentList"));

if (dataLocal) {
    students = dataLocal;
} else {
    localStorage.setItem("studentList", JSON.stringify(students));
}

let renderData = () => {

    tbodyElement.innerHTML = "";

    students.forEach((student,index) => {

        let tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${index+1}</td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.class}</td>
            <td>
                <button onclick="editStudent(${student.id})">
                    Sửa
                </button>
            </td>
        `;

        tbodyElement.appendChild(tr);
    });

    localStorage.setItem("studentList", JSON.stringify(students));
};

renderData();

let addStudent = () => {

    let newStudent = {
        id: Date.now(),
        name: nameElement.value,
        age: ageElement.value,
        class: classElement.value,
    };

    students.push(newStudent);

};

let updateStudent = () => {

    students = students.map((st) => {

        if (st.id === editId) {
            return {
                id: editId,
                name: nameElement.value,
                age: ageElement.value,
                class: classElement.value,
            };
        }

        return st;
    });

    editId = null;

    btnSubmit.innerText = "Thêm sinh viên";
    btnCancel.style.display = "none";

};

formElement.addEventListener("submit", (e) => {

    e.preventDefault();

    if (editId) {
        updateStudent();
    } else {
        addStudent();
    }

    renderData();
    formElement.reset();

});

let editStudent = (id) => {

    let student = students.find((st) => st.id === id);

    nameElement.value = student.name;
    ageElement.value = student.age;
    classElement.value = student.class;

    editId = id;

    btnSubmit.innerText = "Cập nhật";
    btnCancel.style.display = "inline-block";

};

btnCancel.addEventListener("click", () => {

    editId = null;

    formElement.reset();

    btnSubmit.innerText = "Thêm sinh viên";

    btnCancel.style.display = "none";

});