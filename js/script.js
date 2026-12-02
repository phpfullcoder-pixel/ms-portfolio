const projects = [
  { name:"New Optics", slug:"newoptics", url:"http://newoptics.be/", category:"Business Website", industry:"Optics and eyewear", description:"A local optics and eyewear website serving Keerbergen.", platform:"WordPress", stack:["WordPress","Responsive Web Design"], tags:["wordpress","business"], overview:"A business website for New Optics, presenting optical services and local store information.", design:"The homepage uses clear navigation and customer-focused sections for an approachable optical retail presence.", development:"The website is identified as WordPress from verifiable source markers." },
  { name:"Ookii", slug:"ookii", url:"https://ookii.eu/", category:"Corporate Website", industry:"Food and beverage", description:"A European brand website for Japan's popular OOKII drink.", platform:"WordPress", stack:["WordPress","Responsive Web Design"], tags:["wordpress","corporate","business"], overview:"A brand-focused website introducing OOKII and its product offering.", design:"The live homepage presents a branded visual layout with product and company information.", development:"The website is identified as WordPress from verifiable source markers." },
  { name:"Cassari", slug:"cassari", url:"https://cassari.be/", category:"Business Website", industry:"Bespoke menswear", description:"A tailored menswear website for a Mechelen-based studio.", platform:"WordPress", stack:["WordPress","Responsive Web Design"], tags:["wordpress","business"], overview:"A professional website for Cassari, a menswear specialist offering made-to-measure clothing.", design:"The visible homepage emphasizes premium tailoring, brand presentation and service information.", development:"The website is identified as WordPress from verifiable source markers." },
  { name:"Franc Sarabia", slug:"francsarabia", url:"https://francsarabia.com/", category:"Corporate Website", industry:"Bridal and occasion fashion", description:"An international fashion website for bridal and occasion wear.", platform:"WordPress", stack:["WordPress","Responsive Web Design"], tags:["wordpress","corporate","ecommerce"], overview:"A fashion website presenting bridal, party and formal wear collections.", design:"The live site presents a fashion-led brand and collection structure.", development:"The website is identified as WordPress from verifiable source markers." },
  { name:"Harmony Fashion", slug:"harmonyfashion", url:"https://harmonyfashion.be/", category:"eCommerce", industry:"Fashion wholesale", description:"A fashion and spiritual accessories wholesale store.", platform:"PrestaShop", stack:["PrestaShop","eCommerce","Responsive Web Design"], tags:["prestashop","ecommerce","business"], overview:"An online fashion wholesale website offering clothing and accessories.", design:"The website presents a retail catalogue with category-led shopping navigation.", development:"PrestaShop store development and responsive storefront work." },
  { name:"Landhuis Isamar", slug:"landhuis-isamar", url:"https://www.landhuis-isamar.be/", category:"Business Website", industry:"Holiday accommodation", description:"A holiday rental website for a guesthouse in the Ardennes.", platform:"WordPress", stack:["WordPress","Responsive Web Design"], tags:["wordpress","business"], overview:"A booking and property presentation website for holiday accommodation.", design:"The live homepage communicates the property, location and accommodation offering.", development:"The website is identified as WordPress from verifiable source markers." },
  { name:"CHM Store", slug:"chmstore", url:"https://chmstore.com/", category:"eCommerce", industry:"Fashion and apparel", description:"A fashion commerce website featuring women's outfits.", platform:"WordPress", stack:["WordPress","eCommerce","Responsive Web Design"], tags:["wordpress","ecommerce"], overview:"An online store presenting fashion collections and outfits.", design:"The storefront uses product-led categories and visual fashion presentation.", development:"The website is identified as WordPress from verifiable source markers." },
  { name:"Collection AA", slug:"collectionaa", url:"https://collectionaa.com/", category:"eCommerce", industry:"Fashion retail", description:"A multi-category women's, men's and children's fashion store.", platform:"WordPress", stack:["WordPress","eCommerce","Responsive Web Design"], tags:["wordpress","ecommerce"], overview:"A fashion retail website for women's, men's and children's collections.", design:"The homepage presents a product-oriented fashion catalogue.", development:"The website is identified as WordPress from verifiable source markers." },
  { name:"Universal Softech", slug:"universalsoftech", url:"https://universalsoftech.com/", category:"Corporate Website", industry:"Software development", description:"A corporate website for custom software, AI and cloud services.", platform:"", stack:["Corporate Website","Responsive Web Design"], tags:["corporate","business"], overview:"A company website presenting software, AI and cloud development services.", design:"The homepage uses structured service content and corporate visual hierarchy.", development:"A specific CMS or platform could not be verified reliably." },
  { name:"Tuinrama", slug:"tuinrama", url:"https://tuinrama.be/", category:"eCommerce", industry:"Garden machinery and outdoor products", description:"An online destination for garden equipment, furniture and barbecues.", platform:"PrestaShop", stack:["PrestaShop","eCommerce","Responsive Web Design"], tags:["prestashop","ecommerce","business"], overview:"A retail website for garden machinery, outdoor furniture and barbecue products.", design:"The homepage presents product categories for garden and outdoor equipment.", development:"PrestaShop store development and responsive storefront work." },
  { name:"RVB", slug:"rvb", url:"https://rvb.be/", category:"Corporate Website", industry:"Premium sanitary fittings", description:"A Belgian manufacturer's premium tapware website.", platform:"WordPress", stack:["WordPress","Responsive Web Design"], tags:["wordpress","corporate","business"], overview:"A corporate website for premium Belgian tapware since 1935.", design:"The live website presents the RVB brand and product range with a premium identity.", development:"The website is identified as WordPress from verifiable source markers." },
  { name:"Krypto Revolution", slug:"kryptorevolution", url:"https://kryptorevolution.de/", category:"Corporate Website", industry:"Cryptocurrency", description:"A German cryptocurrency education and information website.", platform:"", stack:["Corporate Website","Responsive Web Design"], tags:["corporate","business"], overview:"A digital publication and information website focused on cryptocurrency topics.", design:"The website presents crypto-related content and information in a structured layout.", development:"A specific CMS or platform could not be verified reliably." },
  { name:"Crypto News Flash", slug:"crypto-news-flash", url:"https://www.crypto-news-flash.com/", category:"News Website", industry:"Digital assets and blockchain", description:"A news publication covering Bitcoin, blockchain and markets.", platform:"WordPress", stack:["WordPress","Responsive Web Design"], tags:["wordpress","corporate"], overview:"A news and insights website covering cryptocurrency and blockchain markets.", design:"The homepage is organized for frequent publishing, headlines and category browsing.", development:"The website is identified as WordPress from verifiable source markers." },
  { name:"Villa Granada", slug:"villa-granada", url:"https://villa-granada.com/", category:"Business Website", industry:"Hospitality", description:"A villa presentation and visitor information website.", platform:"WordPress", stack:["WordPress","Responsive Web Design"], tags:["wordpress","business"], overview:"A hospitality website presenting a villa and visitor information.", design:"The homepage communicates the accommodation and destination through clear visual sections.", development:"The website is identified as WordPress from verifiable source markers." },
  { name:"Catsit", slug:"catsit", url:"https://catsit.be/", category:"Business Website", industry:"Pet care", description:"A Belgian cat-sitting service website.", platform:"WordPress", stack:["WordPress","Responsive Web Design"], tags:["wordpress","business"], overview:"A service website for professional cat-sitting information and enquiries.", design:"The homepage presents the service in a friendly, clear and location-focused format.", development:"The website is identified as WordPress from verifiable source markers." },
  { name:"Apartamentos Casa Miguel", slug:"apartamentos-casa-miguel", url:"https://apartamentoscasamiguel.com/", category:"Business Website", industry:"Holiday apartments", description:"A tourist apartment website in Andújar, Spain.", platform:"WordPress", stack:["WordPress","Responsive Web Design"], tags:["wordpress","business"], overview:"A hospitality website presenting tourist apartments and accommodation information.", design:"The homepage is structured around property information and visitor requirements.", development:"The website is identified as WordPress from verifiable source markers." },
  { name:"Arborworx", slug:"arborworx", url:"https://arborworx.be/", category:"Business Website", industry:"Arboriculture", description:"A Belgian tree-care service website.", platform:"WordPress", stack:["WordPress","Responsive Web Design"], tags:["wordpress","business"], overview:"A service website for pruning, felling and professional tree care.", design:"The homepage presents services, service areas and enquiry-focused content.", development:"The website is identified as WordPress from verifiable source markers." },
  { name:"Le Comptoir", slug:"lecomptoir", url:"https://lecomptoir.tn/", category:"eCommerce", industry:"Retail", description:"An online retail and commerce website in Tunisia.", platform:"WordPress", stack:["WordPress","eCommerce","Responsive Web Design"], tags:["wordpress","ecommerce","business"], overview:"A retail website presenting products and online shopping information.", design:"The live homepage follows a catalogue-led retail structure.", development:"The website is identified as WordPress from verifiable source markers." },
  { name:"Huishoudhulp Vlaanderen", slug:"huishoudhulpvlaanderen", url:"https://huishoudhulpvlaanderen.be/", category:"Business Website", industry:"Domestic services", description:"A Flemish household-help service website.", platform:"WordPress", stack:["WordPress","Responsive Web Design"], tags:["wordpress","business"], overview:"A service website for household-help information and customer enquiries.", design:"The homepage presents service information in a clear, accessible format.", development:"The website is identified as WordPress from verifiable source markers." },
  { name:"Janssen Track", slug:"janssentrack", url:"https://www.janssentrack.be/", category:"eCommerce", industry:"Machinery components", description:"A specialist website for undercarriage parts and rubber tracks.", platform:"", stack:["eCommerce","Responsive Web Design"], tags:["ecommerce","business"], overview:"A product and parts website for tracked machinery components.", design:"The homepage presents product categories for machinery and equipment operators.", development:"A specific CMS or platform could not be verified reliably." },
  { name:"Muebles Muare", slug:"mueblesmuare", url:"https://mueblesmuare.com/", category:"eCommerce", industry:"Furniture", description:"A furniture retail website with a contemporary catalogue.", platform:"WordPress", stack:["WordPress","eCommerce","Responsive Web Design"], tags:["wordpress","ecommerce","business"], overview:"A furniture website presenting residential interior products.", design:"The live brand uses visual product presentation and category-led navigation.", development:"The website is identified as WordPress from verifiable source markers." },
  { name:"Natural Waxing", slug:"naturalwaxing", url:"https://naturalwaxing.co.uk/", category:"Corporate Website", industry:"Beauty and wellness", description:"A UK beauty website based around natural sugar waxing.", platform:"", stack:["Business Website","Responsive Web Design"], tags:["corporate","business"], overview:"A service and brand website for natural waxing products and treatments.", design:"The homepage communicates the brand, services and customer information.", development:"A specific CMS or platform could not be verified reliably." },
  { name:"Priority Europe", slug:"priorityeurope", url:"https://www.priorityeurope.com/", category:"Corporate Website", industry:"Corporate services", description:"A European corporate website for Priority Europe.", platform:"", stack:["Corporate Website","Responsive Web Design"], tags:["corporate","business"], overview:"A corporate website presenting the company's European business profile.", design:"The homepage uses a structured corporate presentation for services and company information.", development:"A specific CMS or platform could not be verified reliably." },
  { name:"Residentie Kerkebergen", slug:"residentiekerkebergen", url:"https://www.residentiekerkebergen.be/", category:"Business Website", industry:"Residential property", description:"A website presenting BEN apartments in Keerbergen.", platform:"WordPress", stack:["WordPress","Responsive Web Design"], tags:["wordpress","business"], overview:"A property presentation website for residential apartments in Keerbergen.", design:"The homepage communicates project location, property details and residential information.", development:"The website is identified as WordPress from verifiable source markers." },
  { name:"Shopping En Ligne DR", slug:"shoppingenlignedr", url:"https://shoppingenlignedr.com/", category:"eCommerce", industry:"Fashion retail", description:"An online fashion store operated under D&R Style.", platform:"WordPress", stack:["WordPress","eCommerce","Responsive Web Design"], tags:["wordpress","ecommerce"], overview:"An online fashion retail website presenting D&R Style collections.", design:"The storefront is organized around products and fashion shopping navigation.", development:"The website is identified as WordPress from verifiable source markers." },
  { name:"Android", slug:"android", url:"https://android.be/", category:"Corporate Website", industry:"Creative agency", description:"A creative agency website with an allround digital offering.", platform:"WordPress", stack:["WordPress","Responsive Web Design"], tags:["wordpress","corporate","business"], overview:"A creative bureau website presenting agency services and brand work.", design:"The live homepage uses a distinctive editorial identity for the creative agency.", development:"The website is identified as WordPress from verifiable source markers." },
  { name:"Balaq", slug:"balaq", url:"https://balaq.es/", category:"Business Website", industry:"Real estate", description:"A Spanish property website for prime new-build homes.", platform:"", stack:["Business Website","Responsive Web Design"], tags:["business","corporate"], overview:"A real-estate website presenting new-build residential developments in Madrid and Pozuelo.", design:"The homepage presents property locations and project information with a premium visual approach.", development:"A specific CMS or platform could not be verified reliably." },
  { name:"Bajaao", slug:"bajaao", url:"https://www.bajaao.com/", category:"eCommerce", industry:"Musical instruments and audio equipment", description:"An online store for musical instruments, pro audio and studio equipment.", platform:"Shopify", stack:["Shopify","eCommerce","Responsive Web Design"], tags:["shopify","ecommerce"], overview:"An eCommerce store offering musical instruments, recording equipment and professional audio products.", design:"The storefront gives shoppers access to product categories, brands and equipment for music and audio production.", development:"Shopify store development and responsive storefront work." },
  { name:"Aster Advice", slug:"asteradvice", url:"https://www.asteradvice.com/", category:"eCommerce", industry:"Advice and services", description:"A Shopify website for Aster Advice.", platform:"Shopify", stack:["Shopify","eCommerce","Responsive Web Design"], tags:["shopify","ecommerce"], overview:"A Shopify website presenting Aster Advice's online offering.", design:"The storefront presents the brand and its offering through a responsive shopping experience.", development:"Shopify store development and responsive storefront work." },
  { name:"Optica Africa", slug:"optica-africa", url:"https://optica.africa/", category:"eCommerce", industry:"Optical and eyewear retail", description:"An online eyewear store serving customers in Africa.", platform:"Shopify", stack:["Shopify","eCommerce","Responsive Web Design"], tags:["shopify","ecommerce"], overview:"An online store for optical products and eyewear.", design:"The storefront organizes eyewear products for online discovery and shopping.", development:"Shopify store development and responsive storefront work." }
];

const grid = document.querySelector("#project-grid");
const modal = document.querySelector("#project-modal");
const modalContent = document.querySelector("#modal-content");
let lastFocusedElement = null;

function hasScreenshot(project) {
  return true;
}

function projectScreenshot(project) {
  const refreshVersion = project.slug === "kryptorevolution" ? "?v=2" : "";
  return `assets/projects/${project.slug}.webp${refreshVersion}`;
}

function projectCard(project, index) {
  const featured = index < 6 ? " featured" : "";
  const preview = hasScreenshot(project)
    ? `<img src="${projectScreenshot(project)}" alt="${project.name} homepage website preview" width="1440" height="900" loading="${index < 3 ? "eager" : "lazy"}">`
    : `<div class="missing-preview"><div><span>Screenshot pending</span>${project.name}</div></div>`;

  return `
    <article class="project-card${featured}" data-tags="${project.tags.join(" ")}">
      <div class="project-preview">
        ${preview}
        <div class="project-overlay"><a href="${project.url}" target="_blank" rel="noopener noreferrer" aria-label="Open ${project.name} live website">↗</a></div>
      </div>
      <div class="project-info">
        <div>
          <h3>${project.name}</h3>
          <p>${project.category}${project.platform ? ` / ${project.platform}` : ""}</p>
        </div>
        <div class="project-actions">
          <button type="button" data-project="${project.slug}" aria-label="View ${project.name} details">View Details</button>
          <a href="${project.url}" target="_blank" rel="noopener noreferrer" aria-label="View ${project.name} live website">Live ↗</a>
        </div>
      </div>
    </article>`;
}

function renderProjects(filter = "all") {
  const filtered = filter === "all"
    ? projects
    : projects.filter(project => project.tags.includes(filter));
  grid.innerHTML = filtered.map(projectCard).join("");
  document.querySelector("#project-count").textContent = filtered.length;
  bindProjectDetails();
  observeReveal();
}

function bindProjectDetails() {
  document.querySelectorAll("[data-project]").forEach(button => {
    button.addEventListener("click", () => openProject(button.dataset.project, button));
  });
}

function openProject(slug, trigger) {
  const project = projects.find(item => item.slug === slug);
  if (!project) return;
  lastFocusedElement = trigger;
  const preview = hasScreenshot(project)
    ? `<img src="${projectScreenshot(project)}" alt="${project.name} live homepage preview" width="1440" height="900">`
    : `<div class="missing-preview"><div><span>Screenshot pending</span>Actual preview unavailable</div></div>`;

  modalContent.innerHTML = `
    <div class="modal-preview">${preview}</div>
    <div class="modal-body">
      <p class="modal-category">${project.category}</p>
      <h2 id="modal-title">${project.name}</h2>
      <div class="modal-grid">
        <div><h3>Industry</h3><p>${project.industry}</p><h3>Project Overview</h3><p>${project.overview}</p></div>
        <div><h3>Design Overview</h3><p>${project.design}</p><h3>Development Overview</h3><p>${project.development}</p></div>
      </div>
      <h3>Technology Stack</h3>
      <div class="modal-stack">${project.stack.map(item => `<span>${item}</span>`).join("")}</div>
      <div style="margin-top:28px"><a class="button button-primary" href="${project.url}" target="_blank" rel="noopener noreferrer">View Live Website <span aria-hidden="true">↗</span></a></div>
    </div>`;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-close").focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  if (lastFocusedElement) lastFocusedElement.focus();
}

document.querySelectorAll("[data-close-modal]").forEach(element => element.addEventListener("click", closeModal));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modal.hidden) closeModal();
});

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderProjects(button.dataset.filter);
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.classList.toggle("open");
  navLinks.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  menuToggle.classList.remove("open");
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const header = document.querySelector(".site-header");
const backToTop = document.querySelector(".back-to-top");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
  backToTop.classList.toggle("visible", window.scrollY > 700);
}, { passive:true });
backToTop.addEventListener("click", () => window.scrollTo({ top:0, behavior:"smooth" }));

const sectionLinks = [...document.querySelectorAll(".nav-links a[href^='#']")];
const observedSections = [...document.querySelectorAll("main section[id]")];
const heroVisual = document.querySelector(".hero-visual");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (heroVisual && !prefersReducedMotion.matches && window.matchMedia("(pointer: fine)").matches) {
  heroVisual.addEventListener("pointermove", event => {
    const bounds = heroVisual.getBoundingClientRect();
    const pointerX = (event.clientX - bounds.left) / bounds.width - .5;
    const pointerY = (event.clientY - bounds.top) / bounds.height - .5;
    heroVisual.style.setProperty("--hero-rotate-x", `${-pointerY * 7}deg`);
    heroVisual.style.setProperty("--hero-rotate-y", `${pointerX * 9}deg`);
  }, { passive:true });
  heroVisual.addEventListener("pointerleave", () => {
    heroVisual.style.setProperty("--hero-rotate-x", "0deg");
    heroVisual.style.setProperty("--hero-rotate-y", "0deg");
  });
}

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      sectionLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin:"-35% 0px -55%", threshold:0 });
observedSections.forEach(section => navObserver.observe(section));

function observeReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold:.12 });
  document.querySelectorAll(".reveal:not(.visible)").forEach(element => observer.observe(element));
}

renderProjects();
