
function arraySum() {
    let numbers = [10, 20, 30, 40, 50];

    let sum = 0;

    for (let number of numbers) {
        sum += number;
    }

    document.getElementById("result1").innerText =
        "Sum = " + sum;
}

function findLargest() {
    let numbers = [12, 45, 23, 67, 34];

    let largest = numbers[0];

    for (let number of numbers) {
        if (number > largest) {
            largest = number;
        }
    }

    document.getElementById("result2").innerText =
        "Largest Number = " + largest;
}
function reverseArray() {
    let numbers = [10, 20, 30, 40, 50];

    let reversed = numbers.reverse();

    document.getElementById("result3").innerText =
        "Reversed Array = " + reversed.join(", ");
}
function removeDuplicates() {
    let numbers = [10, 20, 30, 20, 40, 10, 50];

    let uniqueNumbers = [...new Set(numbers)];

    document.getElementById("result4").innerText =
        "Unique Values = " + uniqueNumbers.join(", ");
}
function showStudent() {
    let student = {
        name: "Pravinaa",
        age: 20,
        department: "CSBS",
        college: "Engineering College"
    };

    document.getElementById("result5").innerText =
        "Name: " + student.name +
        ", Age: " + student.age +
        ", Department: " + student.department +
        ", College: " + student.college;
}
function calculateAverage() {
    let student = {
        name: "Pravinaa",
        marks: [80, 90, 85, 95, 100]
    };

    let total = 0;

    for (let mark of student.marks) {
        total += mark;
    }

    let average = total / student.marks.length;

    document.getElementById("result6").innerText =
        student.name + "'s Average = " + average;
}
function add(a, b) {
    return a + b;
}

function calculator() {
    let num1 = 20;
    let num2 = 10;

    let result = add(num1, num2);

    document.getElementById("result7").innerText =
        "Addition = " + result;
}
function checkEvenOdd() {
    let number = 25;

    if (number % 2 === 0) {
        document.getElementById("result8").innerText =
            number + " is Even";
    } else {
        document.getElementById("result8").innerText =
            number + " is Odd";
    }
}
function showMessage() {
    document.getElementById("result9").innerText =
        "Hello! Button clicked successfully.";
}
function changeContent() {
    document.getElementById("heading10").innerText =
        "JavaScript DOM Manipulation Successful!";
}
