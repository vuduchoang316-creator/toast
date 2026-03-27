let suc  = document.getElementById("btn-s");
let erorr = document.getElementById("btn-e");
let warn = document.getElementById("btn-w");
let info = document.getElementById("btn-i");
let toastbox = document.getElementById("toasts");


let successMsg = `<i class="fa-regular fa-circle-check"></i> Success`;
let errorMsg = `<i class="fa-regular fa-circle-xmark"></i> Error`;
let infoMsg = `<i class="fa-solid fa-circle-exclamation"></i> Info`;
let warnMsg = `<i class="fa-solid fa-triangle-exclamation"></i> Warning`;
let queue =[];
let isShowing = false;

const showToast = (msg) => {
    queue.push(msg);
    if(!isShowing){
        runToast();
    }
}
const runToast = () => {
    if(isShowing) return;
    if(queue.length === 0) return;
    isShowing = true;
    let msg = queue.shift();
    let toast = document.createElement("div");
    toast.classList.add("toast");
    toast.innerHTML = msg;
    toastbox.appendChild(toast);
    if(msg.includes('Error')){
        toast.classList.add("error");
    }
    if(msg.includes('Info')){
        toast.classList.add("info");
    }
    if(msg.includes('Warning')){
        toast.classList.add("warning");
    }
    setTimeout(() => {
        toast.remove();
        isShowing = false
        runToast();
    }, 4000);
}
suc.addEventListener("click",() =>  showToast(successMsg));
erorr.addEventListener("click",() => showToast(errorMsg));
warn.addEventListener("click",() => showToast(warnMsg));
info.addEventListener("click",() => showToast(infoMsg));