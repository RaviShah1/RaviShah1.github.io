// Edit this list to add / update athletics entries.
// Each entry:
//   title:    string  (main line)
//   subline:  string  (accent line under the title)  — optional
//   note:     string  (muted line under the subline) — optional
//   image:    path to a thumbnail (falls back to a placeholder if missing)
//   links:    array of { label, url }                — optional
const ATHLETICS = [
    {
        title: "Rock Climbing",
        subline: "Ongoing Hobby",
        note: "Bouldering and Outdoor Sport Climbing",
        image: "assets/figs_athletics/rocks_web.jpg",
        links: []
    },
    {
        title: "UT Football Team - Data Scientist",
        subline: "2026 Season",
        note: "Worked with UT Football coaches as a data scientist for the team",
        image: "assets/figs_athletics/football_web.jpg",
        links: []
    },
    {
        title: "Tennis",
        subline: "Hobby / Former High School Varsity",
        image: "assets/figs_athletics/tennis.jpg",
        links: []
    }
];

// Renders athletics entries into the element with the given id.
function renderAthletics(containerId, limit) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const items = (typeof limit === 'number') ? ATHLETICS.slice(0, limit) : ATHLETICS;

    container.innerHTML = items.map(function (a) {
        const links = (a.links || []).map(function (l) {
            return '<a href="' + l.url + '">' + l.label + '</a>';
        }).join('');
        const subline = a.subline ? '<p class="publication-venue">' + a.subline + '</p>' : '';
        const note = a.note ? '<p class="publication-authors">' + a.note + '</p>' : '';

        return '' +
            '<article class="publication">' +
                '<div class="publication-image">' +
                    '<img src="' + a.image + '" alt="" loading="lazy" ' +
                        'onerror="this.src=\'assets/pub-placeholder.svg\'">' +
                '</div>' +
                '<div class="publication-content">' +
                    '<h3 class="publication-title">' + a.title + '</h3>' +
                    subline +
                    note +
                    '<div class="publication-links">' + links + '</div>' +
                '</div>' +
            '</article>';
    }).join('');
}
