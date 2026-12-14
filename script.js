
function changeTheme() {

    const body = document.body;

    if (body.classList.contains("plum-theme")) {

        body.classList.remove("plum-theme");
        body.classList.add("blue-theme");

    } 
    else if (body.classList.contains("blue-theme")) {

        body.classList.remove("blue-theme");

    } 
    else {

        body.classList.add("plum-theme");

    }

}
