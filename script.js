
function loadUsers() {

    // AJAX request using XMLHttpRequest
    let xhr = new XMLHttpRequest();

    // API URL
    xhr.open(
        "GET",
        "https://jsonplaceholder.typicode.com/users",
        true
    );

    // Request complete hone par
    xhr.onload = function () {

        if (xhr.status === 200) {

            // JSON data ko JavaScript object me convert
            let users = JSON.parse(xhr.responseText);

            let output = "";

            // Loop through JSON data
            users.forEach(function(user) {

                output += `
                    <div class="user-card">
                        <h3>${user.name}</h3>
                        <p><b>ID:</b> ${user.id}</p>
                        <p><b>Username:</b> ${user.username}</p>
                        <p><b>Email:</b> ${user.email}</p>
                        <p><b>City:</b> ${user.address.city}</p>
                        <p><b>Company:</b> ${user.company.name}</p>
                    </div>
                `;

            });

            document.getElementById("user-container").innerHTML = output;

            document.getElementById("status").innerText =
                "Users loaded successfully!";

        } else {
            document.getElementById("status").innerText =
                "Error loading data!";
        }
    };

    // Network error handling
    xhr.onerror = function() {
        document.getElementById("status").innerText =
            "Network error!";
    };

    // Send AJAX request
    xhr.send();
}
