

// HTML elements select karna

let search = document.getElementById("search");
let city = document.getElementById("city");
let reload = document.getElementById("reload");
let message = document.getElementById("message");
let usersDiv = document.getElementById("users");

// Users ka data yaha store hoga

let users = [];

// 1. API se users lana

async function getUsers() {

    try {

        message.innerText = "Loading users...";
        usersDiv.innerHTML = "";

        let response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to load users");
        }

        users = await response.json();

        // City list banana

        let cities = users.map(user => user.address.city);

        cities = [...new Set(cities)];

        city.innerHTML = '<option value="">All Cities</option>';

        cities.forEach(function(item) {

            city.innerHTML +=
                `<option value="${item}">${item}</option>`;

        });

        // Users display karna

        displayUsers(users);

        // find() example

        let firstUser = users.find(user => user.id === 1);

        console.log("First User:", firstUser.name);

    }

    catch(error) {

        message.innerText =
            "Unable to load users. Please check your internet.";

    }

}

// 2. Users ko cards mein dikhana

function displayUsers(userList) {

    usersDiv.innerHTML = "";

    if (userList.length === 0) {

        message.innerText = "No users found!";
        return;

    }

    message.innerText = "";

    let cards = userList.map(function(user) {

        return `
            <div class="user-card">

                <h3>${user.name}</h3>

                <p><b>Email:</b> ${user.email}</p>

                <p><b>Phone:</b> ${user.phone}</p>

                <p><b>City:</b> ${user.address.city}</p>

                <p><b>Company:</b> ${user.company.name}</p>

            </div>
        `;

    });

    usersDiv.innerHTML = cards.join("");

}

// 3. Search aur city filter

function searchUsers() {

    let name = search.value.toLowerCase();

    let selectedCity = city.value;

    let result = users.filter(function(user) {

        let nameMatch =
            user.name.toLowerCase().includes(name);

        let cityMatch =
            selectedCity === "" ||
            user.address.city === selectedCity;

        return nameMatch && cityMatch;

    });

    displayUsers(result);

}

// 4. Button aur input events

search.addEventListener("input", searchUsers);

city.addEventListener("change", searchUsers);

reload.addEventListener("click", getUsers);

// 5. Page open hone par users load karna

getUsers();

