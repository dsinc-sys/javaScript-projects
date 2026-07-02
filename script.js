const buttonE1 = document.querySelectorAll("button");

const inputE1 = document.getElementById("result");

for ( let i = 0; i < buttonE1.length; i++) {
    buttonE1[i].addEventListener("click",() => {
        const buttonval = buttonE1[i].textContent;
        if ( buttonval === "c"){
            clearResult()
        } else if(buttonval === "="){
            calculateres();
        }else {
            appendval(buttonval);
        }
    });
}
function clearResult(){
 inputE1.value = "";
}
function calculateres(){
  inputE1.value = eval(inputE1.value)
}
function appendval (buttonval) {
inputE1.value += buttonval
}