let hunger = 50; // переменные состояния
let joi = 50;
let happy = 50;
let sdorovia = 50;
let score = Number(localStorage.getItem("score")) || 0;
let powerClick = 1;
let scorehtml = document.querySelector("#score");
let pet = document.querySelector("#pet");
let hungerText = document.querySelector("#hunger");
let hungerPercent = document.querySelector("#hunger-percent");
let joiText = document.querySelector("#joi");
let joiPercent = document.querySelector("#joi-percent");
let sdoroviaText = document.querySelector("#sdorovia");
let sdoroviaPercent = document.querySelector("#sdorovia-percent");
let sdoroviapercent = document.querySelector("#sdorovia-percent");
let timerGame; // таймер игровой
let help = document.querySelector("#help");
let btnSleep = document.querySelector("#btn-sleep");
let btnPocormit = document.querySelector("#btn-pocormit");
let btnShower = document.querySelector("#btn-shower");
let btnFun = document.querySelector("#btn-fun");
let money = document.querySelector("#money");
let btnminigames = document.querySelector("btn-minigames");
function updateDisplay() {
	hungerText.innerHTML = hunger;
	joiText.innerHTML = joi;
	sdoroviaText.innerHTML = sdorovia;
	hungerPercent.style.width = hunger + "%";
	joiPercent.style.width = joi + "%";
	sdoroviaPercent.style.width = sdorovia + "%";
	scorehtml.innerHTML = score;
}

function saveGame() {
	localStorage.setItem("score", score);
}

function pocormit() {
	if (score >= 15) {
		score -= 15;
		hunger += 2;
		joi += 2;
		if (hunger > 100) hunger = 100;
		if (joi > 100) joi = 100;
		pet.innerHTML = "😺";
		updateDisplay();
		setTimeout(() => {
			pet.innerHTML = "😸";
		}, 5000);
	} else {
		help.innerHTML = "Недостаточно средств!";
	}
}

function shower() {
	if (score >= 10) {
		score -= 10;
		joi += 2;
		sdorovia += 10;
	} else {
		help.innerHTML = "Недостаточно средств!";
	}
}

function fun() {
	hunger -= 2;
	joi += 2;
	if (hunger < 100) {
		joi = Math.min(joi + 5, 100);
		hunger = Math.max(hunger - 5, 0);
		help.innerHTML = "Питомец хочет отдохнуть";
		updateDisplay();
	}
}

function sleep() {
	let btnSleep = document.querySelector("#btn-sleep");
	let btnPocormit = document.querySelector("#btn-pocormit");
	let btnFun = document.querySelector("#btn-fun");
	let btnShower = document.querySelector("#btn-shower");
	if (btnSleep.innerHTML === "😴") {
		btnSleep.innerHTML = "разбудить";
		btnFun.disabled = true;
		btnPocormit.disabled = true;
		btnFun.style.backround = "rgb(255, 0, 0)";
		btnPocormit.style.backround = "rgb(255, 0, 0)";
		pet.innerHTML = "💤😽";
		clearInterval(timerGame);
		const timerSleep = setInterval(function () {
			hunger -= 2;
			joi += 2;
			sdorovia -= 2;
			if (hunger < 0) hunger = 0;
			if (joi > 100) joi = 100;
			updateDisplay();
			checkLife();
			clearInterval(timerSleep);
		}, 1000);
	} else {
		btnSleep.innerHTML = "😴";
		btnFun.disabled = false;
		btnPocormit.disabled = false;
		btnShower.disabled = false;
		btnFun.style.backround = "rgb(0, 255, 42)";
		btnPocormit.style.backround = "rgb(0, 255, 42)";
		clearInterval(timerSleep);
		startgame();
	}
}
function startgame() {
	updateDisplay();
	timerGame = setInterval(function () {
		joi -= 2;
		hunger -= 2;
		sdorovia -= 2;
		if (joi < 0) joi = 0;
		if (hunger < 0) hunger = 0;
		if (sdorovia < 0) sdorovia = 0;
		help.innerHTML = "Я проголодался и соскучился";
		updateDisplay();
		checkLife();
	}, 15000);
}
function checkLife() {
	if (hunger <= 0 || joi <= 0 || sdorovia <= 0) {
		pet.innerHTML = "☠";
		help.innerHTML = "Питомец ушел ... (обнови страницу)";
		clearInterval(timerGame);
	}
}
startgame();
function minigames() {
	score++;
	saveGame();
	updateDisplay();
}
