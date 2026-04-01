console.log("TASK 1");
let student = {
    name: "Deekshitha:",
    grade: "A",
    subjects: ["Math:", "Science:"]
};
console.log("Student Name:", student.name);
console.log("Student Grade:", student.grade);
console.log("Student subjects:", student.subjects);

console.log("TASK 2");
function studentDetails(studentobj){
    console.log("Student name:", studentobj.name);
    console.log("Student grade:", studentobj.grade);
    console.log("student subjects:", studentobj.subjects)
}
studentDetails(student);

console.log("TASK 3");
student.passed = (student.grade === "A" || student.grade === " B" || student .grade === "C") ? true: false;
console.log("Student Passed:", student.passed);

console.log("TASK 4");
for(let key in student) {
    console.log(key + ":", student[key]);
}