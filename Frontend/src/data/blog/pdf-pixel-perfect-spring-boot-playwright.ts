import type { Article } from "../../types/blog";

export const article: Article = {
  slug: "pdf-pixel-perfect-spring-boot-playwright",
  title: "Comment nous générons des PDF pixel-perfect à haute performance avec Java Spring Boot et Playwright",
  excerpt: "Retour d'expérience sur l'architecture backend de génération de documents haute précision pour le projet Permis du Père Noël, en abandonnant les bibliothèques traditionnelles.",
  date: "12 Novembre 2026",
  readTime: "6 min de lecture",
  author: {
    name: "Alexandre Cubizolle",
    role: "Fondateur & Lead Dev @ CubTaik"
  },
  tags: ["Java", "Spring Boot", "Playwright", "Performance", "Architecture"],
  content: `
    <h2>Le piège des générateurs PDF traditionnels</h2>
    <p>Quand on développe un SaaS ou une application web qui nécessite de générer des documents imprimables hautement personnalisés (comme des diplômes, des passeports ou des cartes officielles), on se tourne souvent vers des bibliothèques Java historiques telles qu'iText, Flying Saucer ou Apache PDFBox.</p>
    <p>Le constat est vite amer : leur support de CSS3, de Flexbox, des grilles modernes et des polices Web (Google Fonts) est soit inexistant, soit truffé de bugs de positionnement. Obtenir un rendu visuel identique entre l'interface React et le document final devient un enfer de bidouillages en pixels absolus.</p>

    <h2>Pourquoi le choix de Playwright (Headless Chromium) ?</h2>
    <p>Pour le projet <strong>Permis du Père Noël</strong>, nous avons pris le contre-pied en basculant sur <strong>Playwright</strong> couplé à un moteur Chromium en mode headless. L'avantage est fondamental : le moteur qui génère le PDF est identique à celui du navigateur de l'utilisateur. Ce que vous définissez en HTML/CSS dans votre composant de prévisualisation est <strong>exactement</strong> ce qui sort sur le PDF final.</p>

    <h2>L'architecture Backend Java Spring Boot</h2>
    <p>Faire tourner un navigateur headless dans un micro-service Java demande de la rigueur pour optimiser l'empreinte mémoire et la rapidité sur une infrastructure cloud comme Railway :</p>
    <ul>
      <li><strong>Cycle de vie du Browser :</strong> L'instance de Playwright et le navigateur Chromium sont initialisés une seule fois au démarrage du service via une méthode annotée <code>@PostConstruct</code>, évitant ainsi l'overhead massif de lancement d'un process navigateur à chaque requête.</li>
      <li><strong>Thread-safety & Gestion des Contextes :</strong> Chaque génération crée un contexte de page temporaire exécuté de manière synchronisée afin de garantir la stabilité de la RAM sous charge.</li>
      <li><strong>Injection d'assets en Base64 :</strong> Pour s'affranchir des latences réseau et des appels HTTP bloquants lors du rendu, les images, arrière-plans et logos sont convertis en flux <code>Base64</code> (<code>data:image/png;base64,...</code>) avant d'être injectés dans le DOM HTML.</li>
    </ul>

    <h2>Extrait de code : Le service de génération</h2>
    <pre><code>synchronized (this) {
    try (Page page = browser.newPage()) {
        Page.SetContentOptions options = new Page.SetContentOptions()
            .setWaitUntil(WaitUntilState.NETWORKIDLE);
            
        page.setContent(htmlContent, options);
        
        Page.PdfOptions pdfOptions = new Page.PdfOptions();
        pdfOptions.setPrintBackground(true);
        pdfOptions.setPreferCSSPageSize(true);
        
        return page.pdf(pdfOptions);
    }
}</code></pre>

    <h2>Bilan et Résultats</h2>
    <p>Cette architecture a permis de stabiliser le module de génération de bout en bout. Les cartes, diplômes et livrets officiels sont générés en moins de 800 millisecondes avec un calage au millimètre près sur les éléments graphiques pré-imprimés. Une solution élégante et pérenne pour les SaaS indépendants.</p>
  `
};