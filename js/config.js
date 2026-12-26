// Thème forcé au chargement (priorité 1 dans theme-manager.js)
// Valeurs possibles: 'default' | 'winter' | 'spring' | 'summer' | 'autumn'
window.OREKA_FORCE_THEME = 'winter';

window.OREKA_INBOX = "siahmedalaa@gmail.com";
 HEAD
window.OREKA_GATE = "383099142e4177ff4fdcdedb293ddecd3a009d7593c3b8a5be434a754b069aee";

window.OREKA_GATE = "8a9654d2de556cb02ff7a64a72a7f793f110927dcb756def38e66bab59564224";

// Définition des groupes de textes pour l'admin (reglages.html)
window.OREKA_TEXT_GROUPS = [
  {
    title: "Hero / Accueil",
    fields: [
      ["eyebrow", "Sur-titre (eyebrow)", "Projet hôtelier IAE Metz", false],
      ["heroTitle", "Titre principal", "OREKA", false],
      ["heroSubtitle", "Sous-titre", "Le jour J approche", false],
      ["heroLeade", "Texte d'introduction", "10 étudiantes et étudiants en management et développement de systèmes hôteliers. Préparons ensemble l'événement de l'année.", false],
      ["ctaPrimary", "CTA principal", "Devenir partenaire", false],
      ["ctaSecondary", "CTA secondaire", "Nous contacter", false]
    ]
  },
  {
    title: "Jour J",
    fields: [
      ["jourTitle", "Titre section", "Le Jour J", false],
      ["jourDescription", "Description", "Un compte à rebours vivant vers le 11 mars 2027, date indicative de notre grand événement.", false],
      ["countDaysLabel", "Label jours", "Jours", false],
      ["countHoursLabel", "Label heures", "Heures", false],
      ["countMinutesLabel", "Label minutes", "Minutes", false],
      ["countSecondsLabel", "Label secondes", "Secondes", false],
      ["countNote", "Note sous le compteur", "Date indicative : 11 mars 2027 • Heure de Paris", false]
    ]
  },
  {
    title: "Partenaires",
    fields: [
      ["partnersTitle", "Titre section", "Nos Partenaires", false],
      ["partnersDescription", "Description", "Ils nous font confiance et nous accompagnent dans cette aventure humaine et professionnelle.", false],
      ["tabHotel", "Onglet Hôtels", "🏨 Hôtels", false],
      ["tabRestaurant", "Onglet Restaurants", "🍽️ Restaurants", false],
      ["tabTraiteur", "Onglet Traiteurs", "🥘 Traiteurs", false],
      ["tabAnimateur", "Onglet Animateurs", "🎭 Animateurs", false],
      ["tabDj", "Onglet DJ", "🎧 DJ", false]
    ]
  },
  {
    title: "OREKA / Équipe",
    fields: [
      ["orekaGiant", "Titre giant", "OREKA", false],
      ["orekaDescription", "Description", "OREKA, c'est 10 étudiantes et étudiants de l'IAE Metz réunis autour d'un projet commun : concevoir, développer et gérer un concept hôtelier innovant. De la stratégie à l'opérationnel, chaque membre apporte son expertise pour faire de ce projet une réussite collective.", true],
      ["memberCaption", "Légende membres", "Survolez un membre pour voir son rôle", false]
    ]
  },
  {
    title: "Devenir Partenaire",
    fields: [
      ["joinTitle", "Titre section", "Devenir Partenaire", false],
      ["joinDescription", "Description", "Rejoignez l'aventure OREKA et associez votre image à un projet étudiant ambitieux et porteur de sens.", false],
      ["formLegend", "Légende formulaire", "Vos coordonnées", false],
      ["formCompanyLabel", "Label entreprise", "Entreprise / Organisation *", false],
      ["formCompanyPlaceholder", "Placeholder entreprise", "Nom de votre structure", false],
      ["formFirstnameLabel", "Label prénom", "Prénom *", false],
      ["formFirstnamePlaceholder", "Placeholder prénom", "Votre prénom", false],
      ["formLastnameLabel", "Label nom", "Nom *", false],
      ["formLastnamePlaceholder", "Placeholder nom", "Votre nom", false],
      ["formEmailLabel", "Label email", "Email *", false],
      ["formEmailPlaceholder", "Placeholder email", "vous@exemple.com", false],
      ["formPhoneLabel", "Label téléphone", "Téléphone", false],
      ["formPhonePlaceholder", "Placeholder téléphone", "+33 6 00 00 00 00", false],
      ["formRoleLabel", "Label rôle", "Votre rôle / Poste", false],
      ["formRolePlaceholder", "Placeholder rôle", "Directeur, Gérant, Chargé de partenariats...", false],
      ["formPartnerLegend", "Légende type partenariat", "Type de partenariat", false],
      ["formMessageLegend", "Légende message", "Votre message", false],
      ["formMessageLabel", "Label message", "Message *", false],
      ["formMessagePlaceholder", "Placeholder message", "Parlez-nous de votre intérêt pour le projet...", false],
      ["formConsent", "Texte consentement", "J'accepte d'être recontacté par l'équipe OREKA dans le cadre de ce partenariat.", false],
      ["formSubmit", "Bouton submit", "Envoyer ma candidature", false],
      ["formHint", "Astuce", "Les champs marqués * sont obligatoires.", false],
      ["successTitle", "Titre succès", "Candidature envoyée !", false],
      ["successMessage", "Message succès", "Merci pour votre intérêt. L'équipe OREKA vous recontactera sous peu.", false],
      ["passKicker", "Badge kicker", "Votre badge partenaire", false],
      ["passText", "Badge texte", "Une fois validé, vous recevrez votre badge officiel de partenaire OREKA.", false]
    ]
  },
  {
    title: "Navigation / Footer",
    fields: [
      ["navJour", "Nav Jour J", "Jour J", false],
      ["navPartners", "Nav Partenaires", "Partenaires", false],
      ["navProject", "Nav OREKA", "OREKA", false],
      ["navMentions", "Nav Mentions", "Mentions", false],
      ["navCta", "Nav CTA", "Devenir partenaire", false],
      ["navMenu", "Menu burger", "Menu", false],
      ["navClose", "Fermer menu", "Fermer", false],
      ["navAria", "Nav aria-label", "Navigation principale", false],
      ["brandLabel", "Brand aria-label", "Oreka Metz", false],
      ["skipLink", "Lien skip", "Aller au contenu", false],
      ["footerDescription", "Footer description", "Projet étudiant de l'IAE Metz — Promotion 2027", false],
      ["footerNavLabel", "Footer nav label", "Navigation", false],
      ["footerContactLabel", "Footer contact label", "Contact", false],
      ["footerEmail", "Footer email", "siahmedalaa@gmail.com", false],
      ["footerIae", "Footer IAE", "IAE Metz", false],
      ["footerCopyright", "Footer copyright", "© 2024 OREKA — Tous droits réservés", false]
    ]
  },
  {
    title: "Mentions légales",
    fields: [
      ["mentionsTitle", "Titre page", "Mentions légales", false],
      ["mentionsDescription", "Meta description", "Mentions légales du site officiel du collectif universitaire OREKA, à Metz.", false],
      ["mentionsEditeurTitle", "Titre éditeur", "Éditeur du site", false],
      ["mentionsEditeur", "Texte éditeur", "Le site <strong>oreka-metz.github.io</strong> est édité par le collectif <strong>OREKA</strong>, composé de 10 étudiantes et étudiants de l'IAE de Metz, dans le cadre de leur projet de management et développement de systèmes hôteliers.", true],
      ["mentionsContact", "Contact éditeur", "Contact : <a href=\"mailto:siahmedalaa@gmail.com\">siahmedalaa@gmail.com</a>", true],
      ["mentionsHebergementTitle", "Titre hébergement", "Hébergement", false],
      ["mentionsHebergement", "Texte hébergement", "Ce site est hébergé par <strong>GitHub Pages</strong> :", true],
      ["mentionsHebergementAddress", "Adresse hébergement", "GitHub, Inc.<br>88 Colin P Kelly Jr St<br>San Francisco, CA 94107<br>États-Unis", true],
      ["mentionsProprieteTitle", "Titre propriété", "Propriété intellectuelle", false],
      ["mentionsPropriete", "Texte propriété", "L'ensemble des éléments composant ce site (textes, images, logos, code, mise en page) sont la propriété exclusive du collectif OREKA ou font l'objet d'une autorisation d'utilisation. Toute reproduction, représentation, modification, publication, transmission, dénaturation, totale ou partielle du site ou de son contenu, par quelque procédé que ce soit, sans autorisation préalable et écrite, est interdite.", true],
      ["mentionsDonneesTitle", "Titre données", "Données personnelles", false],
      ["mentionsDonnees", "Texte données", "Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité des données vous concernant.", true],
      ["mentionsDonneesContact", "Contact données", "Pour exercer ces droits : <a href=\"mailto:siahmedalaa@gmail.com\">siahmedalaa@gmail.com</a>", true],
      ["mentionsFormulaire", "Texte formulaire", "Les données collectées via le formulaire de partenariat sont destinées exclusivement à l'équipe OREKA pour le traitement de votre candidature. Elles ne sont pas transmises à des tiers.", true],
      ["mentionsCookiesTitle", "Titre cookies", "Cookies", false],
      ["mentionsCookies", "Texte cookies", "Ce site n'utilise <strong>aucun cookie de suivi</strong>, publicitaire ou analytique tiers. Seuls des cookies techniques indispensables au fonctionnement (session, préférences de thème) peuvent être déposés.", true],
      ["mentionsLiensTitle", "Titre liens", "Liens hypertextes", false],
      ["mentionsLiens", "Texte liens", "Le site peut contenir des liens vers des sites tiers. Le collectif OREKA n'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu.", true],
      ["mentionsDroitTitle", "Titre droit", "Droit applicable", false],
      ["mentionsDroit", "Texte droit", "Ces mentions légales sont régies par le droit français. Tout litige relève de la compétence des tribunaux français.", true]
    ]
  },
  {
    title: "Réglages (Admin)",
    fields: [
      ["reglagesTitle", "Titre page", "Réglages du site", false],
      ["reglagesDescription", "Meta description", "Interface d'administration du site OREKA.", false],
      ["reglagesBack", "Bouton retour", "← Retour au site", false],
      ["tabPartenaires", "Onglet Partenaires", "🤝 Partenaires", false],
      ["tabMembres", "Onglet Membres", "👥 Membres", false],
      ["tabEvenement", "Onglet Événement", "📅 Événement", false],
      ["tabTextes", "Onglet Textes", "📝 Textes", false],
      ["tabCouleurs", "Onglet Couleurs", "🎨 Couleurs", false],
      ["tabTheme", "Onglet Thème", "❄️ Thème", false],
      ["partenairesTitle", "Titre partenaires", "Gestion des partenaires", false],
      ["partenairesHelp", "Aide partenaires", "Ajoutez, modifiez ou supprimez les partenaires par catégorie. Les changements sont sauvegardés automatiquement.", false],
      ["membresTitle", "Titre membres", "Gestion des membres", false],
      ["membresHelp", "Aide membres", "Modifiez les informations des 10 membres de l'équipe.", false],
      ["evenementTitle", "Titre événement", "Configuration de l'événement", false],
      ["evenementHelp", "Aide événement", "Définissez la date et l'heure du Jour J (fuseau horaire Europe/Paris).", false],
      ["evenementDateLabel", "Label date", "Date et heure du Jour J", false],
      ["evenementDatePlaceholder", "Placeholder date", "", false],
      ["couleursTitle", "Titre couleurs", "Personnalisation des couleurs", false],
      ["couleursHelp", "Aide couleurs", "Modifiez les variables de couleur du thème. Les valeurs par défaut correspondent au thème bleu OREKA.", false],
      ["partnerLogoBtn", "Bouton logo", "🖼️ Logo", false],
      ["partnerDeleteBtn", "Bouton supprimer", "🗑️ Supprimer", false]
    ]
  }
];

// Couleurs par défaut (thème bleu OREKA) - utilisées dans l'onglet Couleurs
window.OREKA_COLOR_DEFAULTS = {
  bg: "#f2f7fc",
  surface: "#ffffff",
  ink: "#10243a",
  muted: "#3a5672",
  faint: "#5d7692",
  "line-color": "#1a78c4",
  pink: "#0c6ebd",
  "pink-2": "#084e8c",
  "pink-soft": "#3c94d8",
  "ink-on-pink": "#ffffff",
  "link-hover": "#063864",
  alert: "#0a3a66",
  "member-light": "#1d74b8",
  "member-light-2": "#2f86c8"
};
d564c37 (chore: nouveau mot de passe admin OREKA2026)
