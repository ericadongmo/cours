export default async function ProductDetails({params,
// le async est un mot clé qui permet de ddemander au serveur dattendre 
//  chaque page recoit des parametres de route via la propriété params 
}:{
    params:Promise<{productId: string}>; // le type de parametre est une promesse qui aboutit à un objet qui contient les segmnents dynamiques sous forme de paire clé valeur
}) {
    const productId = (await params).productId; // ici on cree une variable pour stocker le resultat 
    return <h1>  Details about product {productId}</h1>;
}

