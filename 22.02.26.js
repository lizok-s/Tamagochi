let choises = ["✊", "✌", "🤚"]; //для компьютера вариянты
let winnerComp = 0;
let winnerUser = 0;
function play(viborUser) {
	let viborComp = choises[Math.floor(Math.random() * 3)];
	if (viborUser === viborComp) {
		document.getElementById("result").innerHTML = "Ничья 🤝";
	} else if (
		(viborUser === "✊" && viborComp === "✌") ||
		(viborUser === "✌" && viborComp === "🤚") ||
		(viborUser === "🤚" && viborComp === "✊")
	) {
		document.getElementById("result").innerHTML = "🎉 Ты победил";
		winnerUser++;
	} else {
		document.getElementById("result").innerHTML = "😛Хахаха, Я выиграл";
		winnerComp++;
	}
	document.getElementById("tdComp").innerHTML = winnerComp;
	document.getElementById("tdUser").innerHTML = winnerUser;
}
