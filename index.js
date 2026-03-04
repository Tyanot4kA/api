let input = document.querySelector('input')
let ol = document.querySelector('ol')
async function ID(event) {
    event.preventDefault();
    ol.innerHTML = '';
    try {  

        

        let response = await fetch(`https://json-placeholder.mock.beeceptor.com/users/${input.value}`);
        let data = await response.json();
        console.log('Полученные данные:', data);
       
        data.forEach(user => {

            let li = document.createElement('li');

            let userInfo = '';
            userInfo += `Имя: ${user.name}`;
            userInfo += `Имя пользователя: ${user.username}`;
            userInfo += `, Email: ${user.email}`;
            userInfo += `, Страна: ${user.country}`;
            userInfo += `, Телефон: ${user.phone}`;

            li.innerHTML = userInfo;
            ol.appendChild(li);
            console.log(userInfo);
           
        });
    } catch (error) {
        console.log("Error:", error);
    }
}

