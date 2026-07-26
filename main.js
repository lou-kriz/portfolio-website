var nav = document.querySelector(".navbar");
window.onscroll = function(){
    if (this.scrollY >=50){
        nav.classList.add("active");
}else{
      nav.classList.remove("active");
}  

}

let actions =document.getElementById("actions")

function Opan_colose_Manu(){
    actions.classList.toggle("active")
}
// const menu = document.getElementById("menu");
// const action = document.getElementById("actions");

// menu.addEventListener("click", ()=>{
//     soufMenu();
    
// });
// function soufMenu(){
//      menu.classList.toggle("is-active");
//      action.classList.toggle("is-active");
// }

// console.log("navbar:", document.querySelector(".navbar"));
// console.log("menu:", document.getElementById("menu"));
// console.log("actions:", document.getElementById("actions"));
// var style = document.createElement('style');
// style.innerHTML = 'body,html{overflow-x:hidden!important;width:100%!important;max-width:100vw!important;}*{max-width:100%;box-sizing:border-box!important;}';
// document.head.appendChild(style);
// console.log('تم إصلاح العرض الزائد');
