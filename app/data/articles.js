export let articles = [
{ id: "1", titre: "Découvrir Next.js", contenu: "Next.js est un framework construit sur React..."},
{ id: "2", titre: "Les Server Components", contenu: "Un concept central de l'App Router..." },
{ id: "3", titre: "Le routing par fichiers", contenu: "Chaque dossier devient une route..." }
]
export function ajouterArticleAuTableau(nouvelArticle){
    articles.push(nouvelArticle)
}