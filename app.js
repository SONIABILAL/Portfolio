
// navbar menu
const sidemenu=document.getElementById('sidemenu')
function openmenu(){
    sidemenu.style.right="0";

}
function closemenu(){
    sidemenu.style.right="-200px";
    
}


// tab coding
let tabLinks=document.getElementsByClassName('tab-links');
let tabContent=document.getElementsByClassName('tab-contents');
function opentab (tabname){
for (tabLink of tabLinks ){
    tabLink.classList.remove('link-active')
}
for (tabcontent of tabContent ){
    tabcontent.classList.remove('tab-active')
}
event.currentTarget.classList.add('link-active')
document.getElementById(tabname).classList.add('tab-active')
}

