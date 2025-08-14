let inputs = document.getElementById("input");
console.log(inputs);
let buttons = document.querySelectorAll("button");
console.log(buttons);
let string = "";
// let arr=buttons;
console.log(buttons);
 buttons.forEach((btn)=>{
    btn.addEventListener("click", (btninf) => {
        console.log(btninf);
        if (btninf.target.innerHTML == "=") {
            string = eval(string);
            inputs.value = string;
        }
        
          else if (btninf.target.innerHTML == "✕") {
            string+="*";
              inputs.value = string;
            
            

        }   
          else if (btninf.target.innerHTML == "●") {
            string+=".";
              inputs.value = string;
            
            

        }   else if (btninf.target.innerHTML == "_") {
            string+="-";
              inputs.value = string;
            
            
        }
        
        
        else if (btninf.target.innerHTML == "÷") {
            string+="/";
              inputs.value = string;
            
        }

        else if (btninf.target.innerHTML == "AC") {
            string = "";
            inputs.value = string;
        }
        else if (btninf.target.innerHTML == "DEL") {
            console.log(string);
            string = string.slice(0, string.length - 1);
              inputs.value = string;
           
        }


                else{
          string +=btninf.target.innerHTML;
          inputs.value=string;
                }

    })

})
