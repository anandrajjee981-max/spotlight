let main = document.querySelector("main")

document.addEventListener("mousemove",function(val){
main.style.setProperty("--x",val.clientX + "px")
main.style.setProperty("--y",val.clientY + "px")
//main.style.left= val + "px" ;
//main.style.top = val + "px";


})