export class Stagiaire {
    private _nom:string;
    private _notes:number[];

    //Constructeur
    constructor(nom: string, notes: number[]){
        this._nom=nom;
        this._notes=notes;
    }

    //Getters et Setters
    public get nom(): string {
        return this._nom;
    } 
    public get notes(): number[] {
        return this._notes;
    }
    public set nom(nom:string){
        this._nom=this.nom;
    }
    public set notes(notes:number[]){
        this._notes=this.notes;
    }

    //Méthode pour calculer la moyenne
    public calculerMoyenne():number {
        if(this._notes.length===0) return 0;
        const somme=this._notes.reduce((acc,note)=>acc+note,0);
        return somme/this._notes.length
    }

    //Méthode pour trouver la note max
    public trouverMax():number {
        if (this._notes.length===0) return 0;
        return Math.max(...this._notes);
    }

    //Méthode pour trouver la note min
    public trouverMin():number {
        if (this._notes.length===0) return 0;
        return Math.min(...this._notes);
    }


}