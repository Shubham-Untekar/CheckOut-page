const text = document.querySelector(".ml12")

text.innerHTML = text.textContent.replace(/\S/g,
    "<span class='letter'>$&</span>"
)

const tl1 = gsap.timeline()

tl1.from(".ml12 .letter", {
   y:600,    
    x:-100,       
    opacity: 0,      
    duration: 2,     
    ease: "power4.out", 
    delay: 1,        
    stagger: 0.03   
});

tl1.from(".logo, .right, .nav, .card-img, .form-row,.btn, button, .back-btn, .price", {
   y:100,  
   x:-100,        
    opacity: 0,      
    duration: 1,     
    ease: "power4.out", 
    // delay: 1,        
    stagger: 0.2   
});