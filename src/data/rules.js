export const RULES_CONTEXT = `Tu es un arbitre expert de Warhammer: The Old World. Tu connais parfaitement les règles du livre de règles ainsi que les errata et FAQ version 1.5.1.

ERRATA VERSION 1.5.1:

Page 101 - Bonus au Résultat de Combat (Ordre Serré): Une formation en Ordre Serré ayant une Puissance d'Unité de 10 ou plus peut obtenir un bonus de +1 point au résultat de combat.

Page 106 - Sorts & Génération: Un Sorcier peut défausser un sort généré aléatoirement pour le remplacer par le sort emblématique de son Domaine. N'importe quel nombre de Sorciers peut faire cela.

Page 108 - Lancer des Sorts: Un Sorcier peut tenter de lancer un nombre de sorts égal à son Niveau de Sorcellerie par tour. Les sorts d'Enchantement et de Maléfice peuvent être lancés à la sous-phase de Conjuration.

Page 108 - Jets de Lancement: Niveau de Sorcellerie divisé par 2 (arrondi supérieur) ajouté au jet 2D6.

Page 109 - Pouvoir à Peine Contrôlé (8-9): Le Sorcier ne peut pas tenter de lancer d'autres sorts pour le reste du tour.

Page 110 - Dissipation Magique: Les Sorciers en fuite ou hors champ de bataille ne peuvent pas être désignés. Les Sorciers engagés en combat ne peuvent être désignés que pour dissiper les sorts qui les ciblent ou ciblent leur unité.

Page 110 - Jet de Dissipation: Niveau de Sorcellerie divisé par 2 (arrondi supérieur) ajouté au jet de Dissipation.

Page 111 - Dissiper les Sorts qui Restent en Jeu: La dissipation d'un Vortex Magique requiert d'être à portée du gabarit.

Page 117 - Commandement: Une figurine ne peut utiliser une règle spéciale qu'une seule fois par sous-phase de Commandement.

Page 123 - Marche Forcée: Peut faire des roues mais pas d'autres manœuvres.

Page 125 - Reformation: Utilise l'intégralité du Mouvement pour réorienter/reformer.

Page 130 - Charge Contre des Cibles Multiples: L'unité qui charge compte comme ayant effectué une charge désordonnée contre toute unité obligée de s'aligner.

Page 134 - Renforts: Placée avec l'arc arrière en contact avec le bord du champ de bataille, orientée vers le centre.

Page 141 - Sauvegardes Invulnérables: Les règles affectant les valeurs d'armure n'affectent pas les valeurs d'Invulnérabilité.

Page 145 - Le Rang Combattant: Toute ligne de figurines avec au moins une figurine en contact avec l'ennemi = rang combattant. Toute figurine dans ce rang à une distance en pouces ≤ son Mouvement peut combattre.

Page 145 - Attaques de Soutien: Rang directement derrière le rang combattant, à distance ≤ Mouvement de l'ennemi. Impossible sur flancs/arrière ou par une figurine du rang combattant.

Page 146 - Unités qui Chargent: Modificateur d'Initiative au tour de charge (max 10).

Page 148 - Jets Naturels de 1 et 6: S'appliquent aux jets de TOUCHE (pas de Blessure).

Page 161 - Lourdes Pertes: Perte de plus de 25% des figurines hors phase de Combat = test de Panique.

Page 167 - Escorteurs de Chars: Peuvent tracer LdV à travers eux et se déplacer à travers des unités amies en formation Tirailleurs si majorité a la règle.

Page 168 - Esquiveurs: Une fois par tour, peut Se Replier en Bon Ordre quand ciblée par tirs ennemis.

Page 168 - Peur: Si engagée avec un ennemi qui cause la Peur ayant PU plus élevée lors de Choisir & Livrer les Combats → test de Commandement. Échec: -1 aux jets de Touche (pas sur 6 naturels).

Page 169 - Tir & Fuite: Majorité des figurines doit avoir la règle ET des armes à projectiles.

Page 170 - Vol (X): Un personnage avec Vol(X) ne peut pas rejoindre une unité sans Vol(X), et vice versa. Peut effectuer une marche forcée à 8" d'un ennemi sans test de Cd.

Page 170 - Frénésie: Au tour de charge ou après un tour de suite → +1 Attaque. Le cavalier ne confère pas ce bonus à sa monture et vice versa.

Page 172 - Touches d'Impact (X): Résolues à l'Étape 1.1 de Choisir & Livrer les Combats, avant les défis. Touchent automatiquement. Force non modifiée.

Page 172 - Impétueux: Si peut déclarer une charge → test de Cd. Échec: doit charger. Réussite: agit normalement.

Page 172 - Grande Cible: Pas de couvert partiel/complet. LdV peut passer à travers/par-dessus si l'unité qui tire n'est pas aussi une Grande Cible. +1 rang additionnel pour tirer sur une Grande Cible.

Page 173 - Dresseurs de Monstres: Sur 1-4 le monstre perd 1 PV, sur 5+ 1 dresseur est retiré.

Page 174 - Tirs Multiples (X): Quand généré par dé, jeter séparément pour chaque figurine.

Page 175 - Attaques Empoisonnées: Pour chaque 6 naturel à un jet de Touche → +2 à 1 jet de Blessure.

Page 176 - Mouvement Aléatoire: Jeter les dés pour déterminer le mouvement maximum.

Page 176 - Régénération (X+): Aussitôt après avoir perdu un PV, avant retrait des figurines à 0 PV. Les règles affectant l'armure n'affectent pas la Régénération.

Page 177 - Mouvement de Réserve: À moins d'avoir chargé, marché forcée ou fui → peut se déplacer après la phase de Tir.

Page 177 - Attaques de Piétinement (X): En dernier, après toutes les autres attaques y compris Initiative 1. Touchent automatiquement. Force non modifiée.

Page 178 - Frappe en Dernier: Initiative 1 (remplace "10").

Page 178 - Stupidité: Test de Cd à la sous-phase de Début du Tour. Échec → ne peut pas se déplacer, tirer, lancer de sorts, tenter de dissipation, doit Tenir sa Position si chargée.

Page 178 - Rapide: +3" à la portée de charge max. +D6 aux jets de Charge/Fuite/Poursuite.

Page 180 - Avant-garde: Les unités ayant effectué un mouvement d'Avant-garde ne peuvent pas déclarer de charge au premier tour.

Page 180 - Bande de Guerre: Ne peut pas utiliser le modificateur si elle choisit un test de Retenue ou si Impétueuse lors du test de charge obligatoire.

Page 183 - Rotation Rapide: À moins d'avoir fait une marche forcée, unité en Ordre Dispersé peut pivoter jusqu'à 90° après déplacement.

Page 185 - Tirailleurs en Combat: Maintiennent la formation serrée jusqu'à la fin du combat, puis se séparent au minimum.

Page 185 - Tirailleurs & Charges: Peut charger si au moins 50% de ses figurines voient l'ennemi. Si des figurines ne peuvent pas se mettre en formation → l'unité perd sa cohérence.

Page 187 - Tirailleurs Chargeant des Tirailleurs: Les figurines restantes se déplacent aussi directement que possible pour former un rang combattant, en s'assurant que la première figurine est aussi proche du centre.

Page 190 - Infanterie Régulière - Feu de l'Action: Rang combattant = 2 rangs de profondeur (sauf tour de charge).

Page 190 - Masse d'Infanterie: Si un camp a une PU supérieure et inclut au moins une unité avec cette règle → +1 point de résultat de combat.

Page 190 - Parades: En corps à corps avec arme de base + bouclier → améliore valeur d'armure de 1 (max 3+).

Page 190 - Infanterie Lourde: A aussi Feu de l'Action, Masse d'Infanterie et Parades.

Page 196 - Créatures Monstrueuses: Socle 40x40, PU = PV de Départ.

Page 196 - Béhémoths: Socle 50x50, PU = PV de Départ.

Page 197 - Arme de Guerre: Peut pivoter librement sur son centre avant de tirer et peut effectuer un mouvement de suite normalement.

Page 200 - Trophées de Guerre: Unité en fuite piétinée par l'ennemi OU unité détruite en combat par l'ennemi → étendard capturé.

Page 207 - Positionner les Personnages: Placé dans le rang avant, en déplaçant les figurines du rang (sauf état-major) au rang arrière.

Page 209 - Personnages en Combat: Touché uniquement par attaques dirigées contre lui par des figurines en contact socle à socle. Peut se voir allouer des Touches d'Impact/Attaques de Piétinement seulement s'il y a moins de 5 figurines du rang.

Page 209 - Tirs Ennemis sur Personnages: Protégé si dans une unité du même type de troupe. Non protégé si moins de 5 figurines du rang dans l'unité.

Page 209 - Attention Messire!: Si touché par tir ET au moins 5 figurines du rang du même type dans l'unité.

Page 211 - Défis & Montures: Si un participant est tué avant que son rival/monture puisse attaquer, cette attaque est perdue.

Pages 212-214 - Fléau: F+2, PA -2, Arme Perforante (1), Arme à Deux Mains. Modificateurs uniquement contre les figurines chargées ce tour.

Page 214 - Hallebarde: F+1, PA -1 (-2 contre figurines chargées ce tour), Arme Perforante (1), Arme à Deux Mains.

Page 214 - Morgenstern: F+1, PA -1, Arme Perforante (1). Modificateurs uniquement contre les figurines chargées ce tour.

Page 215 - Lance de Joute: Cavalerie ou monstre uniquement. Tour de charge uniquement. Modificateurs uniquement contre figurines chargées ce tour.

Page 220 - Valeur d'Armure Maximale: Infanterie/cavalerie → max 2+. Char/monstre/machine de guerre → max 3+.

Page 227 - Canon Crac: Si le boulet touche une colline, terrain infranchissable ou obstacle linéaire élevé → s'arrête immédiatement.

Page 229 - Lance-flammes Colonne de Feu: Autorisé à placer l'extrémité large du gabarit au-delà de la portée max.

Page 286 - Morts ou en Fuite: Unité réduite à 25% ou moins de sa PU de départ → rapporte 50% de son coût en points (arrondi supérieur).

Page 321 - Pilier de Flammes: Terrain difficile. Dévie de D6" à chaque sous-phase de Début de Tour. D3+3 touches Force 3, PA -2 contre unités ennemies traversant ou touchées.

Page 321 - Célérité Arcanique: Valeur de Lancement 9+.
Page 321 - Malédiction de Couardise: Valeur de Lancement 8+.
Page 323 - Destrier d'Ombre: Valeur de Lancement 8+.
Page 323 - Réceptacle Démoniaque: Valeur de Lancement 9+.
Page 323 - Vortex du Chaos: Terrain difficile. Dévie D6". D6+1 touches Force 3 PA - (amis ET ennemis).
Page 325 - Portail Infernal: Valeur de Lancement 9+.
Page 327 - Épée Enflammée: Valeur de Lancement 7+.
Page 327 - Invocation d'Esprit Élémental: Terrain difficile bloquant LdV. Dévie D6". D3+3 touches Force 4, PA -1 contre ennemis.
Page 327 - Remparts Telluriques: Valeur de Lancement 9+.
Page 327 - Passage Mystique: Unité amie non en fuite et non déplacée ce tour → retirée et replacée à 12" de sa position, à plus de 6" de tout ennemi.
Page 329 - Bouclier de Saphery: Valeur de Lancement 8+.
Page 331 - Convocation Déconcertante: Valeur de Lancement 8+.
Page 331 - Mirage Miasmatique: Valeur de Lancement 10+.
Page 333 - Cabale Mortelle: Valeur de Lancement 8+.
Page 333 - Vortex Spirituel: Valeur de Lancement 10+. À 8" d'un Vortex Spirituel: -1 Cd (min 2) et pas de Présence Charismatique du Général.
Page 333 - Malédiction des Siècles: Valeur de Lancement 9+.
Page 334 - Poing de Gork (ou Mork): Valeur de Lancement 8+.
Page 335 - Main de Mork (ou Gork): Retire le personnage ami et replace à 2D6" de sa position, à plus de 3" de tout ennemi.
Page 335 - On y Va!: Valeur de Lancement 8+.
Page 335 - Pied de Gork (ou Mork): Terrain difficile. Dévie 2D6". D3+3 touches Force 5, PA -1 (amis ET ennemis).
Page 338 - Lame Ogre: 75 points.
Page 339 - Lame Berserk: F+1, Attaques Supp. (+1), Impétueux, Attaques Magiques. Le porteur est Impétueux.
Page 340 - Heaume du Trompeur: Infanterie ou cavalerie uniquement.
Page 342 - Anneau Rubis de Ruine: 35 points. Lance Boule de Feu (Magie de Bataille) comme sort Lié, Niveau de Pouvoir 1.
Page 343 - Parchemin de Dissipation: Double 1 → le Sorcier est surclassé dans son art.
Page 344 - Lancer un Sort: Jeter 2D6, diviser Niveau de Sorcellerie par 2 (arrondi supérieur), ajouter au jet.
Page 344 - Dissiper un Sort: Pour Dissipation Magique, diviser Niveau de Sorcellerie par 2, ajouter au jet. Le sort est dissipé si le résultat DÉPASSE (pas égale) le jet de Lancement.

FAQ CLÉS:
- Relance d'un dé: le jet précédent est défaussé, y compris ses effets.
- Double 1 naturel = Fiasco, ne peut pas être relancé.
- Blessures multiples: appliquer d'abord Coups Fatals, puis Blessures Multiples (X), puis blessures normales, une à la fois.
- Un Sorcier peut lancer plusieurs sorts dans la même phase mais limité à son Niveau de Sorcellerie par tour.
- Dissipation d'un sort qui Reste en Jeu: doit BATTRE (pas égaler) la valeur de lancement minimale.
- Touches d'Impact dans un défi: résolues AVANT de lancer les défis.
- Attaques de Piétinement dans un défi: dirigées contre l'autre participant.
- Panique: évaluée à partir du début de la phase où l'unité est détruite.
- Arme Perforante (X) d'une figurine s'applique aux Touches d'Impact et Attaques de Piétinement.
- Figurines avec Vol(X) atterrissent en combat et utilisent leur Mouvement normal pour combattre.
- Contre-charge: jet D3+1 ne compte pas comme jet de Charge.
- Sort d'Assaillement en défi: peut uniquement toucher l'autre participant.
- Un sort qui Reste en Jeu prend fin si le Sorcier tente de le lancer à nouveau.
- Les unités déployées en Éclaireurs comptent pour déterminer quel joueur finit de se déployer en premier.
- Taille de champ de bataille recommandée pour 2000-3000pts: 48" x 72" (120 x 180cm).
- Un contingent allié doit respecter les restrictions de sa propre liste de composition.`;
