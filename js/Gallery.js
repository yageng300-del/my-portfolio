/*AI Declaration begins: used for learning how text
wrap works to fix awkward single words on second 
line. Full conversation located at https://www.doubao.com/thread/xYZB5LprR3bUmrRsD */
document.addEventListener('DOMContentLoaded', () => {
  const mainImage = document.getElementById('main-image');
  if (!mainImage) return; 

  const title = document.getElementById('carousel-title');
  const desc = document.getElementById('image-desc');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const counter = document.getElementById('image-counter');
  const thumbnails = document.querySelectorAll('.thumbnail');
  const dotsContainer = document.getElementById('dots-container');

  let currentIndex = 0;
  const totalImages = thumbnails.length;

  const projectData = [
    { 
      title: "Sales Dashboard", 
      desc: "Interactive sales performance overview highlighting regional revenue trends and KPIs." 
    },
    { 
      title: "Web Wireframe Design", 
      desc: "Planning layout, typography, and color palettes before development to ensure optimal user experience." 
    },
    { 
      title: "Strategic Business Analysis", 
      desc: "Conducted a comprehensive SWOT analysis for a local business to evaluate internal strengths and external market threats, providing data-driven strategic recommendations." 
    },
    { 
      title: "Predictive Data Modeling", 
      desc: "Built a segmented linear regression model to analyze the correlation between temperature and electricity consumption, achieving a high R² accuracy of 0.970." 
    },
    { 
      title: "Financial Data Visualization", 
      desc: "Created an interactive bar chart to visualize daily transaction revenue, enabling clear identification of spending patterns and financial trends." 
    },
    { 
      title: "Relational Database Design", 
      desc: "Designed a normalized entity-relationship (ER) diagram modeling employee, dependent, and inspector data with primary and foreign key constraints." 
    }
  ];

  thumbnails.forEach((thumb, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      currentIndex = index;
      updateGallery();
    });
    dotsContainer.appendChild(dot);
  });
  function updateGallery() {
  
    thumbnails.forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));

    thumbnails[currentIndex].classList.add('active');
    document.querySelectorAll('.dot')[currentIndex].classList.add('active');

    mainImage.src = thumbnails[currentIndex].querySelector('img').src;
    title.textContent = projectData[currentIndex].title;
    desc.textContent = projectData[currentIndex].desc;
    counter.textContent = `${currentIndex + 1} / ${totalImages}`;
  }

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex === 0) ? totalImages - 1 : currentIndex - 1;
    updateGallery();
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex === totalImages - 1) ? 0 : currentIndex + 1;
    updateGallery();
  });

  thumbnails.forEach((thumb, index) => {
    thumb.addEventListener('click', () => {
      currentIndex = index;
      updateGallery();
    });
  });

  updateGallery();
});