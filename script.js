/*
  ═══════════════════════════════════════════
  ⚡ SCRIPT.JS — O COMPORTAMENTO DO SITE

  JavaScript (JS) controla o que acontece
  quando o usuário INTERAGE com o site:
  clica, rola a página, digita, etc.
  ═══════════════════════════════════════════
*/

/* ─────────────────────────────────────────
  🕐 ESPERA O HTML CARREGAR COMPLETAMENTE
  Antes de mexer em qualquer elemento da
  página, precisamos esperar ela existir.
  Esse evento garante isso.
───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function () {


  /* ───────────────────────────────────────
    🔗 ROLAGEM SUAVE ao clicar no menu
    
    Quando o usuário clica em "Sobre", "Curso"
    etc., a página rola suavemente até a seção
    em vez de pular abruptamente.
  ─────────────────────────────────────── */

  // Seleciona TODOS os links do menu que começam com "#"
  const linksMenu = document.querySelectorAll('nav a[href^="#"]');

  // Para cada link, adiciona um comportamento de clique
  linksMenu.forEach(function (link) {

    link.addEventListener('click', function (evento) {

      // Impede o comportamento padrão do link (pular sem animação)
      evento.preventDefault();

      // Pega o destino do link (ex: "#sobre")
      const destino = link.getAttribute('href');

      // Encontra o elemento na página com esse id
      const secao = document.querySelector(destino);

      // Rola a página até ele com animação suave
      if (secao) {
        secao.scrollIntoView({ behavior: 'smooth' });
      }

    });

  });


  /* ───────────────────────────────────────
    ✨ ANIMAÇÃO DE ENTRADA dos cards
    
    Quando os cards ficam visíveis na tela
    (o usuário rola até eles), eles aparecem
    com uma animação suave.
    
    Usamos o "IntersectionObserver" — ele
    "observa" quando um elemento entra na tela.
  ─────────────────────────────────────── */

  // Seleciona todos os cards e depoimentos
  const elementos = document.querySelectorAll('.card, .depoimento');

  // Deixa todos invisíveis e deslocados inicialmente (via JS inline)
  elementos.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)'; /* 30px abaixo do lugar certo */
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  // Cria o "observador" que detecta quando o elemento entra na tela
  const observador = new IntersectionObserver(function (entradas) {

    entradas.forEach(function (entrada) {

      // Se o elemento está visível na tela:
      if (entrada.isIntersecting) {
        entrada.target.style.opacity = '1';           /* Aparece */
        entrada.target.style.transform = 'translateY(0)'; /* Sobe para o lugar certo */
        observador.unobserve(entrada.target); /* Para de observar (animação só 1x) */
      }

    });

  }, { threshold: 0.1 }); /* Ativa quando 10% do elemento está visível */

  // Manda o observador "vigiar" cada elemento
  elementos.forEach(function (el) {
    observador.observe(el);
  });


  /* ───────────────────────────────────────
    📌 DESTACAR LINK ATIVO no menu
    
    Quando o usuário está em uma seção,
    o link correspondente no menu fica
    com cor diferente (destaque ativo).
  ─────────────────────────────────────── */

  // Detecta quando o usuário rola a página
  window.addEventListener('scroll', function () {

    // Pega a posição atual da rolagem
    const posicaoAtual = window.scrollY + 150; // +150 para compensar o header fixo

    // Verifica cada seção
    const secoes = document.querySelectorAll('section[id]');

    secoes.forEach(function (secao) {

      const inicio = secao.offsetTop;           /* Onde a seção começa */
      const fim = inicio + secao.offsetHeight; /* Onde ela termina */

      // Se a rolagem está dentro desta seção:
      if (posicaoAtual >= inicio && posicaoAtual < fim) {
        const id = secao.getAttribute('id');

        // Remove o destaque de todos os links
        linksMenu.forEach(function (link) {
          link.style.color = '';
        });

        // Adiciona destaque ao link correspondente à seção atual
        const linkAtivo = document.querySelector(`nav a[href="#${id}"]`);
        if (linkAtivo) {
          linkAtivo.style.color = '#d4a843'; /* Cor dourada = ativo */
        }
      }

    });

  });


}); // fim do DOMContentLoaded


/*
  ═══════════════════════════════════════════
  💡 PRÓXIMOS PASSOS — o que você pode
     adicionar aqui mais pra frente:

  1. Contador de alunos animado
  2. Modal (janela popup) de confirmação
  3. Formulário de contato com validação
  4. Timer de oferta (contagem regressiva)
  ═══════════════════════════════════════════
*/
