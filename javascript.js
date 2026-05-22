


// ARRAY TO STORE STUDENTS
let students = [];


// ===========================
// CONSTRUCTOR FUNCTION
// ===========================

function Student(name, age, course){

    this.name = name;
    this.age = age;
    this.course = course;

}


// ===========================
// OBJECT METHOD
// ===========================

Student.prototype.introduce = function(){

    return `Hi! My name is ${this.name} and I study ${this.course}.`;

};


// ===========================
// HTML ELEMENTS
// ===========================

const studentForm = document.getElementById('studentForm');

const studentList = document.getElementById('studentList');

const totalStudents = document.getElementById('totalStudents');

const totalCourses = document.getElementById('totalCourses');

const averageAge = document.getElementById('averageAge');

const searchInput = document.getElementById('searchInput');


// ===========================
// ADD STUDENT
// ===========================

studentForm.addEventListener('submit', function(e){

    e.preventDefault();

    // GET INPUT VALUES
    const name = document.getElementById('name').value.trim();

    const age = document.getElementById('age').value.trim();

    const course = document.getElementById('course').value.trim();

    // VALIDATION
    if(name === '' || age === '' || course === ''){

        alert('Please fill all fields');

        return;

    }

    // CREATE OBJECT
    const student = new Student(name, age, course);

    // STORE IN ARRAY
    students.push(student);

    // DISPLAY STUDENTS
    displayStudents(students);

    // RESET FORM
    studentForm.reset();

});


// ===========================
// DISPLAY STUDENTS
// ===========================

function displayStudents(studentArray){

    // CLEAR OLD DATA
    studentList.innerHTML = '';

    // IF NO STUDENTS
    if(studentArray.length === 0){

        studentList.innerHTML = `

            <div class="empty-message">

                <h3>No Students Found</h3>

            </div>

        `;

    }

    // LOOP THROUGH ARRAY
    studentArray.forEach((student, index) => {

        studentList.innerHTML += `

        <div class="student-card">

            <div class="student-avatar">

                ${student.name.charAt(0).toUpperCase()}

            </div>

            <h3>${student.name}</h3>

            <p><strong>Age:</strong> ${student.age}</p>

            <p><strong>Course:</strong> ${student.course}</p>

            <p class="intro-text">

                ${student.introduce()}

            </p>

            <div class="action-buttons">

                <button
                    class="intro-btn"
                    onclick="showIntro('${student.introduce()}')"
                >
                    Intro
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteStudent(${index})"
                >
                    Delete
                </button>

            </div>

        </div>

        `;

    });

    // UPDATE DASHBOARD
    updateStats();

}


// ===========================
// DELETE STUDENT
// ===========================

function deleteStudent(index){

    students.splice(index, 1);

    displayStudents(students);

}


// ===========================
// SHOW INTRO
// ===========================

function showIntro(message){

    alert(message);

}


// ===========================
// UPDATE DASHBOARD STATS
// ===========================

function updateStats(){

    // ===================
    // TOTAL STUDENTS
    // ===================

    totalStudents.textContent = students.length;


    // ===================
    // TOTAL COURSES
    // ===================

    const uniqueCourses = [];

    students.forEach(student => {

        const courseName =
            student.course.toLowerCase();

        if(!uniqueCourses.includes(courseName)){

            uniqueCourses.push(courseName);

        }

    });

    totalCourses.textContent =
        uniqueCourses.length;


    // ===================
    // AVERAGE AGE
    // ===================

    if(students.length > 0){

        let totalAgeValue = 0;

        students.forEach(student => {

            totalAgeValue += Number(student.age);

        });

        const average =
            totalAgeValue / students.length;

        averageAge.textContent =
            Math.floor(average);

    }
    else{

        averageAge.textContent = 0;

    }

}


// ===========================
// SEARCH FUNCTION
// ===========================

searchInput.addEventListener('keyup', function(){

    const searchValue =
        searchInput.value.toLowerCase();

    const filteredStudents =
        students.filter(student =>

            student.name
                .toLowerCase()
                .includes(searchValue)

        );

    displayStudents(filteredStudents);

});


// ===========================
// DIGITAL CLOCK
// ===========================

function updateClock(){

    const now = new Date();

    const time =
        now.toLocaleTimeString();

    document.getElementById('clock')
        .textContent = time;

}

setInterval(updateClock, 1000);

updateClock();


// ===========================
// STUDY TIMER
// ===========================

let seconds = 0;

function studyTimer(){

    seconds++;

    let minutes =
        Math.floor(seconds / 60);

    let remainingSeconds =
        seconds % 60;

    // FORMAT
    if(minutes < 10){

        minutes = '0' + minutes;

    }

    if(remainingSeconds < 10){

        remainingSeconds =
            '0' + remainingSeconds;

    }

    document.getElementById('timer')
        .textContent =
        `${minutes}:${remainingSeconds}`;

}

setInterval(studyTimer, 1000);


// ===========================
// INITIAL DISPLAY
// ===========================

displayStudents(students);