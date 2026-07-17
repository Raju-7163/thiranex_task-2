<<<<<<< HEAD
const API_URL = "http://127.0.0.1:8000";

async function registerUser(userData) {

    const response = await fetch(`${API_URL}/register`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(userData)

    });

    return await response.json();

}

async function loginUser(loginData) {

    const response = await fetch(`${API_URL}/login`, {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(loginData)

    });

    const data = await response.json();

    localStorage.setItem(
        "token",
        data.access_token
    );

    return data;

}

async function createTask(taskData) {

    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/tasks`, {

        method: "POST",

        headers: {

            "Content-Type": "application/json",

            "Authorization": `Bearer ${token}`

        },

        body: JSON.stringify(taskData)

    });

    return await response.json();

}

async function getTasks() {

    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/tasks`, {

        headers: {

            "Authorization": `Bearer ${token}`

        }

    });

    return await response.json();

}

async function deleteTask(id) {

    const token = localStorage.getItem("token");

    await fetch(`${API_URL}/tasks/${id}`, {

        method: "DELETE",

        headers: {

            "Authorization": `Bearer ${token}`

        }

    });

}

async function updateTask(id, taskData) {

    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/tasks/${id}`, {

        method: "PUT",

        headers: {

            "Content-Type": "application/json",

            "Authorization": `Bearer ${token}`

        },

        body: JSON.stringify(taskData)

    });

    return await response.json();

=======
const API_URL = "http://127.0.0.1:8000";

async function registerUser(userData) {

    const response = await fetch(`${API_URL}/register`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(userData)

    });

    return await response.json();

}

async function loginUser(loginData) {

    const response = await fetch(`${API_URL}/login`, {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(loginData)

    });

    const data = await response.json();

    localStorage.setItem(
        "token",
        data.access_token
    );

    return data;

}

async function createTask(taskData) {

    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/tasks`, {

        method: "POST",

        headers: {

            "Content-Type": "application/json",

            "Authorization": `Bearer ${token}`

        },

        body: JSON.stringify(taskData)

    });

    return await response.json();

}

async function getTasks() {

    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/tasks`, {

        headers: {

            "Authorization": `Bearer ${token}`

        }

    });

    return await response.json();

}

async function deleteTask(id) {

    const token = localStorage.getItem("token");

    await fetch(`${API_URL}/tasks/${id}`, {

        method: "DELETE",

        headers: {

            "Authorization": `Bearer ${token}`

        }

    });

}

async function updateTask(id, taskData) {

    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/tasks/${id}`, {

        method: "PUT",

        headers: {

            "Content-Type": "application/json",

            "Authorization": `Bearer ${token}`

        },

        body: JSON.stringify(taskData)

    });

    return await response.json();

>>>>>>> 0ddbd6fa9ccf42d056803468a4922d3efeadc767
}