function showResult(minion) {

    let result = document.getElementById("q-result");

    if (minion === "kevin") {

        result.innerHTML = "You are Kevin! A natural leader who loves adventure.";

    } else if (minion === "stuart") {
        result.innerHTML = "You are Stuart! Cool, relaxed and full of musical vibes.";
    } else if (minion === "bob") {
        result.innerHTML = "You are Bob! Cute, cheerful and everyone's favourite.";

    }
}


function resetQuiz() {

    document.getElementById("q-result").innerHTML = "Your Minion personality will appear here!";
    
}