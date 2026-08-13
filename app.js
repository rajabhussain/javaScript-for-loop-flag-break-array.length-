// Question 1

let students = ["Ali", "Rajab", "Samay", "Ebad"];

let found = false;

for (let i = 0; i < students.length; i++) {
    if (students[i] === "Usman") {
        found = true;
        break;
    }
}

if (found) {
    console.log("Sammay is found.");
} else {
    console.log("Sammay is not found.");
}


// Question 2

let numbers = [10, 20, 30, 40, 50, 60];

let flag = false;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 40) {
        flag = true;
        break;
    }
}

console.log(flag);


// Question 3

let numbers2 = [10, -5, 20, -8, 30, -2, 40];

for (let i = 0; i < numbers2.length; i++) {
    if (numbers2[i] > 0) {
        console.log("Positive: " + numbers2[i]);
    } else {
        console.log("Negative: " + numbers2[i]);
    }
}


// Question 4

let marks = [85, 45, 72, 30, 90, 55];

for (let i = 0; i < marks.length; i++) {
    if (marks[i] >= 50) {
        console.log(marks[i] + " - Pass");
    } else {
        console.log(marks[i] + " - Fail");
    }
}


// Question 5

for (let i = 10; i >= 1; i--) {
    console.log(i);
}


// Question 6

for (let i = 3; i <= 5; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(i + " " + j);
    }

    console.log("");
}


// Question 7

let students2 = ["Rajab", "Ali", "Ebad"];

let subjects = ["HTML", "CSS", "JavaScript"];

for (let i = 0; i < students2.length; i++) {
    for (let j = 0; j < subjects.length; j++) {
        console.log(students2[i] + " - " + subjects[j]);
    }

    console.log("");
}