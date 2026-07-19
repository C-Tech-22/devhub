import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export function BlogPostPage() {
  const { slug } = useParams();
  const { blogPosts } = useAppContext();

  const post = useMemo(() => blogPosts.find((item) => item.slug === slug), [blogPosts, slug]);

  if (!post) {
    return <div className="page"><h1>Article not found.</h1></div>;
  }

  return (
    <div className="page">
      <article className="card glass">
        <div className="chip">{post.category}</div>
        <h1 className="hero-title" style={{ fontSize: '2rem' }}>{post.title}</h1>
        <p className="muted">{post.readTime}</p>
        <p style={{ marginTop: '1rem', lineHeight: 1.8 }}>{post.content}</p>
        <pre style={{ marginTop: '1rem', padding: '1rem', borderRadius: '16px', background: 'rgba(2,6,23,0.8)', overflowX: 'auto' }}>
{`const lesson = 'Keep components focused';\nconsole.log(lesson);`}
        </pre>
      </article>
    </div>
  );
}
