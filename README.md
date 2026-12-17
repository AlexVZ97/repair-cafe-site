# Repair Café – Réseau Lorraine · site de démonstration (Zola)

Site statique réalisé avec [Zola](https://www.getzola.org/) pour notre projet tutoré
(BUT Informatique DWM, IUT Nancy-Charlemagne). Il reproduit une partie de
[repair-cafes-lorraine.org](https://repair-cafes-lorraine.org/) et servira de contenu
à notre CMS.


## Lancer le site sur son ordinateur

1. Installer Zola (version 0.22 ou plus) : https://www.getzola.org/documentation/getting-started/installation/
2. Cloner le dépôt, puis dans le dossier :

```bash
zola serve
```

3. Ouvrir http://127.0.0.1:1111 — la page se recharge à chaque modification.

## Structure

| Dossier / fichier | Contenu | Responsable |
| --- | --- | --- |
| `config.toml` | Titre du site et **menu principal** | Alejandro |
| `templates/base.html` | En-tête, menu, pied de page (commun à toutes les pages) | Alejandro |
| `static/css/style.css` | Styles communs (couleurs dans `:root`) | Alejandro |
| `.github/workflows/` | Déploiement automatique et vérification des pull requests | Alejandro |
| `content/_index.md`, `content/actualites/`, `templates/index.html`, `static/js/carrousel.js` | Accueil et actualités défilantes | Ndeye Khady |
| `content/visiter/`, `content/reseau-lorraine/`, `templates/section.html`, `templates/page.html` | Pages de texte | André Alan |
| `content/repair-cafes/`, `templates/repair-cafe.html` | « Trouver un Repair Café » et fiches | F. Kinnig |

## Modèle de contenu (à respecter : le CMS en dépend)

**Actualité** – `content/actualites/<nom>.md`

```toml
+++
title = "Titre de l'actualité"
date = 2026-11-04

[extra]
image = ""                                   # ex. "images/couture.jpg"
lien = "repair-cafes/iut-nancy-charlemagne/" # page liée (facultatif)
+++
Texte court.
```

**Fiche Repair Café** – `content/repair-cafes/<nom>.md`

```toml
+++
title = "Repair Café Heillecourt"

[extra]
lieu = "Maison du temps libre"
adresse = "11 rue Gustave Lemaire"
ville = "54180 Heillecourt"
horaires = "18:00 - 20:00"
referent = "contact@exemple.fr"   # email de contact (facultatif)
+++
Description.
```

**Page** – `content/visiter/<nom>.md` ou `content/reseau-lorraine/<nom>.md`

```toml
+++
title = "La Charte"
weight = 3          # ordre dans la rubrique
+++
Texte de la page, en Markdown.
```

**Page d'accueil** – `content/_index.md`

```toml
+++
title = "Réparer plutôt que jeter !"

[extra]
pratique = [                                 # blocs « Venir à un Repair Café »
  { titre = "Gratuit et sans inscription", texte = "..." },
]
chiffres = [                                 # chiffres clés « Le réseau en 2025 »
  { valeur = "110", libelle = "bénévoles" },
]
+++
Texte d'introduction.
```

## Règles de travail

1. Une branche par tâche : `git checkout -b feature/actualites`
2. Vérifier en local avec `zola serve`, puis `git push` et ouvrir une **pull request**.
3. La pull request est vérifiée automatiquement (le site doit compiler) et relue par un autre membre.
4. Une fois fusionnée dans `main`, le site est **publié automatiquement** sur GitHub Pages.

## Mise en place (à faire une seule fois, par Alejandro)

1. Créer l'organisation GitHub et le dépôt `repair-cafe-site`, y envoyer ce dossier.
2. *Settings > Pages > Build and deployment > Source* : choisir **GitHub Actions**.
3. Le premier `push` sur `main` lance le déploiement (onglet *Actions*). L'adresse du site s'affiche dans *Settings > Pages*.
4. Inviter les membres de l'équipe et protéger `main` (*Settings > Branches*) pour imposer les pull requests.
