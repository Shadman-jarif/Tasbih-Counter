const IncreaseBtn = document.getElementById("IncreaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const ResetBtn = document.getElementById("ResetBtn");

let count = 0;

IncreaseBtn.onclick = function(){
    count++;
    meow.textContent = count;
}

decreaseBtn.onclick = function(){
    count--;
    meow.textContent = count;
}

ResetBtn.onclick = function(){

    let confirmReset = confirm("Are you sure you want to reset the Tasbih counter?");

    if(confirmReset){
        count = 0;
        meow.textContent = count;
    }

}
