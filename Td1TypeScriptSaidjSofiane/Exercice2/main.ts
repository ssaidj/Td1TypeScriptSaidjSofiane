import { Stagiaire } from "./Stagiaire";
import { Formation } from "./Formation";

// Création de 3 stagiaires
const s1 = new Stagiaire("Ali", [12, 15, 14]);
const s2 = new Stagiaire("Sara", [17, 18, 19]);
const s3 = new Stagiaire("Karim", [10, 9, 11]);

// Création de la formation
const formation = new Formation("Développement Web", 30, [s1, s2, s3]);

// Tests des méthodes
console.log("Moyenne de la formation :", formation.calculerMoyenneFormation());
formation.afficherNomMax();
formation.afficherMinMax();
formation.trouverMoyenneParNom("Sara");
formation.trouverMoyenneParNom("Yanis");
