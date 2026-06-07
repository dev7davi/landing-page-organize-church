
// ---------------------------------
   
        // Função para rolar até a seção desejada
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault(); // Previne o comportamento padrão do link
    
                // Rola suavemente até o elemento alvo
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                
                });
            });
        }); 

// --------------------------------------



    // Seleciona o menu
    const menu = document.getElementById('menu');

    // Adiciona um evento que verifica a rolagem da página
    window.addEventListener('scroll', () => {
        // Se a rolagem for maior que 50px, adiciona a classe .scrolled
        if (window.scrollY >50) {
            menu.classList.add('scrolled');
        } else {
            // Se voltar ao topo, remove a classe .scrolled
            menu.classList.remove('scrolled');
        }
    });
    
    // ------------------------------------------
    
    // Função para detectar a rolagem e aplicar a classe "scrolled"
    function handleScroll() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        elements.forEach((element) => {
            const rect = element.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (rect.top < windowHeight - 110) {  // 150px de margem antes de ativar
                element.classList.add('scrolled1');
            } else {
                element.classList.remove('scrolled1'); // Opcional: remover classe ao rolar para fora
            }
        });
    }

    // Escuta o evento de rolagem
    window.addEventListener('scroll', handleScroll);
    
    // Executa a função ao carregar a página para verificar elementos que já estão visíveis
        window.addEventListener('load', handleScroll);

        // -----------------------------------------

   // Função que será executada após a página ser carregada
window.onload = () => {
    // -------- Código para o FAQ --------
    
    // Seleciona todas as perguntas do FAQ
    const questions = document.querySelectorAll('.faq-questao1');
    
    // Garante que todas as respostas estejam fechadas ao carregar a página
    questions.forEach(question => {
        question.classList.remove('active');  // Remove qualquer classe ativa
        question.nextElementSibling.style.display = 'none';  // Esconde a resposta
    });
    
    questions.forEach(question => {
        question.addEventListener('click', () => {
            // Fecha todas as respostas abertas antes de abrir a nova
            questions.forEach(q => {
                if (q !== question) {
                    q.classList.remove('active');
                    q.nextElementSibling.style.display = 'none';
                }
            });
            
            // Alterna a visibilidade da resposta clicada
            if (question.classList.contains('active')) {
                question.classList.remove('active');
                question.nextElementSibling.style.display = 'none';
            } else {
                question.classList.add('active');
                question.nextElementSibling.style.display = 'block';
            }
        });
    });
    


    // ------------------------------------------------------------------------

    // Seleciona todas as questões do FAQ
    const faqItems = document.querySelectorAll('.faq');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-questao1');

        // Adiciona um evento de clique à pergunta
        question.addEventListener('click', () => {
            // Fecha o item previamente aberto
            const openItem = document.querySelector('.faq.active');
            if (openItem && openItem !== item) {
                openItem.classList.remove('active');
            }

            // Alterna a classe "active" para abrir ou fechar a pergunta clicada
            item.classList.toggle('active');
        });
    });


    // ------------------------------------------------------------------------


// Seleciona o campo de input
const inputField = document.getElementById('inputField');

// Verifica se o input existe antes de tentar executar o efeito
if (inputField) {
    let index = 0; // Índice para o texto atual
    let charIndex = 0; // Índice para o caractere atual
    const typingSpeed = 85; // Velocidade da digitação (em milissegundos)
    const resetDelay = 300; // Tempo de espera antes de reiniciar a animação (1 segundo)

    // Função que adiciona o efeito de escrita no placeholder
    function typePlaceholder() {
        const currentText = placeholderTexts[index]; // Texto atual
        if (charIndex < currentText.length) {
            // Adiciona uma letra ao placeholder a cada intervalo
            inputField.placeholder += currentText.charAt(charIndex);
            charIndex++;
            setTimeout(typePlaceholder, typingSpeed); // Chama a função repetidamente até completar o texto
        } else {
            // Espera um tempo e reinicia a animação com o próximo nome
            setTimeout(() => {
                inputField.placeholder = ""; // Limpa o placeholder
                charIndex = 0; // Reseta o índice de caracteres

                // Passa para o próximo nome no array, reiniciando se chegar ao final
                index = (index + 1) % placeholderTexts.length;

                // Reinicia a animação de escrita
                typePlaceholder();
            }, resetDelay);
        }
    }

    // Inicia a animação de escrita
    typePlaceholder();
}}

// --------------------------------------

// const carousel = document.querySelector('.carousel');
// const galleryItems = document.querySelectorAll('.gallery-item');
// let currentPosition = 0;
// const totalItems = galleryItems.length / 2; // Meia quantidade devido à duplicação
// const itemWidth = 20; // Cada item ocupa 20% da largura do contêiner
// const scrollSpeed = 0.1; // Velocidade de rotação contínua

// function updateCarouselPosition() {
//     const newPosition = -currentPosition * itemWidth;
//     carousel.style.transform = `translateX(${newPosition}%)`;
// }

// function autoScrollCarousel() {
//     currentPosition += scrollSpeed;
    
//     // Se a posição atual exceder o total de itens, reinicie de forma suave
//     if (currentPosition >= totalItems) {
//         currentPosition = 0; // Resete a posição, mas isso não será notado visualmente
//     }
//     updateCarouselPosition();
// }

// // Chama a função a cada 30ms para um movimento suave
// setInterval(autoScrollCarousel, 30); 

// updateCarouselPosition();


