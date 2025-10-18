import { Adresse } from "./Adresse";
import { Personne } from "./Personne";
import { ListePersonnes } from "./ListePersonnes";

// Création des adresses
const a1 = new Adresse("Rue des Fleurs", "Paris", "75000");
const a2 = new Adresse("Avenue du Soleil", "Lyon", "69000");
const a3 = new Adresse("Rue de la Mer", "Marseille", "13000");

// Création des personnes
const p1 = new Personne("Ali", "M", [a1]);
const p2 = new Personne("Sara", "F", [a2]);
const p3 = new Personne("Karim", "M", [a3, a1]);

// Liste des personnes
const liste = new ListePersonnes([p1, p2, p3]);

// 🔍 Tests
console.log("Recherche par nom (Sara) :", liste.findByNom("Sara"));
console.log("Code postal 75000 présent ? :", liste.findByCodePostal("75000"));
console.log("Nombre de personnes à Paris :", liste.countPersonneVille("Paris"));

// Modification du nom
liste.editPersonneNom("Ali", "Aliou");
console.log("Nom modifié :", liste.findByNom("Aliou"));

//  Modification de la ville pour une personne
liste.editPersonneVille("Karim", "Toulouse");
console.log("Adresses de Karim après changement :", liste.findByNom("Karim")?.adresses);
