var myModal = document.querySelector(".my-modal");
var images = Array.from( document.querySelectorAll(".product-img")); //nodelist
var closeBtn = document.querySelector(".close-btn");
var leftBtn = document.querySelector(".left-btn");
var rightBtn = document.querySelector(".right-btn");
var modalImg = document.querySelector(".modal-img");
var currentIndex = 0;
var modalflag = false;

for( var i = 0; i< images.length; i++){

    images[i] .onclick = function(e){
    myModal.classList.add("show");
    modalflag= true;
    modalImg.setAttribute("src", e.target.getAttribute("src"));//e.target معلومات التاغ

}
}

closeBtn .onclick = function(e){
    myModal.classList.remove("show")
    modalflag= false;
}

function nextimg(){
    currentIndex++;
    if(currentIndex >= images.length){
        currentIndex=0;}
    modalImg.setAttribute("src",images[currentIndex].getAttribute("src"));}

    function leftimg(){
    currentIndex--;
    if(currentIndex < 0){
        currentIndex=images.length-1;}
    modalImg.setAttribute("src",images[currentIndex].getAttribute("src"));}
    
rightBtn.onclick = nextimg;
leftBtn.onclick = leftimg;

//keyboard

document.onkeydown = function(e){
    if(e.code =='ArrowRight'){
nextimg();
    }
    else if (e.code =='ArrowLeft'){
        leftimg();
    }
}

document.onclick =function(e){
    if (modalflag && e.target.classList.contains('my-modal')){
        myModal.classList.remove("show")
    
    }
}