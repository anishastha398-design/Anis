let studentName = "Anisha Shrestha";
let course = "Information Technology";
let score = 85;

function welcomeStudent(name) {

    return "Welcome " + name + "!";

}

console.log(welcomeStudent(studentName));

function checkRegistration(registered) {

    if (registered == true) {

        return "Registration Successful!";

    } else {

        return "Registration Not Completed!";

    }

}

console.log(checkRegistration(true));

function checkGrade(score) {

    if (score >= 90) {

        return "Grade A";

    } else if (score >= 80) {

        return "Grade B";

    } else if (score >= 70) {

        return "Grade C";

    } else {

        return "Grade F";

    }

}

console.log(checkGrade(score));

function checkCourse(course) {

    switch (course) {

        case "Information Technology":
            return "IT Course";

        case "Business":
            return "Business Course";

        case "Design":
            return "Design Course";

        default:
            return "Other Course";

    }

}

console.log(checkCourse(course));

console.log("Student Information");

console.log("Name: " + studentName);

console.log("Course: " + course);

console.log("Score: " + score);