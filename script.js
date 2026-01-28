// Typing Animation
const texts = [
    'Full Stack Developer',
    'Web Designer',
    'UI/UX Enthusiast',
    'Problem Solver'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 100;
const deletingSpeed = 50;
const pauseTime = 2000;

function type() {
    const current = texts[textIndex];
    const typingElement = document.getElementById('typingText');

    if (isDeleting) {
        typingElement.textContent = current.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = current.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charIndex === current.length) {
        typeSpeed = pauseTime;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

// Start typing animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(type, 1000);

    // Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });

        // Navbar scroll effect
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
});

(function(){
  const data=[
  {
    title: "Landing Page Game",
    thumb: "assets/projects/sentinel.png",
    bg: "assets/projects/image.png",
    github: "https://github.com/username/project-1",
    figma: "https://figma.com/file/xxxxx"
  },
  {
    title: "UI Dashboard",
    thumb: "assets/projects/kittendog.png",
    bg: "assets/projects/kittendog.png",
    github: "https://github.com/username/project-2",
    figma: "https://figma.com/file/yyyyy"
  },
  {
    title: "UI Dashboard",
    thumb: "assets/projects/mycelengan.jpg",
    bg: "assets/projects/mycelengan.jpg",
    github: "https://github.com/username/project-2",
    figma: "https://figma.com/file/yyyyy"
  }
];


  const slider=document.getElementById("pfSlider");
  const bg=document.getElementById("portfolioBg");
  const touch=document.getElementById("pfTouch");

  let index=0;
  const clones=[...data,...data,...data];

  clones.forEach(item => {
  const c = document.createElement("div");
  c.className = "portfolio-card";

  // background besar
  c.dataset.bg = item.bg;

  // isi kartu
  c.innerHTML = `
    <img src="${item.thumb}">
    <span>${item.title}</span>
  `;

  slider.appendChild(c);
});


  const cards=[...document.querySelectorAll(".portfolio-card")];

  function update(){
  cards.forEach(c => c.classList.remove("active"));

  const center = index + data.length;
  cards[center].classList.add("active");

  slider.style.transform = `translateX(${-center * 284}px)`;

  // ✅ DEFINISIKAN DULU
  const active = data[index];

  // ✅ BARU PAKAI
  bg.style.backgroundImage = `url(${active.bg})`;

  document.getElementById("githubBtn").href = active.github;
  document.getElementById("figmaBtn").href = active.figma;

  document.getElementById("githubBtn").style.display =
    active.github ? "inline-flex" : "none";

  document.getElementById("figmaBtn").style.display =
    active.figma ? "inline-flex" : "none";
}

  document.getElementById("pfNext").onclick=()=>{
    index=(index+1)%data.length;update();
  };
  document.getElementById("pfPrev").onclick=()=>{
    index=(index-1+data.length)%data.length;update();
  };

  cards.forEach((card,i)=>{
    card.onclick=()=>{
      index=(i-data.length+data.length)%data.length;
      update();
    };
  });

  window.addEventListener("keydown",e=>{
    if(e.key==="ArrowRight"){index=(index+1)%data.length;update();}
    if(e.key==="ArrowLeft"){index=(index-1+data.length)%data.length;update();}
  });

  let sx=0,ex=0;
  touch.addEventListener("touchstart",e=>sx=e.touches[0].clientX);
  touch.addEventListener("touchmove",e=>ex=e.touches[0].clientX);
  touch.addEventListener("touchend",()=>{
    if(sx-ex>50) index=(index+1)%data.length;
    if(ex-sx>50) index=(index-1+data.length)%data.length;
    update();
  });

  update();
})();

