export default async function Docs({params,}:{params : Promise<{slug:string[]}>;}){
    const {slug} = await params;
    if (slug.length === 2) {
        return (<h1> viewing docs for feature {slug[0]} and  {slug[1]}  </h1>
        );
    } else if (slug?.length === 1){
        return <h1>view for feature {slug[0]} concept {slug[1]} </h1>
    }
    return <h1> Docs home page</h1>;
}
// corrrespond à n'importe quel url avec des documents dans le chemin c'est parfait pour les sites de documentation là ou on veut conserver la mise en page de base nous pouvons reduire cela a deux fichier un pour feature et concept etant donne qu'il partage la mm mise en page slug est un terme courant il correspond à n'importe quel url slug est un tableau de chaine  //