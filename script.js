function Student(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course;
    this.introduce = function() {
        return "Hi, I am " + this.name ;
    };
}
let students = [];

function addStudent(){
    let name = document.getElementById("studentName").value;
    let age = document.getElementById("studentAge").value;
    let course = document.getElementById("studentCourse").value;
    let student = new Student(name, age, course);
    students.push(student);
    displayStudents();
    
}
function displayStudents(){

  let list = document.getElementById("studentList");

  list.innerHTML = "";

  students.forEach(function(student){

    list.innerHTML += `
    
      <div class="student-card">

        <h3>${student.name}</h3>

        <p>Age: ${student.age}</p>

        <p>Course: ${student.course}</p>

        <p>${student.introduce()}</p>

      </div>

    `;

  });

}
function showClock(){

  let now = new Date();

  let time = now.toLocaleTimeString();

  document.getElementById("clock").innerHTML = time;

}

setInterval(showClock, 1000);