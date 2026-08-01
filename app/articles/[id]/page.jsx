import Link from 'next/link'
import { articles } from '../../data/articles'
export default async function PageArticle({ params }) {
const { id } = await params
const article = articles.find((a) => a.id === id)
if (!article) {
return <p>Article introuvable.</p>
}
return (
<div>
<Link href="/articles">← Retour à la liste</Link>
<h1>{article.titre}</h1>
<p>{article.contenu}</p>
</div>
)
}