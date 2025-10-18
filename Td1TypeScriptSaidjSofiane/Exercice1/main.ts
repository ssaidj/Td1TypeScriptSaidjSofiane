import { Point } from "./point";
import { TroisPoints } from "./TroisPoints";

// Création de quelques points
const p1 = new Point(0, 0);
const p2 = new Point(4, 0);
const p3 = new Point(2, 0);
const p4 = new Point(2, 3);

//Tests de la classe point

console.log("Tests de la classe point");

console.log("Coordonnées de p1 :", p1);
console.log("Coordonnées de p2 :", p2);

// Test getters / setters
p1.setabs(1);
p1.setord(1);
console.log("Nouvelle position de p1 :", p1);

// Test de calcul de distance
const distance = p1.calculerDistance(p2);
console.log(`Distance entre p1 et p2 = ${distance.toFixed(2)}`);

// Test de la méthode statique
const distanceStatique = Point.distance(0, 4, 0, 0);
console.log(`Distance (méthode statique) entre (0,0) et (4,0) = ${distanceStatique.toFixed(2)}`);

// Test du calcul du milieu
const milieu = p1.calculerMilieu(p2);
console.log("Milieu entre p1 et p2 :", milieu);


//Tests de la classe TroisPoints

console.log("Tests de la classe TroisPoints");

// Cas 1 : trois points alignés
const alignés = new TroisPoints(p1, p2, p3);
console.log("Les points p1, p2 et p3 sont-ils alignés ?", alignés.testerAlignment());
console.log("Sont-ils isocèles ?", alignés.estIsocele());

// Cas 2 : triangle isocèle
const isocele = new TroisPoints(p1, p2, p4);
console.log("Les points p1, p2 et p4 sont-ils alignés ?", isocele.testerAlignment());
console.log("Sont-ils isocèles ?", isocele.estIsocele());
