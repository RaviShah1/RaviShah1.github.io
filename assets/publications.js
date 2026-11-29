// Edit this list to add / update publications.
// Each entry:
//   title:   string
//   authors: string  (wrap your own name in <span class="me">Ravi Shah</span> to highlight it)
//   venue:   string  (conference / journal / preprint)
//   image:   path to a thumbnail (falls back to a placeholder if missing)
//   featured: boolean (show on the home page)
//   links:   array of { label, url }
//
// Display order on the publications page. Featured entries also appear on the home page.
const PUBLICATIONS = [
    {
        title: "Chemistry-Informed Dual Encoders for Enzyme-Reaction Discovery",
        authors: 'Maria Rosaria Briglia, <span class="me">Ravi Shah</span>, I. Masi, Adam Klivans, Daniel J. Diaz',
        venue: "Under review",
        image: "assets/figs_pubs/CIRCE_Fig.png",
        featured: false,
        links: []
    },
    {
        title: "Inverse Folding Towards Human Proteins",
        authors: '<span class="me">Ravi Shah</span>, Seunggeun Kim, Adam Klivans, Daniel Diaz',
        venue: "AI4DD Workshop @ NeurIPS 2026",
        image: "assets/figs_pubs/HumanMPNN_Fig.png",
        featured: true,
        links: [
            { label: "Code", url: "https://github.com/RaviShah1/HumanMPNN" }
        ]
    },
    {
        title: "Generating proteins with computationally predicted functions and multiple states via multimodal diffusion",
        authors: 'Bowen Jing, Anna Sappington, Mihir Bafna, <span class="me">Ravi Shah</span>, Adrina Tang, Rohith Krishna, Adam Klivans, Daniel J. Diaz, Bonnie Berger',
        venue: "Nature Machine Intelligence, 2026",
        image: "assets/figs_pubs/Generating_functional_and_multistate_proteins_with_a_multimodal_diffusion_transformer.png",
        featured: true,
        links: [
            { label: "Paper", url: "https://www.nature.com/articles/s42256-026-01329-2" },
            { label: "Code", url: "https://github.com/bjing2016/ProDiT" }
        ]
    },
    {
        title: "Folding scFv–Antigen Complexes at Scale",
        authors: '<span class="me">Ravi Shah</span>, Jeffrey Ouyang-Zhang, Zachary Cohen, Maria Rosaria Briglia, Chi Zhang, Adam Klivans, Daniel Jesus Diaz',
        venue: "GEM Workshop @ ICLR 2026",
        image: "assets/figs_pubs/Folding_scFv_Antigen_Complexes_at_Scale.png",
        featured: true,
        links: [
            { label: "Paper", url: "https://openreview.net/pdf?id=u7D5QKSkQr" },
            { label: "Dataset", url: "https://huggingface.co/datasets/ravishah1/SCALE" }
        ]
    },
    {
        title: "Color-Quality Invariance for Robust Medical Image Segmentation",
        authors: '<span class="me">Ravi Shah</span>, Atsushi Fukuda, Quan Huu Cap',
        venue: "IEEE EMBC 2025",
        image: "assets/figs_pubs/Color_Quality_Invariance_for_Robust_Medical%20Image_Segmentation.png",
        featured: true,
        links: [
            { label: "Paper", url: "https://arxiv.org/pdf/2502.07200" },
            { label: "Code", url: "https://github.com/RaviShah1/DCIN-CQG" }
        ]
    }
];

// Renders publications into the element with the given id.
// Set `featuredOnly` to show the selected publications on the home page.
function renderPublications(containerId, featuredOnly = false) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const items = featuredOnly ? PUBLICATIONS.filter(pub => pub.featured) : PUBLICATIONS;

    container.innerHTML = items.map(function (pub) {
        const links = (pub.links || []).map(function (l) {
            return '<a href="' + l.url + '">' + l.label + '</a>';
        }).join('');

        return '' +
            '<article class="publication">' +
                '<div class="publication-image">' +
                    '<img src="' + pub.image + '" alt="" ' +
                        'onerror="this.src=\'assets/pub-placeholder.svg\'">' +
                '</div>' +
                '<div class="publication-content">' +
                    '<h3 class="publication-title">' + pub.title + '</h3>' +
                    '<p class="publication-authors">' + pub.authors + '</p>' +
                    '<p class="publication-venue">' + pub.venue + '</p>' +
                    (links ? '<div class="publication-links">' + links + '</div>' : '') +
                '</div>' +
            '</article>';
    }).join('');
}
