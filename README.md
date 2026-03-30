# Dragon Blast Z
<br>

## Jeu Shoot'em Up en TypeScript


## Equipe 7

## Réalisé par :
<br>

- **Salah Eddine Houaidj**
- **Kylian Allard Guerente**
- **Isshak Abdelali**

<br>

---

<br>

**Ce jeu sur l'univers de Dragon Ball est là pour vous montrer ce qu'est un vrai Shoot'em Up, vous incarnez Goku et suivez l'histoire de l'Anime original !
Vous pouvez également vous affronter en multijoueur pour savoir qui obtiendra le plus haut score !**
<br>


---


## Sommaire

- [Dragon Blast Z](#dragon-blast-z)
  - [Jeu Shoot'em Up en TypeScript](#jeu-shootem-up-en-typescript)
  - [Equipe 7](#equipe-7)
  - [Réalisé par :](#réalisé-par-)
  - [Sommaire](#sommaire)
    - [Lancement](#lancement)
    - [Diagramme de séquences](#diagramme-de-séquences)
    - [Difficultés techniques](#difficultés-techniques)
    - [Points d'amélioration](#points-damélioration)
    - [Nos fiertés](#nos-fiertés)

---

### Lancement

Pour lancer le jeu, utilisez les commandes suivantes dans la racine du projet :

Installez NodeJS, si vous ne l'avez pas :
```bash
npm i
``` 

Lancez le serveur :
```bash
npm run server
```

Lancez le client :
```bash
npm run client:start
```

---

### Diagramme de séquences

![Diagramme de séquence](./public/images/README%20images/Diagramme_de_séquence.png)

Ce diagramme de séquence comporte toutes les intéractions suivantes :

- Client-Serveur pour se connecter avec son pseudo

- Client-Serveur pour lancer l'affichage du jeu
- Serveur-Game pour lancer le jeu

- Client-Serveur pour se déplacer et afficher ses déplacements
- Serveur-Game pour mettre à jour la position du joueur

- Client-Serveur pour attaquer et afficher les projectiles correspondants
- Serveur-Game pour créer le projectile et envoyer ses positions

- Client-Serveur pour déconnexion
- Serveur-Game pour supprimer le joueur déconnecté

- Serveur-Game pour réinitialiser le jeu en cours

---

### Difficultés techniques

1. Architecture Client-Serveur

Notre architecture Client-Serveur a été mise en place trop tard, il a fallu alors refaire notre répertoire de projet. \
Heureusement la migration de nos donnéees et fonctions a été assez rapide et nous avons pu reprendre le développement.

Cela correspondait principalement à migrer les données de game.ts dans un autre fichier server, ici index.ts

2. Multijoueur Local Only

Nous avions vu tard que le multijoueur n'était que disponible en localhost sur la même machine. \
Heureusement le fix était assez simple et rapide : il suffisait de changer la référence dans le socket. \
Plus de peur que de mal.

--- 

### Points d'amélioration

**Notre projet a beaucoup souffert de problèmes de communication, c'est le problème principal.**\
Nous avions bien commencé lors des premières semaines, or lors des dernières semaines nous avons eu beaucoup de mal à se répartir les tâches et à savoir exactement ce qu'il manquait.

**Un autre problème majeur, du moins pour Kylian, a été que la motivation a été détruite quasiment dès le début**.

> "J'avais préparé une bonne partie du travail pour mon groupe original pendant les vacances, j'avais préparé pleins de D.A, j'avais déjà assigné des tâches en fonction des puissances et faiblesses de chacun. \
\
Puis j'ai été mis dans un autre groupe, j'étais totalement démotivé alors que le projet n'avait même pas encore commencé."

Je pense que les problèmes sont issus d'un mélange de toutes les circonstances dans lesquels elles se sont déroulées :

- Notre équipe a été créé sur le coup car forcé par la taille des équipes 
- Le Burn Out de Kylian vers la fin du projet
- La fatigue générale à cause des emplois du temps
- Les projets, SAE, DS et CTP simultanés qui ne laisse pas de place au repos
- Le fait de devoir gérer 2 SAE en simultanées dans des équipes differentes a aussi pu etre une source de probleme notamment au niveau de la gestion de celles ci.
   

Si ce projet se serait déroulé dans un contexte différent, les problèmes de communication et de motivation ne seraient probablement pas survenus.

---

### Nos fiertés

Notre plus grande fierté est que nous avons à nos yeux beaucoup respecté la D.A et l'oeuvre d'Akira Toriyama, nous avons fait notre maximum pour respecter les Sprites, les fonds et les logos.
Le visuel de notre jeu est ce qui fait la force de notre projet, il n'a peut-être pas le plus de feature mais j'aime le regarder.

---
<br>

**FIN DE RAPPORT**

<br>

![GIF de fin](./public/images/README%20images/end.gif)