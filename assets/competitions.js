// Edit this list to add / update competitions & crowdsourcing entries.
// Each entry:
//   title:  string  (competition / project name)
//   host:   string  (platform / organizer, e.g. "Kaggle")
//   result: string  (e.g. "Gold Medal — 5th / 2000", "Top 2%") — optional
//   note:   string  (short description)                        — optional
//   image:  path to a thumbnail (falls back to a placeholder if missing)
//   links:  array of { label, url }
//
// Reverse chronological order.
const COMPETITIONS = [
    {
        title: "Anthropic × Adaptyv Bio Binder Design Competition",
        result: "Invited Team · Track 1",
        date: "10/2026",
        image: "assets/figs_comps/anthropic_x_adaptyv_fig.png",
        links: [
            { label: "Competition", url: "https://proteinbase.com/competitions/anthropic-adaptyv-2026" }
        ]
    },
    {
        title: "Google Cloud Next '24 Kaggle Hackathon",
        result: "2nd Place Prize",
        date: "04/2024",
        note: "Prize: $7,000",
        image: "assets/figs_comps/Google_Cloud_Next_24_Kaggle_Hackathon.png",
        links: [
            { label: "Writeup", url: "https://www.kaggle.com/competitions/next-2024-hackathon/discussion/492773" },
            { label: "Leaderboard", url: "https://www.kaggle.com/competitions/next-2024-hackathon/leaderboard" }
        ]
    },
    {
        title: "Kaggle Discussions",
        result: "Grandmaster",
        date: "08/2023",
        image: "assets/figs_comps/kaggle_discussions_grandmaster.webp",
        links: [
            { label: "Writeup", url: "https://www.kaggle.com/discussions/general/431998" }
        ]
    },
    {
        title: "Google Smartphone Decimeter Challenge 2022",
        result: "Kaggle Silver Medal",
        date: "07/2022",
        image: "assets/figs_comps/Google_Smartphone_Decimeter_Challenge_2022.png",
        links: [
            { label: "Writeup", url: "https://www.kaggle.com/competitions/smartphone-decimeter-2022/writeups/ravi-shah-39th-place-solution" }
        ]
    },
    {
        title: "Learn Platform Challenge",
        result: "Honorable Mention",
        date: "09/2021",
        image: "assets/figs_comps/Learn_Platform_Challenge.png",
        links: [
            { label: "Code", url: "https://www.kaggle.com/code/ravishah1/covid-19-s-collision-with-digital-learning" },
            { label: "Leaderboard", url: "https://www.kaggle.com/c/learnplatform-covid19-impact-on-digital-learning/discussion/287019" }
        ]
    },
    {
        title: "UCSD COVID-19 Data Challenge",
        result: "3rd Place",
        date: "09/2020",
        note: "Prize: $150",
        image: "assets/figs_comps/UCSD_COVID_19_Data_Challenge.png",
        links: [
            { label: "Link", url: "https://mexico.ucsd.edu/initiatives/border-solutions/data-challenge.html" }
        ]
    }
];

// Renders competitions into the element with the given id.
function renderCompetitions(containerId, limit) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const items = (typeof limit === 'number') ? COMPETITIONS.slice(0, limit) : COMPETITIONS;

    container.innerHTML = items.map(function (c) {
        const links = (c.links || []).map(function (l) {
            return '<a href="' + l.url + '">' + l.label + '</a>';
        }).join('');
        const result = c.result ? '<p class="publication-venue">' + c.result + '</p>' : '';
        // Combine date and prize/note on one muted line.
        const meta = [c.date, c.note].filter(Boolean).join(' &middot; ');
        const metaLine = meta ? '<p class="publication-authors">' + meta + '</p>' : '';

        return '' +
            '<article class="publication">' +
                '<div class="publication-image">' +
                    '<img src="' + c.image + '" alt="" ' +
                        'onerror="this.src=\'assets/pub-placeholder.svg\'">' +
                '</div>' +
                '<div class="publication-content">' +
                    '<h3 class="publication-title">' + c.title + '</h3>' +
                    result +
                    metaLine +
                    '<div class="publication-links">' + links + '</div>' +
                '</div>' +
            '</article>';
    }).join('');
}
