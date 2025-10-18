import { Adresse } from "./Adresse";

export class Personne {
  private _nom: string;
  private _sexe: string;
  private _adresses: Adresse[];

  constructor(nom: string, sexe: string, adresses: Adresse[]) {
    this._nom = nom;
    this._sexe = sexe;
    this._adresses = adresses;
  }

  // Getters et Setters
  get nom(): string {
    return this._nom;
  }
  set nom(value: string) {
    this._nom = value;
  }

  get sexe(): string {
    return this._sexe;
  }
  set sexe(value: string) {
    if (value !== "M" && value !== "F") {
      throw new Error("Le sexe doit être 'M' ou 'F'");
    }
    this._sexe = value;
  }

  get adresses(): Adresse[] {
    return this._adresses;
  }
  set adresses(value: Adresse[]) {
    this._adresses = value;
  }
}
