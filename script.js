var x =document.getElementById("ee")
x.width=window.innerWidth*.996
x.height=window.innerHeight*.99117

var c=x.getContext('2d')
var circless=[
]
function strongColor() {
    // Generate random color values for R, G, B, with a minimum value of 100 to avoid dark colors
    let r = Math.floor(Math.random() * 156) + 100;  // Between 100 and 255
    let g = Math.floor(Math.random() * 156) + 100;  // Between 100 and 255
    let b = Math.floor(Math.random() * 156) + 100;  // Between 100 and 255

    return `rgb(${r}, ${g}, ${b})`;
}
function getRandomGreenColor() {
    return `rgb(225,${Math.floor(Math.random() * 256)},${Math.floor(Math.random() * 256)} )`;
}
var rr=30
var xEarya=innerWidth-rr
var yEarya=innerHeight-rr
for(fr=1;fr<=100;fr++){
    console.log(fr)
    circless.push({
        x:Math.random()*(xEarya-rr*2)+rr,
        y:Math.random()*(yEarya-rr*2)+rr,
        dy:Math.random()*10,
        dx:Math.random()*10,
        color:getRandomGreenColor()})
}
function Showframe (){
    c.clearRect(0,0,innerWidth,innerHeight)
    for(oo of circless){
        c.beginPath();
        c.arc(oo.x,oo.y,rr,0,Math.PI*2,false)
        c.fillStyle = oo.color
        c.fill();
        c.closePath();
        // c.strokeStyle='blue'
        // c.stroke()
        oo.x=oo.x+oo.dx
        oo.y=oo.y+oo.dy
        if(oo.x+oo.dx+rr>innerWidth||oo.x<=rr){
            oo.dx=-oo.dx
        }
        if(oo.y+oo.dy+rr>innerHeight||oo.y<=rr){
            oo.dy=-oo.dy
        }
    }
}
function animsit(){
    Showframe()
    requestAnimationFrame(animsit)
}
animsit()