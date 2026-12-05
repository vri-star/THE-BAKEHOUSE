// Select the elements used on the pages
const menubutton = document.getElementById("menubutton");
const menulist = document.getElementById("menulist");
const themebutton = document.getElementById("themebutton");
const slideimage = document.getElementById("slideimage");
const slidecaption = document.getElementById("slidecaption");
const nextbutton = document.getElementById("nextbutton");
const prevbutton = document.getElementById("prevbutton");
const messagebox = document.getElementById("messagebox");
const counter = document.getElementById("counter");
const contactform = document.getElementById("contact-form");
const formnote = document.getElementById("formnote");

// Mobile menu: show or hide the links
menubutton.addEventListener("click", function () {
    menulist.classList.toggle("open");
});

 // Dark and light mode switch, remembered on every page
// When a page opens, check which mode was saved last time
if (localStorage.getItem("mode") === "dark") {
    document.body.classList.add("darkmode");
    themebutton.innerText = "Light mode";
}

themebutton.addEventListener("click", function () {
    document.body.classList.toggle("darkmode");
    if (document.body.classList.contains("darkmode")) {
        themebutton.innerText = "Light mode";
        localStorage.setItem("mode", "dark");
    } else {
        themebutton.innerText = "Dark mode";
        localStorage.setItem("mode", "light");
    }
});
// Image slider (home page only)
if (slideimage !== null) {
    const slides = [
        { src: "images/black-forest-cake.jpg", alt: "Black Forest Cake with cherries", name: "Black Forest Cake" },
        { src: "images/blueberry-cheesecake.jpg", alt: "Blueberry Cheesecake topped with berries", name: "Blueberry Cheesecake" },
        { src: "images/blueberry-slice.jpg", alt: "Slice of blueberry lime cheesecake", name: "Blueberry Cheesecake Slice" },
        { src: "images/choco-lava-cake.jpg", alt: "Choco Lava Cake with molten centre", name: "Choco Lava Cake" },
        { src: "images/biscoff-jar.jpg", alt: "Biscoff Cheesecake Jar", name: "Biscoff Cheesecake Jar" }
    ];
    let index = 0;

    function showSlide() {
        slideimage.setAttribute("src", slides[index].src);
        slideimage.setAttribute("alt", slides[index].alt);
        slidecaption.innerText = slides[index].name;
    }

    nextbutton.addEventListener("click", function () {
        index = (index + 1) % slides.length;
        showSlide();
    });

    prevbutton.addEventListener("click", function () {
        index = (index - 1 + slides.length) % slides.length;
        showSlide();
    });

    // Change the slide every 4 seconds
    setInterval(function () {
        index = (index + 1) % slides.length;
        showSlide();
    }, 4000);
}

// Contact form (contact page only)
if (contactform !== null) {
    // Count the message characters while typing
    messagebox.addEventListener("keydown", function () {
        setTimeout(function () {
            counter.innerText = messagebox.value.length + " / 100 characters";
        }, 0);
    });

    // The browser checks the required fields; this shows a note after sending
    contactform.addEventListener("submit", function () {
        formnote.innerText = "Thank you! Your email app will open to send the inquiry.";
    });
}
// Splash screen (home page only): fade out, then hide
const splash = document.getElementById("splash");
if (splash !== null) {
    setTimeout(function () {
        splash.classList.add("fade");
    }, 1500);
    setTimeout(function () {
        splash.classList.add("gone");
    }, 2100);
}

// Typewriter tagline (home page only)
const tagline = document.getElementById("tagline");
if (tagline !== null) {
    const fulltext = tagline.textContent;
    let letters = 0;
    tagline.textContent = "";
    // Start typing after the splash screen has gone
    setTimeout(function () {
        setInterval(function () {
            if (letters < fulltext.length) {
                letters++;
                tagline.textContent = fulltext.slice(0, letters);
            }
        }, 60);
    }, 2100);
}

// Category tabs (products page only), using event delegation
const tabbar = document.getElementById("tabbar");
if (tabbar !== null) {
    const categories = document.getElementsByClassName("category");
    tabbar.addEventListener("click", function (e) {
        const chosen = e.target.getAttribute("data-category");
        if (chosen === null) {
            return;
        }
        // Show the chosen category, hide the others
        for (const box of categories) {
            if (chosen === "all" || box.id === chosen) {
                box.classList.remove("hidden");
            } else {
                box.classList.add("hidden");
            }
        }
        // Mark the clicked tab as selected
        for (const tab of tabbar.children) {
            tab.classList.remove("selected");
        }
        e.target.classList.add("selected");
    });
}

// Cards fade in one after another
const revealitems = document.getElementsByClassName("reveal");
for (let i = 0; i < revealitems.length; i++) {
    setTimeout(function () {
        revealitems[i].classList.add("visible");
    }, 300 + i * 150);
}
// Tap a product card to show or hide its description (products page only)
if (tabbar !== null) {
    const productarea = tabbar.parentElement;
    productarea.addEventListener("click", function (e) {
        // Climb up from the clicked element until we reach the card
        let item = e.target;
        while (item !== productarea && !item.classList.contains("card")) {
            item = item.parentElement;
        }
        // Only toggle if a card was found
        if (item !== productarea) {
            item.classList.toggle("showdesc");
        }
    });
}