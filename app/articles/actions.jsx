'use server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { ajouterArticleAuTableau } from '../data/articles'
export async function ajouterArticle(formData) {
const titre = formData.get('titre')
const contenu = formData.get('contenu')
if (!titre || !contenu) {
return
}
ajouterArticleAuTableau({
id: Date.now().toString(),
titre,
contenu,
})
revalidatePath('/articles')
redirect('/articles')
}