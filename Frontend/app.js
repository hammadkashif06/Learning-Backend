const { error } = require("node:console");

async function getMessage(){
    try{
        const response = await fetch(
            'https://backend-nine-pearl-x47f0juh4x.vercel.app/'
        );
        if(!response.ok){
            throw new Error("Backend Request Failed");
        }
        const data = await response.json();
        document.getElementById('message').textContent = data.message;
    }
    catch(error){
        document.getElementById('message').textContent = "Something went wrong";
        console.log(error);
    }
}
getMessage();