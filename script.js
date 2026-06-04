const form = document.querySelector("#lastNameForm");
form.onsubmit = handleSubmit;


async function handleSubmit(lastName) {
    lastName.preventDefault();
    const lastNameForm = lastName.target
    
   const data = {
    lastname: form.elements.lastname.value
    };
    const dataString = new URLSearchParams(data);
    const response = await fetch("https://api.nationalize.io?" + dataString)
    
    const result = await response.json();
    console.log(result);
   
   const output = document.getElementById("output");
   
    output.innerText =  "No nationaity data found"

    console.log("hi");
}
