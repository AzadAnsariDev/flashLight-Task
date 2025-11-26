let main = document.querySelector('main')

let cursor = document.querySelector('#cursor')
main.addEventListener("mousemove", (dets)=>{
   
    document.body.style.setProperty("--x", dets.clientX + "px")
    document.body.style.setProperty("--y", dets.clientY + "px")

    cursor.style.left = dets.clientX + "px"
    cursor.style.top = dets.clientY + "px"
})