

const sortBtn = document.querySelector("#sort-btn");
 
sortBtn.addEventListener("click", () =>{
    const tempArray =[];
     tempArray.push(document.getElementById("first-selector").value);
     tempArray.push(document.getElementById("second-selector").value);
     tempArray.push(document.getElementById("third-selector").value);
     tempArray.push(document.getElementById("forth-selector").value);
     tempArray.push(document.getElementById("fifth-selector").value);
   
     tempArray.sort((a,b) => a-b);
     
    document.querySelector("#output-1").textContent = tempArray[0];
    document.querySelector("#output-2").textContent = tempArray[1];
    document.querySelector("#output-3").textContent = tempArray[2];
    document.querySelector("#output-4").textContent = tempArray[3];
    document.querySelector("#output-5").textContent = tempArray[4];
});



