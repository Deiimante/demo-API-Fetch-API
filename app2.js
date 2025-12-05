 let dataArray = [];
        document.getElementById('dataForm').addEventListener('submit', function(event) {
            event.preventDefault(); 
      
            const name = document.getElementById('name').value;
            const age = document.getElementById('age').value;
            const city = document.getElementById('city').value;
            const dataObject = {
                name: name,
                age: age,
                city: city
            };

            dataArray.push(dataObject);

            document.getElementById('dataForm').reset();
            displayData();
        });

        function displayData() {
            const dataList = document.getElementById('dataList');
            dataList.innerHTML = ''; 

            dataArray.forEach(item => {
                const listItem = document.createElement('li');
                listItem.classList.add('list-group-item'); 
                listItem.innerHTML = ` ${item.name}, ${item.age},  ${item.city}`;
                dataList.appendChild(listItem); 
            });
        }


/*
        const items =[
        {
           id:1
            name: "Tadas"
        }
          {
           id:2
            name: "Tadas"
        }
          {
           id:3
            name: "Deima"
        }
    ]
    for(let item of items){
        console.log(item.name)
    }*/