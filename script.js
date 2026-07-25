/* ==========================================
   Smooth Scroll Animations
========================================== */

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.15
});

sections.forEach(section=>{

    section.classList.add("hidden");
    observer.observe(section);

});


/* ==========================================
   Animate Skill Bars
========================================== */

const skills = document.querySelectorAll(".fill");

const skillObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const width = entry.target.classList[1];

            switch(width){

                case "w95":
                    entry.target.style.width="95%";
                    break;

                case "w90":
                    entry.target.style.width="90%";
                    break;

                case "w88":
                    entry.target.style.width="88%";
                    break;

                case "w80":
                    entry.target.style.width="80%";
                    break;

                case "w75":
                    entry.target.style.width="75%";
                    break;
            }

        }

    });

});

skills.forEach(skill=>{

    skill.style.width="0";
    skill.style.transition="1.5s";

    skillObserver.observe(skill);

});


/* ==========================================
   Active Navigation
========================================== */

const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-150;

        if(scrollY>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});


/* ==========================================
   Navbar Shadow
========================================== */

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>60){

        header.style.boxShadow="0 10px 30px rgba(0,0,0,.15)";

    }

    else{

        header.style.boxShadow="0 5px 20px rgba(0,0,0,.06)";

    }

});


/* ==========================================
   Typing Effect
========================================== */

const title=document.querySelector(".hero-left h2");

const text="Electronics & Telecommunication Engineer";

let i=0;

title.innerHTML="";

function typeWriter(){

    if(i<text.length){

        title.innerHTML+=text.charAt(i);

        i++;

        setTimeout(typeWriter,45);

    }

}

window.onload=typeWriter;


/* ==========================================
   Back To Top Button
========================================== */

const btn=document.createElement("button");

btn.innerHTML="↑";

btn.id="topButton";

document.body.appendChild(btn);

btn.onclick=()=>{

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

};

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        btn.style.opacity=1;
        btn.style.pointerEvents="all";

    }

    else{

        btn.style.opacity=0;
        btn.style.pointerEvents="none";

    }

});