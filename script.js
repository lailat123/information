const commentBox = document.getElementById("commentBox");
const WordCount = document.getElementById("WordCount");
const WarningMsg = document.getElementById("WarningMsg");
 commentBox.addEventListener("input",(=> {
    const words = commentBox.value.trim().split();
    const count = commentBox.value.trim().()==="" ? 0: words.length;
    WordCount.textContent=count;
    if(count > 200){
        WarningMsg.textContent ="200-word limit";
        commentBox.value = words(0,200);
        words.textContent = 200;
    } else {
        WarningMsg.textContent = ";"
    }
}));