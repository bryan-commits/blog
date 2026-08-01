import Link from 'next/link'
import { articles } from '../data/articles'
export default function PageArticles() {
return (
 <div>
    <h2>liste des articles</h2>
    <ul>
        {
            articles.map((article)=>(
                <li key={article.id}>
                    <Link href={`/articles/${article.id}`}>{article.titre}</Link>
                </li>
            ))
        }    
    </ul>   
 </div>
)
}