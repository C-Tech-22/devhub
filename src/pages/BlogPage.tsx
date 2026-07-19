import { useMemo, useState } from 'react';
import { BlogCard } from '../components/BlogCard';
import { useAppContext } from '../context/AppContext';

const categories = ['All', 'React lessons', 'Problems solved', 'Project breakdowns', 'Development tips'];

export function BlogPage() {
  const { blogPosts } = useAppContext();
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const visiblePosts = useMemo(() => {
    const query = search.toLowerCase();
    return blogPosts.filter((post) => {
      const categoryMatch = activeCategory === 'All' || post.category === activeCategory;
      const searchMatch = `${post.title} ${post.excerpt}`.toLowerCase().includes(query);
      return categoryMatch && searchMatch;
    });
  }, [activeCategory, blogPosts, search]);

  return (
    <div className="page">
      <h1 className="hero-title" style={{ fontSize: '2rem' }}>Learning Notes</h1>
      <p className="muted">A journal of lessons, problem-solving moments, and project thinking.</p>
      <div className="filter-bar" style={{ marginTop: '1rem' }}>
        {categories.map((category) => (
          <button key={category} className={`filter-chip ${activeCategory === category ? 'active' : ''}`} onClick={() => setActiveCategory(category)} type="button">
            {category}
          </button>
        ))}
      </div>
      <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search notes" style={{ marginBottom: '1rem' }} />
      <div className="card-grid">
        {visiblePosts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
