# Placeholders à remplir

Chaque placeholder s'écrit `{{NOM}}`. Il suffit de le remplacer partout, dans tous les fichiers du dossier (recherche et remplacement global), puis de republier.

| Placeholder | À fournir | Exemple de format | Où il apparaît |
|---|---|---|---|
| `{{URL_SITE}}` | Adresse définitive du site, avec `/` final | `https://www.vancappel.fr/` | index.html (schema.org), llms.txt, robots.txt, sitemap.xml |
| `{{EMAIL_DEVIS}}` | Courriel qui reçoit les demandes de devis | `devis@vancappel.fr` | index.html (contact, schema.org), llms.txt |
| `{{TELEPHONE}}` | Numéro affiché | `+33 6 12 34 56 78` | index.html (contact), llms.txt |
| `{{TELEPHONE_E164}}` | Le même numéro sans espaces | `+33612345678` | index.html (lien tel:, schema.org) |
| `{{FORM_ENDPOINT}}` | URL qui reçoit le formulaire en POST : Formspree, Basin, Web3Forms, Netlify Forms ou script maison | `https://formspree.io/f/abcd1234` | index.html (action du formulaire), llms.txt |
| `{{NUMERO_ORDRE}}` | Numéro d'inscription à l'Ordre des architectes | `S12345` | index.html (pied de page, schema.org), llms.txt |
| `{{CONSEIL_REGIONAL_ORDRE}}` | Conseil régional d'inscription | `Corse` ou `Île-de-France` | index.html (pied de page), llms.txt |
| `{{SIRET}}` | SIRET de l'entreprise qui facture | `123 456 789 00012` | index.html (pied de page, schema.org), llms.txt |
| `{{ASSUREUR_RC_PRO}}` | Assureur RC professionnelle couvrant l'expertise avant acquisition | `MAF` | index.html (pied de page), llms.txt |
| `{{NUMERO_POLICE_RC_PRO}}` | Numéro de police | `123456/B` | index.html (pied de page), llms.txt |
| `{{ADRESSE_POSTALE}}` | Adresse professionnelle (obligatoire dans les mentions légales) | `12 cours Napoléon, 20000 Ajaccio` | index.html (pied de page, schema.org) |

## Contenus à remplacer, hors placeholders

- Portrait de Sébastien : remplacer le monogramme « vC » de la section L'architecte (photo verticale, environ 1200 × 1500 px).
- Photographies : les 7 images de `img/` sont des photos Unsplash d'illustration. À remplacer par des photos de visites ou de chantiers de Sébastien, en gardant les mêmes noms de fichiers pour ne rien toucher au code. Retirer ensuite la ligne de crédits du pied de page (clé `credits` dans le dictionnaire FR et EN).
- Références : faire valider les intitulés par les maîtres d'ouvrage, puis retirer la note « Maquette : intitulés à valider ».
- Mentions « Maquette » : retirer les clés `refs_note`, `contact_note` et le message `ok` du formulaire quand le site passe en production.

## Au passage en production

- Retirer `<meta name="robots" content="noindex">` de la copie GitHub Pages (présente uniquement dans `van-cappel/index.html` du dépôt Pagespubliques).
- Ajouter dans le `<head>` une balise canonique `<link rel="canonical" href="{{URL_SITE}}">` et les balises Open Graph avec une image en URL absolue (aperçu des liens partagés).
- Créer une page Mentions légales et une page Confidentialité (le formulaire collecte des données personnelles : RGPD).
- Le contenu français est écrit en dur dans le HTML pour que les robots et agents qui n'exécutent pas JavaScript le lisent. Si un texte change dans le dictionnaire `T` du script, il faut aussi le changer dans le HTML (ou me demander de régénérer la page).
