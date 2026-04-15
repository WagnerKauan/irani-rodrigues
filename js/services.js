const services = [
  {
    title: "Massagem Relaxante",
    description: "Alivie o estresse acumulado e promova uma sensação imediata de leveza e paz mental.",
    duration: "60",
    price: "120",
    image: "assets/images/relaxante.webp",
    alt: "close nas mãos realizando uma massagem terapêutica com óleos aromáticos em ambiente com luz baixa"
  },
  {
    title: "Pedras Quentes",
    description: "Harmonize sua energia vital através do calor terapêutico que penetra profundamente nos tecidos.",
    duration: "70",
    price: "180",
    image: "assets/images/pedrasQuentes.webp",
    alt: "sessão de terapia com pedras quentes posicionadas ao longo das costas"
  },
  {
    title: "Drenagem Linfática",
    description: "Estimule a circulação, elimine toxinas e reduza o inchaço com movimentos suaves e rítmicos.",
    duration: "60",
    price: "160",
    image: "assets/images/Linfatica.webp",
    alt: "terapeuta realizando drenagem linfática no corpo"
  },
  {
    title: "Reiki",
    description: "Terapia energética natural para redução de estresse e relaxamento que promove a cura multissistêmica.",
    duration: "30",
    price: "90",
    image: "assets/images/reiki.webp",
    alt: "sessão de reiki com mãos posicionadas para transferência de energia"
  },
  {
    title: "Massagem Chinesa (Tui Na)",
    description: "Técnica da medicina chinesa focada em pontos de energia e alongamento para equilíbrio do corpo.",
    duration: "60",
    price: "140",
    image: "assets/images/tuina.webp",
    alt: "massagem tradicional chinesa tui na focada em pontos de pressão"
  },
  {
    title: "Massagem Terapêutica",
    description: "Tratamento direcionado para dores musculares e tensões específicas do corpo.",
    duration: "50",
    price: "150",
    image: "assets/images/terapeutica.webp",
    alt: "massagem terapêutica aplicada para alívio de dores musculares"
  },
  {
    title: "Massagem Asiática",
    description: "Combinação de técnicas orientais com foco terapêutico e equilíbrio energético.",
    duration: "60",
    price: "135",
    image: "assets/images/asian.webp",
    alt: "massagem asiática com técnicas orientais em ambiente relaxante"
  },
  {
    title: "Costas & Coluna",
    description: "Foco na região dorsal para aliviar dores, tensões e melhorar a postura.",
    duration: "40",
    price: "100",
    image: "assets/images/massagemCostas.webp",
    alt: "massagem focada na região das costas e coluna"
  },
  {
    title: "Massagem Modeladora",
    description: "Técnica estética que auxilia na definição corporal e melhora da circulação.",
    duration: "45",
    price: "130",
    image: "assets/images/modeladora.webp",
    alt: "massagem modeladora com foco na definição corporal"
  },
  {
    title: "Massagem Ayurveda",
    description: "Técnica indiana com uso de óleos para promover equilíbrio físico, mental e energético.",
    duration: "60",
    price: "150",
    image: "assets/images/ayurvedic.webp",
    alt: "massagem ayurvédica com aplicação de óleos terapêuticos"
  }
];

let itemsShown = 0;
const INITIAL_LOAD = 3;
const INCREMENT = 3;

function createCardHTML(service) {
  const message = `Olá! Vim pelo site e quero agendar a sessão de ${service.title}.`;
  const encodedMessage = encodeURIComponent(message);

  const url = `https://wa.me/5511995964024?text=${encodedMessage}`;

  return `
    <div class="fade-in service-card flex flex-col bg-surface-container-lowest rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-full">
  
  <!-- IMAGEM -->
  <div class="w-full aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/9] overflow-hidden">
    <img 
      class="w-full h-full object-cover"
      alt="${service.alt}" 
      src="${service.image}" 
    />
  </div>

  <!-- CONTEÚDO -->
  <div class="p-4 sm:p-6 flex flex-col flex-grow">
    
    <h3 class="headline-font text-lg sm:text-xl md:text-2xl font-bold text-on-surface mb-2 sm:mb-3">
      ${service.title}
    </h3>

    <p class="text-on-surface-variant font-body text-sm sm:text-base mb-4 sm:mb-6 line-clamp-3">
      ${service.description}
    </p>

    <div class="mt-auto space-y-4">

      <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 text-sm font-medium border-t border-outline-variant/20 pt-4">
        
        <div class="flex items-center gap-2 text-on-surface-variant">
          <span class="material-symbols-outlined text-primary text-xl">schedule</span>
          <span>Duração: ${service.duration} min</span>
        </div>

        <div class="text-primary font-bold text-lg sm:text-xl">
          R$ ${service.price}
        </div>
      </div>

      <a 
        class="w-full block cursor-pointer bg-primary text-on-primary py-3 sm:py-4 rounded-full font-bold hover:bg-primary-dim transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
        href="${url}"
        target="_blank"
      >
        Agendar
      </a>

    </div>
  </div>
</div>
  `;
}

function handleLoadMore() {
  const container = document.getElementById('services-grid');
  const loadMoreBtn = document.getElementById('load-more-btn');

  if (!container || !loadMoreBtn) return;

  const spans = loadMoreBtn.querySelectorAll('span');
  const btnText = spans[0];
  const btnIcon = spans.length > 1 ? spans[1] : null;

  if (itemsShown >= services.length) {
    // Collapse to initial state
    itemsShown = Math.min(INITIAL_LOAD, services.length);

    container.innerHTML = '';
    for (let i = 0; i < itemsShown; i++) {
      container.insertAdjacentHTML('beforeend', createCardHTML(services[i]));
    }

    if (btnText) btnText.textContent = "Ver mais serviços";
    if (btnIcon) btnIcon.textContent = "expand_more";

    // Optional: Smooth scroll up to the services section so user sees the collapsed state
    requestAnimationFrame(() => {
      document.getElementById('services').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  } else {
    // Load next set
    const end = Math.min(itemsShown + INCREMENT, services.length);
    for (let i = itemsShown; i < end; i++) {
      container.insertAdjacentHTML('beforeend', createCardHTML(services[i]));
    }
    itemsShown = end;

    // Check if we hit the end
    if (itemsShown >= services.length) {
      if (btnText) btnText.textContent = "Ver menos";
      if (btnIcon) btnIcon.textContent = "expand_less";
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('services-grid');
  if (container) {
    itemsShown = Math.min(INITIAL_LOAD, services.length);
    for (let i = 0; i < itemsShown; i++) {
      container.insertAdjacentHTML('beforeend', createCardHTML(services[i]));
    }
  }

  const loadMoreBtn = document.getElementById('load-more-btn');
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', handleLoadMore);
  }

  // Toggle Logic Services/Terapias
  const tabMassoterapia = document.getElementById('tab-massoterapia');
  const tabTerapias = document.getElementById('tab-terapias');
  const btnBack = document.getElementById('btn-back-to-massoterapia');

  const loadMoreContainer = document.getElementById('services-load-more-container');
  const terapiasMessage = document.getElementById('terapias-message');

  const activeTabClasses = ['bg-primary', 'text-on-primary', 'shadow-md'];
  const inactiveTabClasses = ['text-on-surface-variant', 'hover:text-on-surface', 'hover:bg-surface-container-highest'];

  function switchToMassoterapia() {
    if (!tabMassoterapia || !tabTerapias) return;

    tabMassoterapia.classList.add(...activeTabClasses);
    tabMassoterapia.classList.remove(...inactiveTabClasses);

    tabTerapias.classList.remove(...activeTabClasses);
    tabTerapias.classList.add(...inactiveTabClasses);

    if (container) {
      container.style.display = ''; // Restore grid visibility
    }
    if (loadMoreContainer) {
      loadMoreContainer.style.display = ''; // Restore button visibility
    }
    if (terapiasMessage) {
      terapiasMessage.classList.add('hidden');
      terapiasMessage.classList.remove('flex', 'fade-in');
    }
  }

  function switchToTerapias() {
    if (!tabMassoterapia || !tabTerapias) return;

    tabTerapias.classList.add(...activeTabClasses);
    tabTerapias.classList.remove(...inactiveTabClasses);

    tabMassoterapia.classList.remove(...activeTabClasses);
    tabMassoterapia.classList.add(...inactiveTabClasses);

    if (container) {
      container.style.display = 'none'; // Hide grid
    }
    if (loadMoreContainer) {
      loadMoreContainer.style.display = 'none'; // Hide load more container
    }
    if (terapiasMessage) {
      terapiasMessage.classList.remove('hidden');
      terapiasMessage.classList.add('flex', 'fade-in');
    }
  }

  if (tabMassoterapia) tabMassoterapia.addEventListener('click', switchToMassoterapia);
  if (tabTerapias) tabTerapias.addEventListener('click', switchToTerapias);
  if (btnBack) btnBack.addEventListener('click', switchToMassoterapia);
});
