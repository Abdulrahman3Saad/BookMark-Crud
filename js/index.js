// JS return Element Kolo(Element -> object attribute --> property)
var bookmarkNameInput = document.getElementById("bookmarkName");
var siteUrlInput = document.getElementById("siteUrl");
var closeIcon = document.getElementById("close");
var lightContainer = document.querySelector(".light-container");

var siteList = [];

if (localStorage.getItem("siteList") !== null) {
    siteList = JSON.parse(localStorage.getItem("siteList"));
    displayBookMark();
}

function createBookmark() {
    if (!(validationName() && validationUrl())) {
        lightContainer.classList.remove("d-none");

        return;
    }

    var site = {
        name: bookmarkNameInput.value,
        url: siteUrlInput.value.includes("https://")
            ? siteUrlInput.value
            : `https://${siteUrlInput.value}`,
    };

    siteList.push(site);
    localStorage.setItem("siteList", JSON.stringify(siteList));

    clearFormInput();
    displayBookMark();
}

function displayBookMark() {
    var box = ``;
    for (var i = 0; i < siteList.length; i++) {
        box += createRowsHtml(i);
    }

    document.getElementById("dataBookMark").innerHTML = box;
}

function deleteBookmark(index) {
    siteList.splice(index, 1);
    localStorage.setItem("siteList", JSON.stringify(siteList));
    displayBookMark();
}

function clearFormInput() {
    bookmarkNameInput.value = null;
    siteUrlInput.value = null;

    bookmarkNameInput.classList.remove("is-valid");
    siteUrlInput.classList.remove("is-valid");
}

function createRowsHtml(index) {
    return `
            <tr>
                    <td>${index + 1}</td>
                    <td>${siteList[index].name}</td>
                    <td><a href="${
                        siteList[index].url
                    }" target="_blank"><button class="btn btn-visit text-capitalize"><i class="fa-solid fa-eye  me-2"></i>visit</button></a></td>
                    <td><button onclick="deleteBookmark(${index})" class="btn btn-danger"><i class="fa-regular fa-trash-can me-1"></i>Delete</button></td>
            </tr>
        `;
}

function validationName() {
    var regexName = /^\w{3,}\s*[a-zA-Z_ ]*$/;

    if (regexName.test(bookmarkNameInput.value)) {
        bookmarkNameInput.classList.remove("is-invalid");
        bookmarkNameInput.classList.add("is-valid");
        return true;
    } else {
        bookmarkNameInput.classList.remove("is-valid");
        bookmarkNameInput.classList.add("is-invalid");
        return false;
    }
}

function validationUrl() {
    var regexUrl =
        /^(https?:\/\/(www\.){0,1})?[a-z0-9_]{3,}\.[a-z]{2,}([\/][\w-]*?)*(\.*\w)*$/gi;

    if (regexUrl.test(siteUrlInput.value)) {
        siteUrlInput.classList.remove("is-invalid");
        siteUrlInput.classList.add("is-valid");
        return true;
    } else {
        siteUrlInput.classList.remove("is-valid");
        siteUrlInput.classList.add("is-invalid");
        return false;
    }
}

closeIcon.addEventListener("click", function () {
    lightContainer.classList.add("d-none");
});

lightContainer.addEventListener("click", function (e) {
    if (e.target === lightContainer) {
        lightContainer.classList.add("d-none");
    }
    console.log(e);
});

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        lightContainer.classList.add("d-none");
    }
});
