import { ajouterArticle } from "../actions";

 export default function NouvelArticle(){
    return(
        <div>
            <h2>formulaire d'ajout d'un article</h2>
            <form action={ajouterArticle} className="formulaire-ajout">
                <input type="text" name="titre" placeholder="titre de l'article" required />
                <textarea name="contenu" id="" placeholder="contenu" required></textarea>
                <button type="submit">publier l'article</button>
            </form>
        </div>
    )
 }