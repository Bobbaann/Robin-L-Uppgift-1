let foo = 0;
let bar = 0;

document.getElementById("divideBtn").addEventListener("click",() => {
    console.log("divide");
    
    foo = Number(document.getElementById("input1").value);
    bar = Number(document.getElementById("input2").value);

    let result = foo / bar;

    if (bar === 0 || isNaN(result)) {
        alert("You cant divide us!");

    }

    console.log(result);
});
