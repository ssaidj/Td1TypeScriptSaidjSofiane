import {Stagiaire} from "./Stagiaire";

export class Formation {
    //Constructeur
    constructor(private _intitulé: string, private _nbrJours: number, private _stagiaires: Stagiaire[]){
    }

    //Getters et Setters
        get intitulé() : string{
            return this._intitulé;
        }
        set intitulé(intitulé: string){
            this._intitulé = this.intitulé;
        }
    
    
        get nbJours() : number{
            return this._nbrJours;
        }
        set nbJours(nbJours: number){
            this._nbrJours = this.nbJours;
        }
    

        get stagiaires() : Stagiaire[]{
            return this._stagiaires;
        }
        set stagiaires(stagiaires: Stagiaire[]){
            this._stagiaires = this.stagiaires;
        }


        //Méthode pour calculer la moyenne d'un stagiaire
        public calculerMoyenneFormation(): number {
            if (this._stagiaires.length===0) return 0;
            const sommeMoyennes=this._stagiaires.reduce((acc,stagiaire)=>acc+stagiaire.calculerMoyenne(), 0);
            return sommeMoyennes/this._stagiaires.length;
        }

        // Méthode pour retrouver la position de la meilleur moyenne d'un stagiaire
        public getIndexMax(): number {
        if (this._stagiaires.length===0) return 0;
        let indexMax=0;
        let maxMoyenne=this._stagiaires[0].calculerMoyenne();
        for(let i=1;i<this._stagiaires.length;i++){
            const moyenneActuelle=this._stagiaires[i].calculerMoyenne();
            if (moyenneActuelle>maxMoyenne) {
                maxMoyenne=moyenneActuelle;
                indexMax=i;
            }
        }
        return indexMax;
        }

        //Méthode pour afficher le nom meilleur stagiaire
        public afficherNomMax(): void {
            const indexMax=this.getIndexMax();
            if(indexMax!==-1){
                console.log(`Le meilleur stagiaire est : ${this._stagiaires[indexMax].nom} avec une moyenne de ${this._stagiaires[indexMax].calculerMoyenne()}`);
            }else{
                console.log("Aucun stagiaire dans la formation");
            }
        }

        //Méthode pour afficher la note minimale du meilleur stagiaire
        public afficherMinMax(): void {
            const indexMax=this.getIndexMax();
            if(indexMax!==-1){
                const meilleurStagiaire=this._stagiaires[indexMax];
                const noteMin=meilleurStagiaire.trouverMin();
                console.log(`La note minimale du meilleur stagiaire ${meilleurStagiaire.nom} est : ${noteMin}`);
            } else {
                console.log("Aucun stagiaire dans la formation");
            }
        }


        //Méthode pour la moyenne d'un stagiaire
        public trouverMoyenneParNom(nom: string): void{
            const stagiaireTrouve=this._stagiaires.find(stagiaire=>stagiaire.nom.toLowerCase()===nom.toLowerCase());
            if(stagiaireTrouve){
                console.log(`la moyenne de ${nom} est : ${stagiaireTrouve.calculerMoyenne().toFixed(2)}`);      
            }else{
                console.log(`Stagiaire avec le nom ${nom} nom trouvé`);
            }
        }

}