 /*document.querySelector('button').addEventListener('click',()=>{ 
    fetch('https://api.meteo.lt/v1/places')
    .then(response=>response.json())
    .then(data=>{
        for(let place of data){
            let li = document.createElement('li');
            li.textContent=place.name;
            document.querySelector('ul').appendChild(li)
            //console.log(place.name)
        }})
    .catch(error=>{
        console.log(`Klaida: ${error} `);
    });
);*/


document.querySelector('button').addEventListener('click',()=>{
 
    fetch('https://api.meteo.lt/v1/places')
    .then(response=>response.json())
    .then(data=>{
        for(let place of data){
            let li = document.createElement('li');
            li.textContent = place.name;
            document.querySelector('ul').appendChild(li)
 
            let option = document.createElement('option');
            option.value = place.name;
            document.getElementById('data').appendChild(option);
        }
    })
    .catch(error=>{console.log(`Klaida: ${error}`)})
})
