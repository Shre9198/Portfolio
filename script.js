const navLinks = document.querySelectorAll('.nav-links a');
const logoLink = document.querySelector('.logo');
const sections = document.querySelectorAll('section');
const header = document.querySelector('header');
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('header nav')

menuIcon.addEventListener('click',() =>{
menuIcon.classList.toggle('bx-x');
navbar.classList.toggle('active');
})

const activePage = () => {
  const header = document.querySelector('header');
  const barsBox = document.querySelector('.bars-box');

  header.classList.remove('active');
  setTimeout(() => {
    header.classList.add('active');
  }, 1100);

  navLinks.forEach(link => {
    link.classList.remove('active');
  });

  barsBox.classList.remove('active');
  setTimeout(() => {
    barsBox.classList.add('active');
  }, 1100);

  sections.forEach(section => {
    section.classList.remove('active');
  });
  menuIcon.classList.remove('bx-x')
  navbar.classList.remove('active');
}

navLinks.forEach((link,idx) =>{
  link.addEventListener('click',() =>{
    if(!link.classList.contains('active')){
      activePage();

      link.classList.add('active');

      setTimeout(()=>{
       sections[idx].classList.add('active');
      },1100);
    }

  });

});
if(logoLink) {
  logoLink.addEventListener('click',() =>{
    if(!navLinks[0].classList.contains("active")){
      activePage();
      navLinks[0].classList.add('active');

      setTimeout(()=>{
         sections[0].classList.add('active');
        },1100);
    }
  });
}



const arrowRight = document.querySelector('.arrow-right');
const arrowLeft = document.querySelector('.arrow-left');
const imgSlide = document.querySelector('.img-slide');
const portfolioDetails = document.querySelectorAll('.portfolio-detail');

let index = 0;
// Jitne projects hain unki counting (0 se start)
const maxIndex = portfolioDetails.length - 1; 

const activePortfolio = () => {
  // Kyunki ek baar mein 2 images dikh rahi hain (50% width), 
  // toh humein 50% ke hisaab se slide karna hoga.
  // '1rem' gap/margin ko handle karne ke liye hai.
  imgSlide.style.transform = `translateX(calc(${index * -50}% - ${index * 1}rem))`;

  // Details ko change karne ke liye
  portfolioDetails.forEach(detail => detail.classList.remove('active'));
  portfolioDetails[index].classList.add("active");

  // Buttons ko disable/enable karne ke liye
  if (index === 0) {
    arrowLeft.classList.add("disabled");
  } else {
    arrowLeft.classList.remove("disabled");
  }

  if (index === maxIndex) {
    arrowRight.classList.add("disabled");
  } else {
    arrowRight.classList.remove("disabled");
  }
};

arrowRight.addEventListener('click', () => {
  if (index < maxIndex) {
    index++;
    activePortfolio();
  }
});

arrowLeft.addEventListener('click', () => {
  if (index > 0) {
    index--;
    activePortfolio();
  }
});