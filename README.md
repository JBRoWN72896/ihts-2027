# Vœux IHTS 2027

Petite appli web pour recueillir les mois où chaque agent souhaite placer ses IHTS
(10 JS + 8 NS, maximum 2 par mois) sur la période février 2027 à janvier 2028.

- **Ma saisie** : chaque agent choisit son nom et répartit ses gardes mois par mois.
- **Équipe** : tableau de tout le monde, statut (complet, incomplet, non saisi), export Excel.
- **Par mois** : nombre de JS/NS demandés chaque mois et qui les a demandés.

Contenu du dépôt :

| Fichier | Rôle |
|---|---|
| `index.html` | L'appli (ne pas modifier) |
| `config.js` | **Le seul fichier à modifier** : noms, date limite, clés Supabase |
| `supabase.sql` | Script qui crée la base de données |

---

## Étape 1 : créer la base de données (Supabase, gratuit, environ 10 min)

1. Aller sur https://supabase.com et créer un compte (possible avec le compte GitHub).
2. **New project** : nom `ihts`, choisir un mot de passe (à garder), région **West EU (Paris)**. Valider et attendre 1 à 2 minutes.
3. Menu de gauche **SQL Editor**, puis **New query**. Coller tout le contenu de `supabase.sql`, cliquer **Run**. Le message « Success » doit apparaître.
4. Menu **Project Settings**, puis **API Keys** (ou **Data API**) :
   - copier l'**URL du projet** (du type `https://abcdefgh.supabase.co`) ;
   - copier la clé **publishable** (ou **anon public**). Ne jamais utiliser la clé « secret » ou « service_role ».

## Étape 2 : remplir `config.js`

Ouvrir `config.js` et compléter :

```js
supabaseUrl: "https://abcdefgh.supabase.co",
supabaseKey: "sb_publishable_xxxxxxxx",   // ou la longue clé anon "eyJ..."
agents: ["DUPONT", "MARTIN", ...],         // les 12 noms
dateLimite: "",                            // vide = pas de date limite
```

Tant que `supabaseUrl` est vide, l'appli tourne en **mode démo** (saisies gardées sur l'appareil seulement). Pratique pour tester.

## Étape 3 : mettre en ligne sur GitHub Pages

1. Sur GitHub : **New repository**, nom `ihts-2027`, visibilité **Public**, cocher « Add a README » n'est pas nécessaire. Créer.
2. Cliquer **uploading an existing file**, glisser les 4 fichiers (`index.html`, `config.js`, `supabase.sql`, `README.md`), puis **Commit changes**.
3. **Settings** puis **Pages** : Source = **Deploy from a branch**, Branch = **main**, dossier **/ (root)**. Enregistrer.
4. Après 1 à 2 minutes, l'appli est en ligne à l'adresse :
   `https://VOTRE-PSEUDO.github.io/ihts-2027/`

C'est ce lien à envoyer aux collègues (WhatsApp, mail...). Sur téléphone, « Ajouter à l'écran d'accueil » le transforme en icône.

## Modifier plus tard

Pour changer un nom ou la date limite : sur GitHub, ouvrir `config.js`, cliquer sur le crayon, modifier, **Commit changes**. La mise à jour est en ligne en 1 minute.

## Récupérer les résultats

Onglet **Équipe**, bouton **Exporter pour Excel (CSV)**. Le fichier s'ouvre directement dans Excel (une colonne JS et une colonne NS par mois).

## Bon à savoir

- **Mise en veille Supabase** : un projet gratuit sans aucune visite pendant 7 jours est mis en pause. Pendant la collecte, les visites le maintiennent actif. S'il est en pause, se connecter sur supabase.com et cliquer **Restore project** : les données sont conservées.
- **Pas de mot de passe** : comme convenu, n'importe qui ayant le lien peut voir et modifier les vœux. Si une date est indiquée dans `dateLimite`, la saisie se verrouille après ce jour (vide = toujours ouvert).
- **Réinitialiser l'année suivante** : dans Supabase, **Table Editor**, table `ihts`, sélectionner toutes les lignes et les supprimer ; puis changer `debut` et `dateLimite` dans `config.js`.
