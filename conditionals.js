var people = [
    {
        "name": "Olympe Phlipon",
        "dateOfBirth": new Date("6/10/1977"),
        "children": 5,
        "country": "China",
        "knowsHowToProgram": true
    },
    {
        "name": "Alyosha Balfre",
        "dateOfBirth": new Date("2/21/2000"),
        "children": 3,
        "country": "Sweden",
        "knowsHowToProgram": false
    },
    {
        "name": "Christye Giannoni",
        "dateOfBirth": new Date("7/22/1993"),
        "children": 5,
        "country": "Peru",
        "knowsHowToProgram": false
    },
    {
        "name": "Adriane Heibel",
        "dateOfBirth": new Date("9/29/1999"),
        "children": 2,
        "country": "Venezuela",
        "knowsHowToProgram": true
    },
    {
        "name": "Leshia Mellody",
        "dateOfBirth": new Date("9/17/1974"),
        "children": 2,
        "country": "Mozambique",
        "knowsHowToProgram": true
    }
];
//Questions and answers
// Question 1: Is the first person older than the last person?
console.log("--- Question 1 ---");
if (people[0].dateOfBirth < people[4].dateOfBirth) {
    console.log("Yes, the first person is older than the last person.");
}
else {
    console.log("No, the first person is not older than the last person.");
}
// Question 2: Does the 2nd person have the same amount of kids as the 3rd?
console.log("--- Question 2 ---");
if (people[1].children === people[2].children) {
    console.log("Yes, the 2nd person has the same amount of kids as the 3rd.");
}
else {
    console.log("No, the 2nd person does not have the same amount of kids as the 3rd.");
}
//Question 3: Check if the 1st person and the 4th person both know how to program.
console.log("--- Question 3 ---");
if (people[1].knowsHowToProgram = true && people[3].knowsHowToProgram) {
    console.log("Yay!");
}
else {
    console.log("LMGTFY");
}
//Question 4: Check the 2nd person's nationality using switch statement
console.log("--- Question 4 ---");
switch (people[1].country) {
    case "Iceland":
        console.log("Hæ");
        break;
    case "Spain":
        console.log("Hola");
        break;
    case "Korea":
        console.log("여보세요");
        break;
    default:
        console.log("Hello");
        break;
}
// Question 5: Check if the 2nd person’s name is longer than 5 characters.
console.log("--- Question 5 ---");
if (people[1].name.length > 5) {
    console.log("Yes, the 2nd person's name is longer than 5 characters.");
}
else {
    console.log("No, the 2nd person's name is not longer than 5 characters.");
}
