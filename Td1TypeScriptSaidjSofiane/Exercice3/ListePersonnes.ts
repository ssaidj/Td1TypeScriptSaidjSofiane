import { Personne } from "./Personne";

export class ListePersonnes {
  private _personnes: Personne[];

  constructor(personnes: Personne[]) {
    this._personnes = personnes;
  }

  // Getters et Setters
  get personnes(): Personne[] {
    return this._personnes;
  }
  set personnes(value: Personne[]) {
    this._personnes = value;
  }

  //  Trouver une personne par nom
  findByNom(s: string): Personne | null {
    return this._personnes.find(p => p.nom === s) || null;
  }

  //  Vérifier si une personne a une adresse avec un code postal donné
  findByCodePostal(cp: string): boolean {
    return this._personnes.some(p =>
      p.adresses.some(a => a.codePostal === cp)
    );
  }

  //  Compter le nombre de personnes habitant dans une ville donnée
  countPersonneVille(ville: string): number {
    return this._personnes.filter(p =>
      p.adresses.some(a => a.ville === ville)
    ).length;
  }

  //  Modifier le nom d'une personne
  editPersonneNom(oldNom: string, newNom: string): void {
    this._personnes.forEach(p => {
      if (p.nom === oldNom) {
        p.nom = newNom;
      }
    });
  }

  //  Modifier la ville de toutes les adresses d’une personne donnée
  editPersonneVille(nom: string, newVille: string): void {
    this._personnes.forEach(p => {
      if (p.nom === nom) {
        p.adresses.forEach(a => {
          a.ville = newVille;
        });
      }
    });
  }
}
