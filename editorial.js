(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const stages = [...document.querySelectorAll('.stage')];
  const rows = [...document.querySelectorAll('.notes li')];
  const clamp = value => Math.max(0, Math.min(1, value));
  let lastRow = -1;
  let scheduled = false;

  function draw() {
    scheduled = false;
    if (motion.matches) return;
    const height = document.documentElement.clientHeight;
    document.documentElement.style.setProperty('--progress', clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - height)));
    stages.forEach((stage, index) => {
      const bounds = stage.getBoundingClientRect();
      const pinHeight = stage.firstElementChild.offsetHeight;
      const p = clamp(-bounds.top / Math.max(1, bounds.height - pinHeight));
      stage.style.setProperty('--p', p);
      if (index === 1) {
        stage.style.setProperty('--caption', clamp((p - .45) / .35));
        stage.style.setProperty('--headline', clamp((1 - p) / .35));
      }
      if (index === 2) {
        const active = Math.min(rows.length - 1, Math.floor(p * rows.length));
        if (active !== lastRow) {
          rows.forEach((row, i) => row.classList.toggle('on', i <= active));
          lastRow = active;
        }
      }
    });
  }

  function schedule() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(draw);
    }
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('seen');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: .12});

  document.querySelectorAll('h1,h2,h3,.lede,.caption,.columns p,.script').forEach(block => {
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    let i = 0;
    nodes.forEach(node => {
      const fragment = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(token => {
        if (!token.trim()) fragment.append(token);
        else {
          const word = document.createElement('span');
          word.className = 'word';
          word.textContent = token;
          word.style.setProperty('--i', i++);
          fragment.append(word);
        }
      });
      node.replaceWith(fragment);
    });
  });

  document.querySelectorAll('h1,h2,h3,.lede,.caption,.script,.columns article,.columns p,.tier,.tier>div,.notes li,summary,.straps>*,.button,nav a,.foot>*').forEach(element => {
    const index = [...element.parentElement.children].indexOf(element);
    element.dataset.rev = '';
    element.style.setProperty('--d', (index * 58) + 'ms');
    observer.observe(element);
  });
  document.documentElement.classList.add('js');
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  motion.addEventListener('change', schedule);
  draw();
})();
