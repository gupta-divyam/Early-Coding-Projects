canvas= document.getElementById("myCanvas")
ctx=canvas.getContext("2d")
mouseposition= "";
canvas.addEventListener("mousedown", mouse_down)
function mouse_down() {
mouseposition= "mousedown"
}
canvas.addEventListener("mouseup", mouse_up)
function mouse_up() {
mouseposition= "mouseup"
}
canvas.addEventListener("mouseleave", mouse_leave)
function mouse_leave() {
mouseposition= "mouseleave"
}
canvas.addEventListener("mousemove", mouse_move)
function mouse_move(e) {
currentX_position= e.clientX- canvas.offsetLeft;
currentY_position= e.clientY- canvas.offsetTop;

if(mouseposition == "mousedown"){
    console.log("inSideIt")
    ctx.beginPath()
    ctx.strokeStyle= "red";
  ctx.lineWidth= 2;

  ctx.moveTo(lastX_pos, lastY_pos)

  ctx.lineTo(currentX_position, currentY_position)
  ctx.stroke()
}
lastX_pos= currentX_position;
lastY_pos= currentY_position;
}
function clear1(){
    ctx.clearRect(0,0,canvas.width,canvas.height)
}