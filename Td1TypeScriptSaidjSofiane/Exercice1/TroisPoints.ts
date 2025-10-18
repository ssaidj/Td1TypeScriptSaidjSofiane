import { Point } from "./point";
export class TroisPoints {

    //Constructeur
    constructor(private _premier: Point, private _deuxieme: Point, private _troisieme: Point){}

    //Getters et Setters
    get premier() : Point{
        return this.premier;
    }
    set premier(value: Point){
        this.premier = value;
    }


    get deuxieme() : Point{
        return this.deuxieme;
    }
    set deuxieme(value: Point){
        this.deuxieme = value;
    }


    get troisieme() : Point{
        return this.troisieme;
    }
    set troisieme(value: Point){
        this.troisieme = value;
    }

    //Méthode pour tester l'alignement
    testerAlignment(): boolean {
        const AB = this._premier.calculerDistance(this._deuxieme)
        const AC = this._premier.calculerDistance(this._troisieme)
        const BC = this._deuxieme.calculerDistance(this._troisieme)
        return Math.abs(AB-(AC+BC))<0.001 ||
               Math.abs(AC-(AB+BC))<0.001 ||
               Math.abs(BC-(AB+AC))<0.001;
    }

    //Méthode pour savoir si c'est un triangle isocele
    estIsocele(): boolean {
        const AB = this._premier.calculerDistance(this._deuxieme)
        const AC = this._premier.calculerDistance(this._troisieme)
        const BC = this._deuxieme.calculerDistance(this._troisieme)
        return Math.abs(AB-AC)<0.001 ||
               Math.abs(AB-BC)<0.001 ||
               Math.abs(AC-BC)<0.001;
    }
}
