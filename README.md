# CKD Factures

Application de facturation pour **CKD DECOR MULTISERVICES**, une entreprise de meubles et de décoration à Conakry (Guinée).

Elle reprend à l'identique le carnet de factures papier de la boutique. On remplit la facture sur un téléphone ou un ordinateur, puis on l'imprime ou on l'envoie au client sur WhatsApp en PDF ou en image. L'application s'installe sur l'écran d'accueil comme une vraie application et **fonctionne sans internet**.

**▶ Démo en ligne : [ckd-factures.netlify.app](https://ckd-factures.netlify.app)**

<p align="center">
  <img src="docs/captures/mobile-saisie.png" width="230" alt="Saisie sur téléphone">
  <img src="docs/captures/mobile-facture.png" width="230" alt="Aperçu de la facture sur téléphone">
  <img src="docs/captures/facture-partagee.jpg" width="250" alt="Facture envoyée en image">
</p>

## Le besoin

La boutique utilisait un carnet à souches. Le gérant voulait :

- garder **exactement la même facture**, que ses clients connaissent ;
- la faire **depuis son téléphone** (iPhone) et l'**envoyer sur WhatsApp** ;
- pouvoir **travailler à plusieurs téléphones** sans jamais avoir deux factures avec le même numéro ;
- un outil **gratuit**, qui marche **même quand la connexion est coupée**.

## Fonctionnalités

- **Facture fidèle au modèle papier** : format A5, logo, en-tête, tableau de 15 lignes, mentions légales. L'impression tient sur une seule page A5.
- **Cachet électronique** : le cachet de l'entreprise, redessiné en version vectorielle, est apposé automatiquement sur la signature du gérant de chaque facture (écran, impression, PDF et image).
- **Calculs automatiques** : prix total par ligne, total, reste à payer, et **montant en toutes lettres** en français (« Sept millions francs guinéens »). Gère les règles du français : quatre-vingts, cents, mille invariable, millions, milliards.
- **Tout reste modifiable à la main** : un montant corrigé à la main n'est plus écrasé par le calcul, sauf si ses valeurs de départ changent.
- **Deux affichages** :
  - sur ordinateur, on écrit directement sur la facture ;
  - sur téléphone, il y a un formulaire de saisie et un onglet d'aperçu.
- **Partage** : création d'un PDF ou d'une image JPEG de la facture, envoyés avec le menu de partage du téléphone (WhatsApp, Messenger, e-mail…).
- **Historique** : recherche, réouverture et suppression des factures enregistrées.
- **Plusieurs téléphones** : 10 séries de numéros (Téléphone 1 : 0751 → 4999, Téléphone 2 : 5001 → 8999…), pour qu'aucun numéro ne soit en double. Les factures se regroupent par un fichier de sauvegarde que l'on restaure sur l'autre appareil.
- **Sauvegarde et rappel** : export et import en JSON. Un rappel s'affiche si la dernière sauvegarde date de plus de 7 jours.
- **Application installable (PWA)** : icône sur l'écran d'accueil (iPhone, Android, ordinateur) et fonctionnement hors-ligne grâce à un service worker.

## Choix techniques

| Choix | Pourquoi |
|---|---|
| **HTML, CSS et JavaScript, sans framework ni compilation** | Un seul fichier facile à héberger et à maintenir, qui charge vite même avec une connexion lente. |
| **Mise en page en millimètres** | La facture à l'écran est la même que la facture imprimée (A5 = 148 × 210 mm). Elle est réduite à la taille de l'écran avec `transform: scale()`. |
| **`localStorage`** | Pas de serveur ni de base de données à payer. Les factures restent sur l'appareil. |
| **Service worker** (réseau d'abord pour la page, cache d'abord pour le reste) | L'application s'ouvre sans internet, mais prend la dernière version dès qu'elle est en ligne. |
| **html2canvas + jsPDF intégrés au fichier** | Le partage en PDF ou en image marche aussi hors-ligne. |
| **Web Share API**, avec téléchargement en secours | Ouvre le vrai menu de partage du téléphone pour envoyer le fichier sur WhatsApp. |

Plusieurs détails ont été traités spécialement pour **Safari sur iPhone et Mac** :

- un clic sur un champ ne sélectionnait pas son contenu ;
- sur un Mac en clavier AZERTY, les chiffres tapés sans Maj donnaient `& é " ' (` : ils sont convertis en chiffres ;
- certaines fonctions d'affichage, comme `zoom`, ne marchaient pas bien.

Ces points ont été testés avec le moteur WebKit.

## Captures

| Ordinateur | Séries de numéros |
|---|---|
| <img src="docs/captures/ordinateur.png" width="480" alt="Version ordinateur"> | <img src="docs/captures/mobile-series.png" width="230" alt="Choix de la série de numéros"> |

## Structure

```
index.html              l'application complète (HTML, CSS, JS, bibliothèques incluses)
manifest.webmanifest    nom, couleurs et icônes pour l'installation
sw.js                   service worker (mode hors-ligne)
icone-*.png             icônes de l'application
netlify.toml            configuration de l'hébergement
docs/captures/          captures d'écran du README
```

## Lancer en local

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

On peut aussi ouvrir directement `index.html` dans un navigateur. Dans ce cas, l'installation et le mode hors-ligne ne sont pas actifs.

## Mise à jour

L'hébergement Netlify est relié à ce dépôt : chaque `git push` sur `main` met le site à jour. Pensez à **changer le numéro de version `CACHE` dans `sw.js`** pour que les téléphones téléchargent la nouvelle version.

## Crédits

- Développement : Alhassane Kaba
- Bibliothèques : [html2canvas](https://html2canvas.hertzen.com/) et [jsPDF](https://github.com/parallax/jsPDF), toutes deux sous licence MIT.
- Logo et identité visuelle : © CKD DECOR MULTISERVICES, utilisés avec l'accord de l'entreprise.
