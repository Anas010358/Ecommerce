let scriptUrl = "https://script.google.com/macros/s/AKfycbyF6_qSkpWJmSDkZMbSNoVpHfXa9LzzyTalR_KJvcQSNRnbvmMIZJQ0xaut168S8A7A/exec";

let form = document.querySelector("#form-contact");


form.addEventListener("submit", (e) => {
    e.preventDefault()

    fetch(scriptUrl, {
        method: "POST",
        body: new FormData(form),
    })
    .then(response => {
        setTimeout(() => {
            localStorage.removeItem("cart")
            window.location.reload()
        }, 3000)
    })
    .catch((error) => console.error("error!", error.message))
})