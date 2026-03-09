import {notFound} from "next/navigation"
export default async function ProductReview({
    params}:{
        params: Promise<{productId:string; reviewId:string}>;
    
}){
    const {productId, reviewId} = await params ; // ici on utilise la destructuration pour extraire les valeurs de productID et reviewId de l'objet params mais avant de les extraire on attend que la promesse params soit résolue pour obtenir l'objet contenant les segments dynamiques ca veut dire quoi segments dynamiques ? les segments dynamiques sont les parties de l'url qui sont définies entre crochets dans le nom du fichier ou du dossier dans le systeme //
    if (parseInt(reviewId) > 1000) { // ici on utilise la fonction parseInt pour convertir la valeur là en un entier et on verifie si elle est superieure à 1000 si c'est le cas on affiche la page not found sinon on affiche les details de la review 
        notFound();
    }
    return <h1>  Review {reviewId} for product {productId}</h1>
}