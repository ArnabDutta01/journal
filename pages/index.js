import Link from 'next/link';
import { getAllPosts } from '../lib/posts';

export async function getStaticProps() {
  return { props: { posts: getAllPosts() } };
}

export default function Home({ posts }) {
  return (
    <main className="container">
      <header className="hero">
        <h1>My Journal</h1>
        <p className="subtitle">What I learned and did, one day at a time.</p>
      </header>
      <ul className="post-list">
        {posts.map((p) => (
          <li key={p.slug} className="card">
            <Link href={`/posts/${p.slug}`}>
              <span className="date">{p.date}</span>
              <h2>{p.title}</h2>
            </Link>
          </li>
        ))}
        {posts.length === 0 && <p className="empty">No entries yet. Add your first one in the posts folder.</p>}
      </ul>
    </main>
  );
}
