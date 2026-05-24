function func1() {
	let number = Math.floor(Math.random() * 11);
	document.getElementById("result").innerHTML = number;
}
function func2() {
	let number = Math.floor(Math.random() * (100 - 10 + 1)) + 10;
	document.getElementById("result").innerHTML = number;
}
const users = ["Вася", "Маша", "Глаша"];
users[2];
function func3() {
	const nameUser = users[Math.floor(Math.random() * users.length)];
	document.getElementById("result").innerHTML = nameUser;
}
const secretNumber = Math.floor(Math.random() * 100) + 1;
let attempt = 0;
let resultGues = document.getElementById("resultGues");
function guess() {
	attempt++;
	document.getElementById("input").value;
	let userNumber = document.getElementById("input").value;
	if (userNumber == secretNumber) {
		resultGues.textContent = `Верно! Число было ${secretNumber}. Ты потратил ${attempt} попыток`;
	} else if (userNumber > secretNumber) {
		resultGues.textContent = `Неверно. Введи число меньше`;
	} else {
		resultGues.textContent = `Неверно. Введи число больше`;
	}
}
const answers = [
	"Да",
	"Нет",
	"Беспорно",
	"Предрешено",
	"Никаких сомнений",
	"Определённо да",
	"Можешь быть уверен в этом",
	"мне кажется-Да",
	"Даже не думай",
	"Песпективы не очень хорошие",
	"Весьма сомнительно",
	"Сейчас нельзя предсказывать",
	"Спроси позже",
];
function magicBall() {
	document.getElementById("ball").classList.add("shake");
	setTimeout(() => {
		const answersUsers = answers[Math.floor(Math.random() * answers.length)];
		document.getElementById("answers").innerHTML = answersUsers;
	}, 3000);
}
