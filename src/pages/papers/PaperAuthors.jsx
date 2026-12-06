// A paper's author list, with my name in bold
function PaperAuthors({ authors }) {
    return authors.map((name, idx) => (
        <span key={name} style={{ fontWeight: name.includes('Reidy') ? '700' : '400' }}>
            {idx ? ', ' : ''}{name}
        </span>
    ));
}

export default PaperAuthors;
