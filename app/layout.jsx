import Link from 'next/link'
import './globals.css'
export const metadata = {
title: 'Mon Blog Next.js',
}
export default function RootLayout({ children }) {
return (
<html lang="fr">
<body>
<nav className="navigation">
<Link href="/">Accueil</Link>
<Link href="/articles">Articles</Link>
<Link href="/articles/nouveau">Nouvel article</Link>
</nav>
<main className="contenu-principal">{children}</main>
</body>
</html>
)
}