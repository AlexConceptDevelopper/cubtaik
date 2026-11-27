import type { Article } from "../../types/blog";

export const article: Article = {
  slug: "gerer-plusieurs-sites-en-solo-realite-technique",
  title:
    "Gérer plusieurs sites web en solo : ce que ça implique vraiment entre code, produit et réalité du terrain",
  excerpt:
    "Prise de recul sur la gestion d'un écosystème de sites et d'applications en indépendant : mémoire de contexte, socle Java commun, nomenclature back/front, build Railway, auth et SEO.",
  date: "27 Novembre 2026",
  publishedAt: "2026-11-27",
  readTime: "13 min de lecture",
  author: {
    name: "Alexandre Cubizolle",
    role: "Fondateur & Lead Dev @ CubTaik",
  },
  tags: ["SaaS", "Java", "Spring Boot", "Railway", "SEO", "Indie Maker"],
  content: `
    <h2>La vraie limite n'est pas le code, c'est la mémoire du contexte</h2>
    <p>Quand on conçoit et développe plusieurs sites ou applications en solo, on pense souvent que la difficulté principale réside dans la complexité technique. En pratique, le véritable défi est ailleurs : c'est le <strong>temps disponible</strong>, la fatigue accumulée et la capacité à <strong>recharger le contexte</strong> de chaque projet quand on y revient.</p>
    <p>Lorsqu'un projet est lancé, il est rare d'abandonner en plein milieu : si l'on a franchi le pas de le développer, c'est qu'on y croit suffisamment pour l'amener jusqu'à un socle propre, fonctionnel et sécurisé, en gardant les options secondaires pour plus tard. Mais dès que l'on fait tourner plusieurs projets en parallèle, chaque retour sur un dépôt demande un temps de remise en route : retrouver où en est la branche, quelles règles métier ont été posées, quelles routes sont exposées ou quel détail attendait d'être ajusté.</p>
    <p>Sur des créneaux courts, ce coût de bascule est invisible sur le papier, mais il pèse lourd au fil des semaines. Si l'architecture est brouillonne ou si les décisions ne sont pas lisibles dans le code, on passe plus de temps à déchiffrer l'existant qu'à faire avancer le produit.</p>

    <h2>Garder la même base et la même nomenclature pour ne pas réinventer la roue</h2>
    <p>Quand on développe en soirée, repartir de zéro sur l'architecture, le design system ou l'organisation des dossiers à chaque nouveau projet est le meilleur moyen de s'épuiser avant même d'arriver au cœur du produit. Travailler avec une base familière et une nomenclature stable permet de se repérer immédiatement, quel que soit le projet ouvert.</p>
    <p>Côté backend, s'appuyer sur du <strong>Java</strong> (avec un écosystème Spring Boot) donne une base costaud, structurée et taillée pour durer. Pour garder des frontières nettes, je retrouve globalement les mêmes découpages : <code>controller</code> pour l'exposition HTTP, <code>model</code> pour les entités, <code>dto</code> pour les échanges d'entrée/sortie, <code>mapper</code> pour éviter d'exposer directement les modèles internes, <code>service</code> pour la logique métier, <code>config</code> pour le paramétrage et <code>security</code> pour les règles d'accès.</p>
    <p>Côté frontend, la logique est la même : une organisation prévisible avec <code>apis</code> pour les appels réseau, <code>components</code> pour les briques d'interface, <code>data</code> (par exemple pour les articles et contenus), <code>pages</code> pour les vues et <code>types</code> pour les contrats TypeScript. Quand on saute d'un projet à l'autre, savoir exactement où chercher un appel API, un DTO ou une page fait gagner un temps précieux.</p>

    <h2>Automatiser le build et le sitemap plutôt que de bricoler à la main</h2>
    <p>Quand on gère plusieurs sites, tout ce qui repose sur des manipulations manuelles finit par être oublié au mauvais moment. Par exemple, laisser le sitemap se générer automatiquement au moment du build — notamment avec un déploiement via <strong>Railway</strong> — évite d'avoir à mettre à jour les URLs à la main chaque fois qu'un contenu ou une route évolue.</p>
    <p>Pas besoin de montage complexe pour que ça aide au quotidien : déléguer ce genre de génération au pipeline de build garantit que la sortie déployée reste alignée avec ce qui existe réellement dans le code, sans mobiliser de charge mentale supplémentaire.</p>

    <h2>Conception cadrée vs idées exploratoires : adapter sa méthode</h2>
    <p>Avec une formation de concepteur et développeur d'application, la séparation nette entre le backend et le frontend reste un réflexe naturel. Dans un monde idéal, poser un cahier des charges clair, un dictionnaire de données, un MCD et un MLD, puis un script de création de base de données prêt à l'emploi offre un confort immense : les fondations sont posées, les relations sont nettes et on avance sereinement.</p>
    <p>Pourtant, sur des projets plus exploratoires, qui naissent d'abord comme une idée de départ encore un peu floue, figer un modèle complet et une documentation lourde dès la première heure peut freiner l'élan. Il faut alors trouver un point d'équilibre : garder de la rigueur là où la sécurité, l'authentification ou l'intégrité des données sont en jeu, tout en acceptant d'alléger la formalisation initiale quand le produit cherche encore sa forme.</p>
    <ul>
      <li><strong>Séparer front et back :</strong> garder une frontière claire permet de faire évoluer l'interface, les écrans ou les parcours sans risquer de casser la logique métier ou l'exposition des données.</li>
      <li><strong>Sécuriser le socle avant d'empiler les options :</strong> un produit minimal mais sain, bien protégé et cohérent vaut mieux qu'une liste de fonctionnalités secondaires bâclées ou mal tenues.</li>
      <li><strong>Ajuster la rigueur au degré de maturité :</strong> cadrage fort quand les entités métier sont claires, approche plus souple quand on teste une idée, avec l'objectif de consolider dès que le projet prend forme.</li>
    </ul>

    <h2>Les bugs récurrents et les points d'accrochage de l'authentification</h2>
    <p>Même avec une base connue et des dossiers bien rangés, certains sujets reviennent régulièrement comme des cailloux dans la chaussure. Il y a d'abord les <strong>bugs classiques</strong> que l'on retrouve d'un projet à l'autre : une configuration CORS un peu trop stricte ou mal alignée entre domaines, une gestion de dates ou de fuseaux horaires approximative, un état côté frontend qui ne se resynchronise pas après une mutation, ou une requête qui passe en local mais accroche une fois déployée.</p>
    <p>Et puis il y a l'<strong>authentification</strong>, qui est rarement aussi fluide qu'on l'aimerait dès le premier essai. Entre la couche <code>security</code> côté backend, les routes publiques vs protégées, le cycle de vie des tokens (JWT), l'intégration d'un fournisseur externe comme Google OAuth2 ou la gestion des rôles (typés proprement via un <code>enum</code> plutôt que des chaînes dispersées), le moindre décalage entre le front et le back provoque un 401 ou un 403 silencieux qui fait perdre un temps précieux.</p>
    <p>C'est typiquement le genre de brique où l'on gagne énormément à avoir une mécanique claire et maîtrisée, parce qu'une faille ou un raté sur l'auth plombe immédiatement la confiance dans l'application.</p>

    <h2>Garder des règles simples quand on revient sur un projet</h2>
    <p>Plus on gère de sites et de services, plus la clarté des états, des rôles et des décisions devient précieuse. Des structures simples et explicites évitent les approximations quand on reprend un projet après plusieurs semaines d'interruption.</p>
    <pre><code>export type UserRole = "USER" | "ADMIN";
export type ProjectLifecycle = "draft" | "active" | "seasonal_standby";

export interface ManagedSite {
  name: string;
  lifecycle: ProjectLifecycle;
  requiresAuth: boolean;
}

export function isRouteAccessible(
  site: ManagedSite,
  role: UserRole | null
): boolean {
  if (site.lifecycle === "draft") {
    return role === "ADMIN";
  }
  return !site.requiresAuth || role !== null;
}</code></pre>

    <h2>Le cas des projets saisonniers : survivre hors saison</h2>
    <p>Tous les projets ne suivent pas un rythme régulier toute l'année. Avec un service saisonnier, la question ne s'arrête pas au pic d'activité : il faut aussi anticiper l'après-saison et la mise en veille jusqu'à la période suivante.</p>
    <p>Un projet en sommeil n'est pas un projet mort, mais il ne peut pas non plus être laissé à l'abandon complet au point de se faire enterrer par les moteurs de recherche d'ici l'année prochaine. Il faut donc trouver un compromis tenable : laisser une base stable, propre, rapide et indexable, sans y consacrer des soirées entières pendant les mois creux.</p>

    <h2>Le plus frustrant : des impressions qui montent, mais pas le clic</h2>
    <p>Développer une application qui tourne, qui répond vite et qui fait ce qu'on lui demande est une vraie satisfaction. En revanche, voir les impressions progresser en recherche et un positionnement correct s'installer sur la première page sans que les clics suivent est sans doute l'un des aspects les plus épuisants.</p>
    <p>Quand les impressions montent mais que le taux de clic reste faible, le code n'est plus le problème : il faut chercher pourquoi l'utilisateur hésite ou passe son chemin. Cela oblige à remettre en question la formulation des titres, la promesse de la méta-description, l'alignement avec l'intention de recherche réelle et la clarté de ce que le visiteur découvre en arrivant sur la page.</p>

    <h2>Ce que je referais systématiquement : étudier la concurrence et les mots-clés</h2>
    <p>S'il y a un réflexe à ne jamais négliger avant de s'investir à fond dans un nouveau site ou un nouveau service, c'est de bien analyser la concurrence déjà en place et de mener une vraie recherche de mots-clés avec des rapports complets.</p>
    <p>Cela permet d'évaluer lucidement si l'on s'adresse à une niche exploitable ou à un terrain déjà saturé par des acteurs établis. Même avec de bonnes compétences techniques et une forte motivation, on ne gagne pas seul contre des gros acteurs installés de longue date : vérifier la réalité du terrain en amont évite d'investir des dizaines d'heures dans un combat perdu d'avance.</p>

    <h2>Conclusion : tenir la distance plutôt que courir après tous les fronts</h2>
    <p>Gérer plusieurs sites en solo est une école très formatrice. Cela apprend à hiérarchiser, à accepter de ne pas tout faire tout de suite, à ménager son énergie et à regarder un projet au-delà de sa seule réussite technique.</p>
    <p>Au fond, l'enjeu n'est pas de multiplier les projets pour le plaisir du compteur, mais de construire un ensemble cohérent, maintenable et réaliste, capable de durer sans épuiser celui qui le porte.</p>
  `,
};