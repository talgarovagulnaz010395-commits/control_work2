const students = [
    {
        id: 1,
        name: "Tom",
        age: 18,
        city: "Bishkek",
        grades: [5, 4, 3, 5],
        hobbies: ["football", "gaming"],
        isGraduated: false
    },
    {
        id: 2,
        name: "Anna",
        age: 20,
        city: "Osh",
        grades: [3, 2, 4, 3],
        hobbies: ["reading", "painting", "yoga"],
        isGraduated: true
    },
    {
        id: 3,
        name: "Bob",
        age: 19,
        city: "Karakol",
        grades: [5, 5, 5, 4],
        hobbies: [],
        isGraduated: false
    },
    {
        id: 4,
        name: "Lisa",
        age: 22,
        city: "Bishkek",
        grades: [4, 5, 5, 5],
        hobbies: ["volleyball", "travel"],
        isGraduated: true
    },
    {
        id: 5,
        name: "John",
        age: 21,
        city: "Talas",
        grades: [2, 3, 2, 4],
        hobbies: ["movies", "football"],
        isGraduated: false
    },
    {
        id: 6,
        name: "Mila",
        age: 23,
        city: "Osh",
        grades: [5, 4, 4, 5],
        hobbies: ["reading", "cooking"],
        isGraduated: true
    },
    {
        id: 7,
        name: "Alex",
        age: 19,
        city: "Naryn",
        grades: [3, 3, 4, 3],
        hobbies: ["music", "football"],
        isGraduated: false
    },
    {
        id: 8,
        name: "Kate",
        age: 20,
        city: "Bishkek",
        grades: [4, 4, 5, 5],
        hobbies: ["dance", "photography"],
        isGraduated: true
    },
    {
        id: 9,
        name: "Nick",
        age: 18,
        city: "Talas",
        grades: [5, 5, 4, 5],
        hobbies: ["gaming", "reading"],
        isGraduated: false
    },
    {
        id: 10,
        name: "Sara",
        age: 21,
        city: "Osh",
        grades: [4, 5, 3, 4],
        hobbies: ["travel", "yoga"],
        isGraduated: true
    }
];
//Отобразите в сайте каждого студента сверстав для каждого карточку (вёрстка на ваше усмотрение). В карточке должна отображаться имя, возраст, город, оценки и все хобби студента.
// Также добавить статус студента, если у студента isGraduated === true добавить зелёный кружок, иначе красный.
//Создайте input для поиска и кнопку рядом с текстом “Искать”. В input пользователь вводит имя студента и при нажатии на кнопку “Искать” в alert вывести
// индекс найденного пользователя в массиве, если пользователь не найден вывести “Пользователь не найден”. (Регистр не должен иметь значения!)


// получаем контейнер для карточек

const container = document.getElementById("studentsContainer");
container.innerHTML = ""; // очищаем контейнер

students.forEach(s => {
    container.innerHTML += `
    <div class="card">
      <div class="status ${s.isGraduated ? "green" : "red"}"></div>
      <h3>${s.name}</h3>
      <p>Возраст: ${s.age}</p>
      <p>Город: ${s.city}</p>
      <p>Оценки: ${s.grades.join(", ")}</p>
      <p>Хобби: ${s.hobbies.length ? s.hobbies.join(", ") : "—"}</p>
    </div>
  `;
});

document.getElementById("searchBtn").addEventListener("click", () => {
    const name = document.getElementById("searchInput").value.trim().toLowerCase();
    const index = students.findIndex(s => s.name.toLowerCase() === name);

    if (index !== -1) {
        alert(`Индекс пользователя: ${index}`);
    } else {
        alert("Пользователь не найден");
    }
});

// Методы массива

// Вывести в консоли массив состоящий только из имён студентов.

console.log(students.map(user => user.name));

// Вывести в консоли массив студентов которым не более 19 лет
console.log("Студенты до 19 лет:", students.filter(s => s.age <= 19));


// Вывести массив студентов где у каждого студента будет только id, name и средний балл в ключе grade
console.log(students.map(s => ({
    id: s.id,
    name: s.name,
    grade: s.grades.reduce((sum, g) => sum + g, 0) / s.grades.length
})));

// Найти самого младшего и старшего студента и вывести в консоли разницу в возрасте между ними
let minAge = students[0].age;
let maxAge = students[0].age;

for (let i = 1; i < students.length; i++) {
    if (students[i].age < minAge) minAge = students[i].age;
    if (students[i].age > maxAge) maxAge = students[i].age;
}
console.log("Разница в возрасте:", maxAge - minAge);

//Найти студента у которого самые высокие баллы и вывести в консоли его хобби, если у найденного студента не имеется хобби то вывести имя
console.log("Количество выпускников:", students.filter(s=>s.isGraduated));
console.log(students.reduce((prev,curr) =>
    (curr.grades.reduce((a,b)=>a+b,0)/curr.grades.length) >
    (prev.grades.reduce((a,b)=>a+b,0)/prev.grades.length) ? curr : prev
));

// Перевернуть массив студентов и вывести в консоли
console.log(students.reverse());

//ООП

class Students {
    #id
    constructor(id, name, age, city, grades,hobbies, isGraduated) {
        this.#id = id;
        this.name = name;
        this.age = age;
        this.city = city;
        this.grades = grades;
        this.hobbies = hobbies;
        this.isGraduated = isGraduated;
    }
    getAverageGrades() {
        let sum = 0;
        for (let i = 0; i < this.grades.length; i++) {
            sum += this.grades[i];
        }
        return sum/this.grades.length;
    }
    info() {
        console.log(`${this.name}, возраст: ${this.age}, город: ${this.city}, средний балл: ${this.getAverageGrades()}`)
    }
}
class StudentsGroup extends Students {
    constructor(id, name, age, city, grades,hobbies, isGraduated , group) {
        super(id, name, age, city, grades ,hobbies, isGraduated );
        this.group = group ;
    }
    getAverageGrades() {
        let sum = 0;
        for (let i = 1; i < this.grades.length; i++) {
            sum += this.grades[i];
        }
        return sum/this.grades.length;
    }
    info() {
        console.log(`${this.name}, возраст: ${this.age}, город: ${this.city}, средний балл: ${this.getAverageGrades()}`)
    }
}

const student = new Students (11, "Jake", 18, "Bishkek", [5, 4, 3, 4], ["singing", "dancing"], true);
const student2 = new StudentsGroup(12, "Jay", 20, "Bishkek", [4, 4, 4, 5], ["volleyball", "dancing"], true, "A1");

console.log(student);
student.getAverageGrades();
student.info();

console.log(student2);
student2.info();
student2.getAverageGrades()