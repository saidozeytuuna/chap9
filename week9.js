let elementbtn=document.getElementById("clickBtn")
let p=document.getElementById("clickOutput")
elementbtn.addEventListener("click",function(){
    p.innerHTML="button clicked"
    p.style.color="green"
})


clickBtn=document.getElementById("clickBtn")
clickBtn.addEventListener("click" ,function(){
    clickBtn.style.background="orange"
})

let dblClickBtn=document.getElementById("dblClickBtn")
let pra=document.getElementById("clickOutput")
dblClickBtn.addEventListener("dblclick",function(){
pra.innerHTML="double clicked"
pra.style.color="cyan"
})
// mouseover and mouse out

let hoverBox=document.getElementById("hoverBox")
hoverBox.addEventListener("mouseover",function(){
    hoverBox.style.background="cyan"
})
hoverBox.addEventListener("mouseout",function(){
     hoverBox.style.background="ghostwhite"
})
// focus and blur
let focusInput=document.getElementById("focusInput")
focusOutput=document.getElementById("focusOutput")

focusInput.addEventListener("focus",function(){
    
})

