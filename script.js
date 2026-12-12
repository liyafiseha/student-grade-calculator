document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("gradeForm");
    const result = document.getElementById("result");
    const studentResult = document.getElementById("studentResult");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("studentName").value.trim();

        const marks = [
            Number(document.getElementById("subject1").value),
            Number(document.getElementById("subject2").value),
            Number(document.getElementById("subject3").value),
            Number(document.getElementById("subject4").value),
            Number(document.getElementById("subject5").value)
        ];

        const total = marks.reduce(function (sum, mark) {
            return sum + mark;
        }, 0);

        const average = total / 5;

        let grade;

        if (average >= 90) {
            grade = "A";
        } else if (average >= 80) {
            grade = "B";
        } else if (average >= 70) {
            grade = "C";
        } else if (average >= 60) {
            grade = "D";
        } else {
            grade = "F";
        }

        studentResult.innerHTML =
            "Student: " + name + "<br>" +
            "Total: " + total + " / 500<br>" +
            "Average: " + average.toFixed(2) + "%<br>" +
            "Grade: " + grade;

        result.style.display = "block";
    });

    form.addEventListener("reset", function () {
        result.style.display = "none";
    });

});