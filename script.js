const form = document.querySelector(form);
form.onSubmit = handleSubmit;

async function handleSubmit(event) {
   event.preventDefault();
   const form = event.target;
   const data =
    const dataString = new URLSearchParams(data);
    const response = await fetch("https://eightballapi.com" );
    const result = await response.json();
   
    console.log("It is possible!")
    
}
