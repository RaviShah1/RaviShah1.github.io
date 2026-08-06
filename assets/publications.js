// Edit this list to add / update publications.
// Each entry:
//   title:   string
//   authors: string  (wrap your own name in <span class="me">Ravi Shah</span> to highlight it)
//   venue:   string  (conference / journal / preprint)
//   image:   path to a thumbnail (falls back to a placeholder if missing)
//   links:   array of { label, url }
//
// Newest first. Pulled from Google Scholar:
// https://scholar.google.com/citations?user=RK4lxiUAAAAJ&hl
const PUBLICATIONS = [
    {
        title: "Folding scFv–Antigen Complexes at Scale",
        authors: '<span class="me">Ravi Shah</span>, Jeffrey Ouyang-Zhang, Zachary Cohen, Maria Rosaria Briglia, Chi Zhang, Adam Klivans, Daniel Jesus Diaz',
        venue: "GEM Workshop @ ICLR 2026",
        image: "assets/figs_pubs/Folding_scFv_Antigen_Complexes_at_Scale.png",
        links: [
            { label: "Paper", url: "https://openreview.net/pdf?id=u7D5QKSkQr" },
            { label: "Dataset", url: "https://huggingface.co/datasets/ravishah1/SCALE" }
        ]
    },
    {
        title: "Generating functional and multistate proteins with a multimodal diffusion transformer",
        authors: 'Bowen Jing, Anna Sappington, Mihir Bafna, <span class="me">Ravi Shah</span>, Adrina Tang, Rohith Krishna, Adam Klivans, Daniel J. Diaz, Bonnie Berger',
        venue: "bioRxiv 2025",
        image: "assets/figs_pubs/Generating_functional_and_multistate_proteins_with_a_multimodal_diffusion_transformer.png",
        links: [
            { label: "Paper", url: "https://www.biorxiv.org/content/biorxiv/early/2025/09/04/2025.09.03.672144.full.pdf" }
        ]
    },
    {
        title: "Color-Quality Invariance for Robust Medical Image Segmentation",
        authors: '<span class="me">Ravi Shah</span>, Atsushi Fukuda, Quan Huu Cap',
        venue: "IEEE EMBC 2025",
        image: "assets/figs_pubs/Color_Quality_Invariance_for_Robust_Medical%20Image_Segmentation.png",
        links: [
            { label: "Paper", url: "https://arxiv.org/pdf/2502.07200" },
            { label: "Code", url: "https://github.com/RaviShah1/DCIN-CQG" }
        ]
    }
];

// Renders publications into the element with the given id.
// If `limit` is provided, only the first `limit` entries are shown.
function renderPublications(containerId, limit) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const items = (typeof limit === 'number') ? PUBLICATIONS.slice(0, limit) : PUBLICATIONS;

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
                    '<div class="publication-links">' + links + '</div>' +
                '</div>' +
            '</article>';
    }).join('');
}
