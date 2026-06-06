function generateProfile() {

    document.getElementById("pname").innerText =
        document.getElementById("name").value;

    document.getElementById("page").innerText =
        document.getElementById("age").value;

    document.getElementById("pcourse").innerText =
        document.getElementById("course").value;

    document.getElementById("pcollege").innerText =
        document.getElementById("college").value;

    document.getElementById("pemail").innerText =
        document.getElementById("email").value;
}