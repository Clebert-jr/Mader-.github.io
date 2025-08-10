/*Este código faz que o menu-hamburger apareça quando clicado*/
function menuHam() {
  const menu = document.querySelector(".menu");
  const items = document.querySelector(".items-links");

  menu.addEventListener("click", () => {
    items.classList.toggle("ativo");
  });
  items.addEventListener("click", () => {
    items.classList.remove("ativo");
  });
  /*Este código faz com que ao clicar em qualquer página fora da section menu, o menu feche*/
  window.addEventListener("click", () => {
    items.classList.remove("ativo");
  });

  /*Este código impede que ao clicar no icone o menu feche imediatamente*/
  items.addEventListener("click", (e) => e.stopPropagation());
  menu.addEventListener("click", (e) => e.stopPropagation());
}
menuHam();
/*Este código faz com que ao usar o scroll as sections são animadas*/
function scrollEvent() {
  const sections = document.querySelectorAll(".js-scroll");
  const valorTopoMetade = window.innerHeight * 0.8;
  function animaScroll() {
    sections.forEach((section) => {
      const valorTopo = section.getBoundingClientRect().top - valorTopoMetade;
      if (valorTopo < 0) {
        section.classList.add("ativo");
      } else section.classList.remove("ativo");
    });
  }
  window.addEventListener("scroll", animaScroll);
  animaScroll();
}
scrollEvent();

/*Este código faz com que ao clicar no link o scroll acontece suavemente até a section*/
function scrollSection() {
  const links = document.querySelector('.items a[href^="#"]');
  function scrollSection(e) {
    e.preventDefault();
    const href = e.currentTarget.getAttribute("href");
    const section = document.querySelector(href);
    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
  links.addEventListener("click", scrollSection);
}
scrollSection();

function showForm(event) {
  const agendamentoDiv = event.target.closest(".agendamento-servico"); // Encontra a div clicada
  const form = agendamentoDiv.querySelector(".form-items"); // Encontra o form dentro dela
  form.classList.toggle("ativo"); // Alterna a visibilidade só desse form
}
