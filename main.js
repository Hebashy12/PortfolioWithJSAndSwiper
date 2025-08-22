const swiper = new Swiper(".mySwiper", {
    effect: "coverflow",
    grabCursor: false,
    coverflowEffect: {
        rotate: 50,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: true,
    },
    mousewheel: true,
    keyboard: true,
    on: {
        slideChange: function () {
            // Update active link when slide changes
            const activeIndex = this.activeIndex;
            document.querySelectorAll(".links li").forEach((li, index) => {
                if (index === activeIndex) {
                    li.classList.add("activeLink");
                } else {
                    li.classList.remove("activeLink");
                }
            });
        }
    }
});

function Navigate(index) {
    // Remove active class from all links
    document.querySelectorAll(".links li").forEach(li => {
        li.classList.remove("activeLink");
    });

    // Add active class to clicked link
    document.querySelectorAll(".links li")[index].classList.add("activeLink");

    // Slide to the selected section
    swiper.slideTo(index, 1000, true);
}

// Handle contact me buttons
document.querySelectorAll('button').forEach(button => {
    if (button.textContent.includes("Contact Me")) {
        button.addEventListener('click', function () {
            Navigate(5); // Contact section is index 5
        });
    }
});