console.log("Hello World");
getAnswer("All signs point to yes!");

async function getAnswer(customAnwser) {
    console.log("yes");
    const data = {  answer: "All signs point to yes!"};
    const dataString = new URLSearchParams(data);
    const response = await fetch("https://eightballapi.com" );
    const result = await response.json();
   
    console.log("It is possible!")
    
}
