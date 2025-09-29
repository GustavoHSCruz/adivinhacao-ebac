let attempts = 5;
let secretNumber = 0;
let gameOver = false;

window.onload = function () {
	secretNumber = Math.floor(Math.random() * 100) + 1;
	document.getElementById('remainingAttempts').innerText = attempts;
}


function submitGuess() {
	const guessInput = parseInt(document.getElementById('guessInput').value);

	if(guessInput < 1 || guessInput > 100 || isNaN(guessInput)) {
		alert("Por favor, insira um número entre 1 e 100.");
		return;
	}

	if (guessInput == secretNumber) {
		document.getElementById('result').innerText = "Parabéns! Você acertou!";
		gameOver = true;
	}

	if (guessInput < secretNumber) {
		document.getElementById('result').innerText = "O número secreto é maior!";

		document.getElementById('historyList').innerText += guessInput + " (maior)\n";
	}

	if (guessInput > secretNumber) {
		document.getElementById('result').innerText = "O número secreto é menor!";
		document.getElementById('historyList').innerText += guessInput + " (menor)\n";
		
	}

	if (!gameOver && attempts <= 1) {
		document.getElementById('result').innerText = "Game Over! Você perdeu! O número secreto era " + secretNumber;
		gameOver = true;
		document.getElementById('guessButton').disabled = true;
		document.getElementById('guessButton').style.backgroundColor = "gray";
	}
	if (!gameOver) {
		attempts--;
		document.getElementById('remainingAttempts').innerText = attempts;
	}
}

function resetGame() {
	attempts = 10;
	secretNumber = Math.floor(Math.random() * 100) + 1;
	gameOver = false;
	document.getElementById('remainingAttempts').innerText = attempts;
	document.getElementById('result').innerText = "";
	document.getElementById('historyList').innerText = "";
	document.getElementById('guessButton').disabled = false;
	document.getElementById('guessButton').style.backgroundColor = "#28a745";
	document.getElementById('guessInput').value = "";
}
