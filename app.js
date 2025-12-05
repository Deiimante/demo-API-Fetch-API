const form=document.querySelector('form');
form.addEventListener('submit',(event)=>{
    //change form action and wait for js
    event.preventDefault();
    //Form object
     const formData= new FormData(form);
     //Fields
     const userName= formData.get("username");
     const password =formData.get("password");

     document.querySelector(".message").textContent=`Sveikiname prisijungus: ${userName}`
})