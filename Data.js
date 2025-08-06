window.addEventListener("load",()=>{
 document.getElementById("Accueil").classList.add('affiches');
})

document.querySelector("#hamber").addEventListener("click",function(){
      document.querySelector(".nav-link").classList.toggle("masque")
})
window.addEventListener("scroll",function(){
    document.querySelector(".nav-link").classList.remove("masque")
})

//pour chaner le background du menu active et afficher la section concerner
 const menu=document.querySelectorAll(".menu");
 const sections = document.querySelectorAll('.section');
menu.forEach((e)=>{
  e.addEventListener("click",function(){
    const data=this.dataset.codes;
      menu.forEach((nav)=>nav.classList.remove("active"))
      this.classList.add("active")
      sections.forEach(section => {
      section.classList.remove('affiches');
       });
      document.getElementById(data).classList.add('affiches');
  })
})


// script-livres.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Récupérer le conteneur où les livres seront affichés
    const booksContainer = document.getElementById('books-container');

    // 2. Vérifier si des livres existent dans le tableau 'livres' (défini dans data.js)
    if (typeof livres !== 'undefined' && Array.isArray(livres)) {
        // 3. Parcourir chaque livre dans le tableau 'livres'
        livres.forEach(livre => {
            // 4. Créer un élément 'div' pour chaque carte de livre
            const bookCard = document.createElement('div');
            bookCard.classList.add('book-card'); // Ajouter la classe CSS 'book-card'

            // 5. Construire le contenu HTML de la carte de livre
            bookCard.innerHTML = `
                <img src="${livre.image}" alt="Couverture de ${livre.titre}">
                <h3>${livre.titre}</h3>
                <p><strong>Auteur :</strong> ${livre.auteur}</p>
                <p><strong>Prix :</strong> ${livre.prix}</p>
                <p>${livre.description}</p>
                <button class="menu ataches" data-codes="Detail" >Detail</button>
                <button class="menu ataches" data-codes="Paiement">Paiement</button>
            `;

            // 6. Ajouter la carte de livre au conteneur
            booksContainer.appendChild(bookCard);
        });
    } else {
        // Afficher un message si aucun livre n'est trouvé
        booksContainer.innerHTML = '<p>Aucun livre n\'est disponible pour le moment.</p>';
    }
});


{/* <a href="details.html?id=${livre.id}" class="button">Voir les détails</a>
<a href="paiement.html?id=${livre.id}" class="button primary">Acheter ce livre</a> */}



// script-details.js
function detail(data){
document.addEventListener('DOMContentLoaded', () => {
    // 1. Récupérer l'ID du livre depuis l'URL
    const urlParams = new URLSearchParams(window.location.search);
    const bookId = parseInt(urlParams.get('id'));

    // 2. Récupérer le conteneur où les détails du livre seront affichés
    const bookDetailsContainer = document.getElementById('book-details-container');

    // Assurez-vous que le tableau 'livres' est disponible (il doit venir de data.js)
    if (typeof livres === 'undefined') {
        console.error("Erreur : Le tableau 'livres' n'est pas défini. Assurez-vous que data.js est chargé AVANT script-details.js.");
        bookDetailsContainer.innerHTML = `<p style="text-align: center; color: red;">Une erreur s'est produite lors du chargement des données des livres.</p>`;
        return; // Arrête l'exécution si les données ne sont pas là
    }

    // 3. Rechercher le livre correspondant dans notre tableau 'livres'
    const livre = livres.find(l => l.id === data);

    if (livre) {
        // 4. Si le livre est trouvé, construire le contenu HTML détaillé
        bookDetailsContainer.innerHTML = `
            <div class="detail-content">
                <img src="${livre.image}" alt="Couverture de ${livre.titre}">
                <div>
                    <h2>${livre.titre}</h2>
                    <p><strong>Auteur :</strong> ${livre.auteur}</p>
                    <p><strong>Prix :</strong> ${livre.prix}</p>
                    <p><strong>Description :</strong></p>
                    <p>${livre.description}</p>
                    <a href="paiement.html?id=${livre.id}" class="button primary">Acheter ce livre</a>
                    <a href="livres.html" class="button">Retour à la liste</a>
                </div>
            </div>

            <section class="reviews-section">
                <h3>Laissez votre avis sur ce livre</h3>
                <div class="rating-form">
                    <p>Votre note :</p>
                    <div class="stars" data-rating="0">
                        <span class="star" data-value="1">&#9733;</span>
                        <span class="star" data-value="2">&#9733;</span>
                        <span class="star" data-value="3">&#9733;</span>
                        <span class="star" data-value="4">&#9733;</span>
                        <span class="star" data-value="5">&#9733;</span>
                    </div>
                    <textarea id="commentText" placeholder="Écrivez votre commentaire ici..."></textarea>
                    <button id="submitReview" class="button primary">Envoyer l'avis</button>
                </div>

                <h3>Commentaires des lecteurs</h3>
                <div class="comments-list" id="commentsList">
                    <div class="comment-item">
                        <p class="comment-rating">
                            <span class="star rated">&#9733;</span>
                            <span class="star rated">&#9733;</span>
                            <span class="star rated">&#9733;</span>
                            <span class="star rated">&#9733;</span>
                            <span class="star rated">&#9733;</span>
                        </p>
                        <p class="comment-text">"Ce livre est absolument magnifique, une vraie source d'inspiration. Je le recommande vivement !"</p>
                        <p class="comment-author">- Lecteur Anonyme</p>
                    </div>
                     <div class="comment-item">
                        <p class="comment-rating">
                            <span class="star rated">&#9733;</span>
                            <span class="star rated">&#9733;</span>
                            <span class="star rated">&#9733;</span>
                            <span class="star">&#9733;</span>
                            <span class="star">&#9733;</span>
                        </p>
                        <p class="comment-text">"Lecture intéressante mais j'aurais aimé un peu plus de développement sur certains points."</p>
                        <p class="comment-author">- Lectrice Passionnée</p>
                    </div>
                    </div>
            </section>
            `;
       
        // Mettre à jour le titre de la page avec le titre du livre
        document.title = `Détails - ${livre.titre} - Ma Librairie`;

        // --- CODE JAVASCRIPT POUR GÉRER LES ÉTOILES ET COMMENTAIRES ---
        const starsContainer = document.querySelector('.stars');
        const commentButton = document.getElementById('submitReview');
        const commentText = document.getElementById('commentText');
        const commentsList = document.getElementById('commentsList');

        if (starsContainer) {
            let userRating = 0; // Note sélectionnée par l'utilisateur

            // Gère le clic sur les étoiles
            starsContainer.addEventListener('click', (e) => {
                if (e.target.classList.contains('star')) {
                    userRating = parseInt(e.target.dataset.value);
                    updateStars(userRating);
                }
            });

            // Gère le survol des étoiles pour prévisualiser la sélection
            starsContainer.addEventListener('mouseover', (e) => {
                if (e.target.classList.contains('star')) {
                    const hoverRating = parseInt(e.target.dataset.value);
                    updateStars(hoverRating, true); // true pour indiquer un survol
                }
            });

            // Gère la sortie de la souris des étoiles pour revenir à la note sélectionnée
            starsContainer.addEventListener('mouseout', () => {
                updateStars(userRating);
            });

            // Fonction pour mettre à jour l'affichage des étoiles
            function updateStars(rating, isHover = false) {
                starsContainer.querySelectorAll('.star').forEach(star => {
                    const starValue = parseInt(star.dataset.value);
                    if (isHover) {
                        star.classList.toggle('hovered', starValue <= rating);
                        star.classList.remove('rated'); // Enlève la classe rated pendant le survol
                    } else {
                        star.classList.toggle('rated', starValue <= rating);
                        star.classList.remove('hovered'); // Enlève la classe hovered
                    }
                });
            }
        }

        // Gère l'envoi du commentaire
        if (commentButton) {
            commentButton.addEventListener('click', () => {
                const comment = commentText.value.trim();
                if (userRating === 0) {
                    alert("Veuillez donner une note en sélectionnant des étoiles !");
                    return;
                }
                if (comment === "") {
                    alert("Veuillez écrire un commentaire !");
                    return;
                }

                // Crée un nouveau commentaire (temporaire)
                const newCommentItem = document.createElement('div');
                newCommentItem.classList.add('comment-item');
                newCommentItem.innerHTML = `
                    <p class="comment-rating">
                        ${'<span class="star rated">&#9733;</span>'.repeat(userRating)}
                        ${'<span class="star">&#9733;</span>'.repeat(5 - userRating)}
                    </p>
                    <p class="comment-text">"${comment}"</p>
                    <p class="comment-author">- Lecteur Actuel</p>
                `;
                commentsList.prepend(newCommentItem); // Ajoute le nouveau commentaire en haut de la liste

                // Réinitialiser le formulaire
                commentText.value = '';
                userRating = 0;
                updateStars(0);
                alert("Votre avis a été ajouté ! (Visible temporairement)");
            });
        }
        // --- FIN DU CODE JAVASCRIPT POUR GÉRER LES ÉTOILES ET COMMENTAIRES ---

    } else {
        // Si aucun livre n'est trouvé pour l'ID donné
        bookDetailsContainer.innerHTML = `
            <div class="detail-error">
                <p>Livre non trouvé.</p>
                <p>Veuillez retourner à la <a href="livres.html">liste des livres</a>.</p>
            </div>
        `;
        document.title = `Livre introuvable - Ma Librairie`;
    }
});



}



// script-carousel.js (Aucune modification à faire, il fonctionne tel quel)

document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.carousel-slide img'); // Sélectionne toutes les images du carrousel
    let currentSlide = 0; // Index de l'image actuellement affichée

    function showNextSlide() {
        if (slides.length === 0) return; // S'assurer qu'il y a des images

        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    if (slides.length > 0) {
        slides[0].classList.add('active'); // S'assure que la première image est visible au chargement
        setInterval(showNextSlide, 5000); // Démarre le carrousel
    }
});




// script-paiement.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Récupérer l'ID du livre depuis l'URL de la page de paiement
    const urlParams = new URLSearchParams(window.location.search);
    const bookId = parseInt(urlParams.get('id')); // Convertir l'ID en nombre entier

    // 2. Récupérer le conteneur où les détails du livre seront affichés
    const paymentBookDetailsContainer = document.getElementById('payment-book-details');
    const paymentInstructionsContainer = document.getElementById('payment-instructions-content');


    // 3. Rechercher le livre correspondant dans notre tableau 'livres' (de data.js)
    const livre = livres.find(l => l.id === bookId);

    if (livre) {
        // 4. Si le livre est trouvé, afficher ses détails spécifiques pour le paiement
        paymentBookDetailsContainer.innerHTML = `
            <h3>Vous êtes sur le point d'acheter :</h3>
            <div class="selected-book-info">
                <img src="${livre.image}" alt="Couverture de ${livre.titre}">
                <div>
                    <h4>${livre.titre}</h4>
                    <p><strong>Auteur :</strong> ${livre.auteur}</p>
                    <p><strong>Prix :</strong> ${livre.prix}</p>
                </div>
            </div>
        `;

        // Mettre à jour les instructions de paiement avec le prix du livre
        paymentInstructionsContainer.innerHTML = `
            <p>Pour confirmer votre achat de **"${livre.titre}"**, d'un montant de **${livre.prix}**, veuillez suivre les étapes ci-dessous pour effectuer un transfert via Orange Money Guinée :</p>
           
            <h3>Étape 1 : Effectuez le transfert Orange Money</h3>
            <p>Transférez le montant de **${livre.prix}** directement à notre numéro Orange Money :</p>
            <p class="phone-number"><strong>+224 626667502</strong></p>
            <p>N'oubliez pas d'indiquer le **titre du livre ("${livre.titre}")** ou la **référence de la commande** (si vous en avez une) dans la description de votre transfert.</p>
           
            <h3>Étape 2 : Envoyez-nous la preuve de paiement</h3>
            <p>Après avoir effectué le transfert, veuillez nous envoyer une **capture d'écran** de la confirmation de votre paiement.</p>
            <p>Vous pouvez nous l'envoyer par :</p>
            <ul>
                <li><strong>WhatsApp :</strong> <a href="https://wa.me/224626667502" target="_blank">+224 626667502</a></li>
                <li><strong>E-mail :</strong> <a href="kemoansoumaneconde@gmail.com">kemoansoumaneconde@gmail.com</a></li>
            </ul>
            <p>C'est très important pour que nous puissions valider votre commande rapidement.</p>

            <h3>Étape 3 : Réception de votre livre</h3>
            <p>Une fois votre paiement vérifié, nous vous enverrons le document du livre (eBook, PDF, etc.) directement à votre **adresse e-mail** dans les plus brefs délais.</p>
            <p>Assurez-vous que l'adresse e-mail que vous utiliserez pour la communication soit correcte.</p>
        `;

        // Optionnel : Mettre à jour le titre de la page
        document.title = `Paiement pour ${livre.titre} - Ma Librairie`;

    } else {
        // 5. Si aucun ID de livre n'est trouvé ou livre non existant
        paymentBookDetailsContainer.innerHTML = `
            <div style="text-align: center; margin-bottom: 20px;">
                <p>Aucun livre spécifique sélectionné pour le paiement.</p>
                <p>Veuillez retourner à la liste des livres et sélectionner celui que vous souhaitez acheter.</p>
            </div>
        `;
        // Afficher des instructions de paiement génériques si pas de livre spécifique
        paymentInstructionsContainer.innerHTML = `
            <p>Pour toute question générale concernant le paiement, veuillez transférer l'argent à notre numéro Orange Money :</p>
            <p class="phone-number"><strong>+224 62X XXX XXX</strong></p>
            <p>Puis contactez-nous via :</p>
            <ul>
                <li><strong>WhatsApp :</strong> <a href="https://wa.me/22462XXXXXXX" target="_blank">+224 62X XXX XXX</a></li>
                <li><strong>E-mail :</strong> <a href="mailto:votre-email@example.com">votre-email@example.com</a></li>
            </ul>
        `;
        document.title = `Paiement - Ma Librairie`;
    }
});




// data.js

const livres = [
    {
        id: 1,
        titre: "GUIDE BOFACO - SVT/Sciences Expérimentales",
        auteur: "KEMO ANSOUMANE CONDE",
        image: "BOFACO.jpg",
        description: "Le Guide BOFACO-SVT/Terminale Sciences Expérimentales (Edition 2025), conçu par Kemo Ansoumane CONDE, alias Général Begré, est un ouvrage complet destiné aux élèves de terminales. Il contient : Des rapels de cours essentiels, Les annales de 2000 à 2025, Des sujets d'application et enfin des Sujets proposés. Ce guide pédagogique propose plus de 150 exercices pour bien se préparer aux examens.",
        prix: "30 000 GNF",
        lienPaiement: "https://pay.orange.com/gn/votre_lien_pour_alchimiste"
    },
    
    // Tu peux ajouter d'autres livres ici en suivant le même format
];

// N'hésite pas à ajouter une petite description pour le lien de paiement si tu en as besoin
// par exemple : "Lien de paiement pour L'Alchimiste"
