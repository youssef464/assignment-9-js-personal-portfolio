// scroll spy
var sections = document.querySelectorAll("section")
var links = document.querySelectorAll("nav a")
var nav = document.querySelector("nav")

function scrollSpy(){
     for (var i = 0; i < sections.length; i++) {
        if (scrollY >= (sections[i].offsetTop - nav.offsetHeight) && scrollY < (sections[i].offsetTop + sections[i].offsetHeight - nav.offsetHeight)) {

            for (var j = 0; j < links.length; j++) {
                links[j].classList.toggle("active", links[j].getAttribute("href") == `#${sections[i].getAttribute("id")}`)
            }
        }
    }
}
scrollSpy()
addEventListener("scroll", function () {
scrollSpy()
   
})

// dark-light theme
    var html=document.querySelector("html")
    var btn=document.getElementById("theme-toggle-button")
    if(localStorage.getItem("theme")=="light"){
html.classList.remove("dark")
    }
    btn.addEventListener('click',function(){

        html.classList.toggle("dark")
        if(html.classList.contains("dark")){
            localStorage.setItem("theme","dark")
        }
        else{
            localStorage.setItem("theme","light")
        }
    })

    // navs and tabs
    var btns=document.querySelectorAll(".portfolio-filter")
var items=document.querySelectorAll(".portfolio-item")
for(var i=0;i<btns.length;i++){
    btns[i].addEventListener("click",function(e){
       var clicked=e.currentTarget
    for(var j=0;j<btns.length;j++){
        btns[j].classList.remove("active","bg-linear-to-r","from-primary", "to-secondary" ,"text-white","hover:shadow-lg", "hover:shadow-primary/50")
        btns[j].classList.add("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300","hover:bg-slate-100", "dark:hover:bg-slate-700","border", "border-slate-300", "dark:border-slate-700")
        btns[j].setAttribute("aria-pressed","false")
    }
    clicked.classList.add("active","bg-linear-to-r","from-primary", "to-secondary" ,"text-white","hover:shadow-lg", "hover:shadow-primary/50")
    clicked.classList.remove("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300","hover:bg-slate-100", "dark:hover:bg-slate-700","border", "border-slate-300", "dark:border-slate-700")
    clicked.setAttribute("aria-pressed","true")
    for(var k=0;k<items.length;k++){
        if(clicked.getAttribute("data-filter")=="all"||clicked.getAttribute("data-filter")==items[k].getAttribute("data-category")){
            items[k].classList.remove("hidden")
        }
        else{
           items[k].classList.add("hidden")  
        }
    }
    })
}

// Carousel
 var carousel=document.getElementById('testimonials-carousel')
var cards= document.querySelectorAll('.testimonial-card')
var next= document.getElementById('next-testimonial')
var prev= document.getElementById('prev-testimonial')
var dots= document.querySelectorAll('.carousel-indicator')
var currentIndex = 0
function getVisibleCount(){
    var visibleCount
    if(innerWidth<640){
        visibleCount=1
    }
    else if(innerWidth>=640&&innerWidth<1240){
        visibleCount=2
    }
    else{
        visibleCount=3
    }
    return visibleCount
}

function getMaxIndex(){
    return cards.length-getVisibleCount()
}

function updateCarousel(){
    if(currentIndex>getMaxIndex()){
        currentIndex=getMaxIndex()
    }
    var distance=currentIndex*cards[0].offsetWidth
    carousel.style.transform = `translateX(${distance}px)`
    for(var i=0;dots.length;i++){
        if(i==currentIndex){
            dots[i].classList.add("bg-accent")
            dots[i].classList.remove("dark:bg-slate-600","bg-slate-400")
            dots[i].setAttribute('aria-selected', 'true')
        }
        else{
            dots[i].classList.remove("bg-accent")
            dots[i].classList.add("dark:bg-slate-600","bg-slate-400")
            dots[i].setAttribute('aria-selected', 'false')
        }
    }
}
next.addEventListener("click",function(){
    currentIndex++
    if(currentIndex>getMaxIndex()){
        currentIndex=0
    }
    updateCarousel()

})
prev.addEventListener("click",function(){
    if(currentIndex<=0){
        currentIndex=getMaxIndex()
    }
    else{
        currentIndex--
    }
    updateCarousel()
})

for(var i=0;i<dots.length;i++){
    dots[i].addEventListener("click",function(e){
        var clicked=e.currentTarget
      currentIndex= Number( clicked.getAttribute("data-index"))
      updateCarousel()
    })
}
addEventListener("resize",updateCarousel)

// Settings Sidebar
var gearBtn= document.getElementById('settings-toggle') 
 var sidebar= document.getElementById('settings-sidebar')
 var closeBtn= document.getElementById('close-settings')	
var resetBtn= document.getElementById('reset-settings')
var colorsGrid= document.getElementById('theme-colors-grid')
 var fontBtns= document.querySelectorAll('.font-option')
 var fontNames = ['alexandria', 'tajawal', 'cairo'];
var colors = [
  { name: "Purple Blue",   primary: '#6366f1', secondary: '#8b5cf6', accent: '#a855f7' },
  { name: "Pink Orange",     primary: '#ec4899', secondary: '#f97316', accent: '#fb923c' },
  { name: "Green Emareld",     primary: '#10b981', secondary: '#059669', accent: '#34d399' },
  { name: "Blue Cyan",  primary: '#3b82f6', secondary: '#06b6d4', accent: '#22d3ee' },
  { name: "Red Rose",     primary: '#ef4444', secondary: '#f43f5e', accent: '#fb7185' },
  { name: "Amber Orange",     primary: '#f59e0b', secondary: '#ea580c', accent: '#fbbf24' }
];
function isSidebarOpen() {
  return !sidebar.classList.contains('translate-x-full');
}

function openSidebar() {
  sidebar.classList.remove('translate-x-full');
  sidebar.setAttribute('aria-hidden', 'false');
  gearBtn.setAttribute('aria-expanded', 'true');
  gearBtn.style.right = '20rem';
}

function closeSidebar() {
  sidebar.classList.add('translate-x-full');
  sidebar.setAttribute('aria-hidden', 'true');
  gearBtn.setAttribute('aria-expanded', 'false');
  gearBtn.style.right = '0';
}

gearBtn.addEventListener('click', function () {
  if (isSidebarOpen()) {
    closeSidebar();
  } else {
    openSidebar();
  }
});

closeBtn.addEventListener('click', closeSidebar);

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    closeSidebar();
  }
});

document.addEventListener('click', function (event) {
  if (
    isSidebarOpen() &&
    !sidebar.contains(event.target) &&
    !gearBtn.contains(event.target)
  ) {
    closeSidebar();
  }
});

function applyFont(name) {
  for (var j = 0; j < fontNames.length; j++) {
    document.body.classList.remove('font-' + fontNames[j]);
  }
  document.body.classList.add('font-' + name);

  for (var k = 0; k < fontBtns.length; k++) {
    if (fontBtns[k].dataset.font === name) {
      fontBtns[k].classList.add('active');
      fontBtns[k].setAttribute('aria-checked', 'true');
    } else {
      fontBtns[k].classList.remove('active');
      fontBtns[k].setAttribute('aria-checked', 'false');
    }
  }
}

for (var i = 0; i < fontBtns.length; i++) {
  fontBtns[i].addEventListener('click', function (event) {
    var name = event.currentTarget.dataset.font;
    applyFont(name);
    localStorage.setItem('font', name);
  });
}

function markActiveColor(index) {
  var btns = document.querySelectorAll('.color-option');
  for (var j = 0; j < btns.length; j++) {
    if (Number(btns[j].dataset.index) === index) {
      btns[j].classList.add('active');
    } else {
      btns[j].classList.remove('active');
    }
  }
}

function applyColor(index) {
  var theme = colors[index];
  var root = document.documentElement;
  root.style.setProperty('--color-primary', theme.primary);
  root.style.setProperty('--color-secondary', theme.secondary);
  root.style.setProperty('--color-accent', theme.accent);
  markActiveColor(index);
}
for (var c = 0; c < colors.length; c++) {
  var btn = document.createElement('button');
  btn.classList.add('color-option');
  btn.setAttribute('type', 'button');
  btn.setAttribute('aria-label', colors[c].name);
  btn.dataset.index = c;
  btn.style.background =
    'linear-gradient(135deg, ' + colors[c].primary + ', ' + colors[c].accent + ')';

  btn.addEventListener('click', function (event) {
    var index = Number(event.currentTarget.dataset.index);
    applyColor(index);
    localStorage.setItem('themeIndex', index);
  });

  colorsGrid.appendChild(btn);
}
resetBtn.addEventListener('click', function () {
  var root = document.documentElement;
  root.style.removeProperty('--color-primary');
  root.style.removeProperty('--color-secondary');
  root.style.removeProperty('--color-accent');

  markActiveColor(0);
  applyFont('tajawal');

  localStorage.removeItem('font');
  localStorage.removeItem('themeIndex');
});

var savedFont = localStorage.getItem('font');
if (savedFont !== null) {
  applyFont(savedFont);
} else {
  applyFont('tajawal');
}

var savedIndex = localStorage.getItem('themeIndex');
if (savedIndex !== null && colors[Number(savedIndex)] !== undefined) {
  applyColor(Number(savedIndex));
} else {
  markActiveColor(0);
}

// scroll to top button
var SCROLL_LIMIT = 300;
var scrollBtn = document.getElementById('scroll-to-top');
function updateScrollButton() {
  var hide = window.scrollY <= SCROLL_LIMIT;
  scrollBtn.classList.toggle('opacity-0', hide);
  scrollBtn.classList.toggle('invisible', hide);
}

window.addEventListener('scroll', updateScrollButton);

scrollBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

updateScrollButton();