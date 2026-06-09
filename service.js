



function toggleDarkMode() {

    document.body.classList.toggle("dark-mode");

    const darkBtn = document.getElementById("darkBtn");

    if(document.body.classList.contains("dark-mode")){
        darkBtn.innerHTML = "☀️";
        localStorage.setItem("theme","dark");
    }else{
        darkBtn.innerHTML = "🌙";
        localStorage.setItem("theme","light");
    }
}



function toggleRTL() {

    const rtlBtn = document.getElementById("rtlBtn");

    if(document.documentElement.dir === "rtl"){

        document.documentElement.dir = "ltr";
        rtlBtn.innerHTML = "LTR";
        localStorage.setItem("direction","ltr");

    }else{

        document.documentElement.dir = "rtl";
        rtlBtn.innerHTML = "RTL";
        localStorage.setItem("direction","rtl");

    }
}


window.onload = function() {

    // Dark Mode
    const savedTheme = localStorage.getItem("theme");

    if(savedTheme === "dark"){
        document.body.classList.add("dark-mode");
        document.getElementById("darkBtn").innerHTML = "☀️";
    }

    // RTL Mode
    const savedDirection = localStorage.getItem("direction");

    if(savedDirection === "rtl"){
        document.documentElement.dir = "rtl";
        document.getElementById("rtlBtn").innerHTML = "RTL";
    }
};
