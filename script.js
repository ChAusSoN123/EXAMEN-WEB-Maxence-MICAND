
const toggleButton = document.querySelector('.button');
const infos = document.querySelectorAll('.infos');
const ticketsContainer = document.querySelector('main');


toggleButton.addEventListener('click', function() {
    infos.forEach(div => {
        div.style.display = div.style.display === 'none' ? 'block' : 'none';
    });
});

const champRecherche = document.getElementById('champ-recherche');
        const resultatRecherche = document.getElementById('resultat-recherche');
        if (champRecherche && resultatRecherche) {
            champRecherche.addEventListener('input', (e) => {
                resultatRecherche.textContent = e.target.value;
            });
        }

function escapeHTML(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    const btnCreer = document.getElementById('creer-ticket');
    const ticketsList = document.getElementById('tickets-list');

    if (btnCreer && ticketsList) {
        btnCreer.addEventListener('click', () => {
            const titreInput = document.getElementById('titre-ticket');
            const auteurInput = document.getElementById('auteur-ticket');
            const titre = titreInput.value.trim();
            const auteur = auteurInput.value.trim();

            if (!titre || !auteur) {
                alert('Veuillez remplir le titre et le nom de l\'auteur.');
                return;
            }

            const article = document.createElement('article');
            article.className = 'ticket';
            article.innerHTML = `\
                <h3>${escapeHTML(titre)}</h3>\
                <p>Par : ${escapeHTML(auteur)}</p>`;

            const btnCloturer = document.createElement('button');
            btnCloturer.type = 'button';
            btnCloturer.textContent = 'Clôturer';
            btnCloturer.addEventListener('click', () => {
                article.remove();
            });

            article.appendChild(btnCloturer);
            ticketsList.appendChild(article);

            titreInput.value = '';
            auteurInput.value = '';
        });
    }