/* =========================================================
   ALI ELLATHY PORTFOLIO
   ALL JAVASCRIPT
========================================================= */


/* =========================================================
   COURSE / CERTIFICATE DATA
========================================================= */

const courses = [

  {
    number: "01",

    title: "Scientific Research Training Program",

    provider:
      "Scientific Research Initiative · July 2026 — Present",

    description:
      "Scientific research methodology, research topic selection, literature review, academic writing, data analysis and research presentation.",

    certificate: ""
  },


  {
    number: "02",

    title: "Data Analyst 101",

    provider:
      "Simplilearn Skill Up × Microsoft · 2026",

    description:
      "Data Analysis, Data Cleaning, Data Visualization, Excel, SQL and Python.",

    certificate:
      "https://i.postimg.cc/brgVmF4K/Screenshot-2026-08-08-185846.png"
  },


  {
    number: "03",

    title: "Introduction to Data Science",

    provider:
      "Cisco Networking Academy · August 2026",

    description:
      "Learned the fundamentals of Data Science and Data Analytics, including the role of data in Artificial Intelligence and Machine Learning.",

    certificate: "https://i.postimg.cc/5ygKskDP/761364915-1054121303824937-729043436043752845-n.jpg"
  },


  {
    number: "04",

    title: "One Million Prompters",

    provider:
      "Dubai Future Foundation & Dubai Centre for AI · 2026",

    description:
      "Prompt Engineering for AI Systems.",

    certificate:
      "https://i.postimg.cc/2yG90Xgg/758588540-1049472200956514-1248252385936079927-n.jpg"
  },


  {
    number: "05",

    title: "Data Entry",

    provider:
      "Professional Training · 2026",

    description:
      "Data entry, data organization and digital productivity skills.",

    certificate:
      "https://i.postimg.cc/5ygKskDP/761364915-1054121303824937-729043436043752845-n.jpg"
  },


  {
    number: "06",

    title: "Data Analysis",

    provider:
      "Professional Training · 2026",

    description:
      "Data analysis, data organization, visualization and analytical thinking.",

    /*
      حط لينك شهادة Data Analysis هنا
    */

    certificate: 
     "https://i.postimg.cc/brgVmF4K/Screenshot-2026-08-08-185846.png"
  },


  {
    number: "07",

    title: "Microsoft Office",

    provider:
      "Microsoft · 2026",

    description:
      "Microsoft Word, Excel, PowerPoint and Outlook for document creation, data organization and professional presentations.",

    certificate: ""
  },


  {
    number: "08",

    title: "CV Writing & ATS Optimization",

    provider:
      "Career Development Workshop · 2026",

    description:
      "Creating ATS-friendly CVs, tailoring resumes for different opportunities and highlighting skills and achievements effectively.",

    certificate: ""
  }

];



/* =========================================================
   CREATE COURSE CARDS
========================================================= */

const coursesGrid =
  document.getElementById("coursesGrid");


function createCourseCards() {

  if (!coursesGrid) return;


  coursesGrid.innerHTML = "";


  courses.forEach((course) => {

    const card =
      document.createElement("div");


    card.className =
      "course-card certificate-card";


    /*
      لو فيه شهادة:
      الكارت يبقى clickable

      لو مفيش شهادة:
      الكارت مش clickable
    */

    if (course.certificate) {

      card.classList.add("has-certificate");

      card.setAttribute(
        "tabindex",
        "0"
      );

    } else {

      card.classList.add(
        "no-certificate"
      );

    }


    card.innerHTML = `

      <div class="course-top">

        <span>
          ${course.number}
        </span>

        <span class="certificate-icon">
          ${course.certificate ? "↗" : "—"}
        </span>

      </div>


      <h2>
        ${course.title}
      </h2>


      <h4>
        ${course.provider}
      </h4>


      <p>
        ${course.description}
      </p>


      <div class="certificate-label">

        ${
          course.certificate
            ? "VIEW CERTIFICATE ↗"
            : "CERTIFICATE SOON"
        }

      </div>

    `;


    /*
      Open certificate only
      if certificate exists
    */

    if (course.certificate) {

      card.addEventListener(
        "click",
        () => {

          openCertificate(
            course.certificate
          );

        }
      );


      /*
        Keyboard support
      */

      card.addEventListener(
        "keydown",
        (event) => {

          if (
            event.key === "Enter" ||
            event.key === " "
          ) {

            event.preventDefault();

            openCertificate(
              course.certificate
            );

          }

        }
      );

    }


    coursesGrid.appendChild(card);

  });

}


createCourseCards();



/* =========================================================
   CERTIFICATE MODAL
========================================================= */

const certificateModal =
  document.getElementById(
    "certificateModal"
  );


const certificateImage =
  document.getElementById(
    "certificateImage"
  );


const certificateClose =
  document.getElementById(
    "certificateClose"
  );



function openCertificate(imageUrl) {

  if (!imageUrl) return;


  certificateImage.src =
    imageUrl;


  certificateModal.classList.add(
    "active"
  );


  document.body.classList.add(
    "certificate-open"
  );

}



function closeCertificate() {

  certificateModal.classList.remove(
    "active"
  );


  document.body.classList.remove(
    "certificate-open"
  );


  setTimeout(() => {

    certificateImage.src = "";

  }, 300);

}



/* =========================================================
   CLOSE CERTIFICATE
========================================================= */


/* Close button */

if (certificateClose) {

  certificateClose.addEventListener(
    "click",
    (event) => {

      event.stopPropagation();

      closeCertificate();

    }
  );

}


/* Click outside image */

if (certificateModal) {

  certificateModal.addEventListener(
    "click",
    (event) => {

      if (
        event.target ===
        certificateModal
      ) {

        closeCertificate();

      }

    }
  );

}


/* ESC */

document.addEventListener(
  "keydown",
  (event) => {

    if (
      event.key === "Escape" &&
      certificateModal.classList.contains(
        "active"
      )
    ) {

      closeCertificate();

    }

  }
);



/* =========================================================
   MOBILE MENU
========================================================= */

const menuBtn =
  document.getElementById(
    "mobileMenuBtn"
  );


const closeBtn =
  document.getElementById(
    "mobileClose"
  );


const mobileMenu =
  document.getElementById(
    "mobileMenu"
  );


const mobileOverlay =
  document.getElementById(
    "mobileOverlay"
  );



function openMenu() {

  mobileMenu.classList.add(
    "active"
  );

  mobileOverlay.classList.add(
    "active"
  );

  document.body.classList.add(
    "menu-open"
  );

}



function closeMenu() {

  mobileMenu.classList.remove(
    "active"
  );

  mobileOverlay.classList.remove(
    "active"
  );

  document.body.classList.remove(
    "menu-open"
  );

}



/* Open menu */

if (menuBtn) {

  menuBtn.addEventListener(
    "click",
    openMenu
  );

}


/* Close menu */

if (closeBtn) {

  closeBtn.addEventListener(
    "click",
    closeMenu
  );

}


/* Overlay */

if (mobileOverlay) {

  mobileOverlay.addEventListener(
    "click",
    closeMenu
  );

}


/* Close after clicking link */

document
  .querySelectorAll(".mobile-links a")
  .forEach((link) => {

    link.addEventListener(
      "click",
      closeMenu
    );

  });



/* =========================================================
   PREVENT BODY SCROLL
========================================================= */

window.addEventListener(
  "keydown",
  (event) => {

    if (
      event.key === "Escape" &&
      mobileMenu.classList.contains(
        "active"
      )
    ) {

      closeMenu();

    }

  }
);