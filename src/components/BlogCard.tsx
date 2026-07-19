import type { BlogPost } from '../types';
import { Button } from './Button';

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="blog-card">
      <div className="chip">{post.category}</div>
      <h3>{post.title}</h3>
      <p className="muted" style={{ marginBottom: '0.7rem' }}>{post.excerpt}</p>
      <p className="muted" style={{ fontSize: '0.86rem' }}>{post.readTime}</p>
      <div style={{ marginTop: '0.9rem' }}>
        <Button variant="secondary" href={`/blog/${post.slug}`}>Read Article</Button>
      </div>
    </article>
  );
}
