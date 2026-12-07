/* Highlight the current page without changing navigation semantics. */
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav a').forEach(link => {
    if (link.getAttribute('href') === currentPage) link.setAttribute('aria-current', 'page');
});

/* Real process evidence: switch between the full workspace and an expanded timeline. */
const processImage = document.getElementById('process-image');
const processLink = document.getElementById('process-link');
const evidence = {
    workspace: {
        path: 'assets/editing-workspace.png',
        alt: 'Adobe Premiere editing workspace for the film recreation, including footage bins, preview monitor, audio mixer, and sequence timeline'
    },
    timeline: {
        path: 'assets/editing-timeline.png',
        alt: 'Expanded timeline screenshot showing the sequence of video cuts and six audio tracks for the film recreation edit'
    }
};
document.querySelectorAll('[data-process]').forEach(button => {
    button.addEventListener('click', () => {
        const mode = button.dataset.process;
        const selected = evidence[mode];
        processImage.src = selected.path;
        processImage.alt = selected.alt;
        processLink.href = selected.path;
        processLink.className = 'process-image ' + mode;
        document.querySelectorAll('[data-process]').forEach(other => {
            other.setAttribute('aria-pressed', String(other === button));
        });
    });
});
