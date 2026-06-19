let ans = document.querySelectorAll(".ans");
let que = document.querySelectorAll(".que");
for (let i = 0; i < que.length; i++ ) {
    que[i].addEventListener("click", () => {
        if (ans[i].style.display === "block") {
            ans[i].style.display = "none";
        } else {
            ans[i].style.display = "block";
            ans[i].style.height = "20vh"; 
        }
    })
}