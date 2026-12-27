function playGame(player1, player2) {

    const validMoves = ["🪨", "📄", "✂️"];

    if (!validMoves.includes(player1) || !validMoves.includes(player2)) {
        return "Некорректный ввод";
    }

    if (player1 === player2) {
        return 0;
    }

    if (
        (player1 === "🪨" && player2 === "✂️") ||
        (player1 === "✂️" && player2 === "📄") ||
        (player1 === "📄" && player2 === "🪨")
    ) {
        return 1;
    }
    return 2;
}

console.log(playGame("🪨", "📄")); 
console.log(playGame("✂️", "📄")); 
console.log(playGame("🪨", "✂️")); 
console.log(playGame("📄", "📄")); 