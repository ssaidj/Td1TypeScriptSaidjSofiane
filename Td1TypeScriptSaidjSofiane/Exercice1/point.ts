export class Point {

    //Constructeur
    constructor(private _abs: number, private _ord: number){}

    //Getters et Setters
    getabs(abs: number){
        return this._abs;
    }
    setabs(value: number){
        this._abs = value;
    }


    getord(ord: number){
        return this._ord;
    }
    setord(value: number){
        this._ord = value;
    }

    //Méthode pour calculer la distance entre 2 points
    calculerDistance(p: Point): number{
        return Math.sqrt(Math.pow(this._abs - p._abs, 2) + Math.pow(this._ord - p._ord, 2));
    }

    //Méthode static pour calculer la distance entre 2 points
    static distance(x1: number, x2: number, y1: number, y2: number) {
        return Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2));
    }

    //Méthode pour calculer le milieu
    calculerMilieu(p: Point): Point{
        const xM=(this._abs + p._abs) / 2;
        const yM=(this._ord + p._ord) / 2;
        return new Point(xM,yM);
    }

}