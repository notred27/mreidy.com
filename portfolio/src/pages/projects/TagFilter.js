
export default function TagFilter({ allTags, selectedTags, setSelectedTags }) {
  const toggleTag = (e) => {
    const tag = e.currentTarget.dataset.tag;

    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  return (
    <nav className='projectTagContainer'>
      {allTags.map((tag) => (
        <button className='projectTagFilter'
          key={tag}
          data-tag={tag}
          onClick={toggleTag}
          style={{
            backgroundColor: selectedTags.includes(tag) ? '#e7c3f6' : '#333',
            color: selectedTags.includes(tag) ? 'var(--purple-accent)' : '#888',
          }}
        >
          {tag}
        </button>
      ))}
    </nav>
  );
}
