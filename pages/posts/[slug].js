import Link from 'next/link';
import { getAllPosts, getPost } from '../../lib/posts';

export async function getStaticPaths() {
  return { paths: getAllPosts().map((p) => ({ params: { slug: p.slug } })), fallback: false };
}

export async function getStaticProps({ params }) {
  return { props: { post: await getPost(params.slug) } };
}

export default function Post({ post }) {
  return (
    <main className="container">
      <Link href="/" className="back">← Back</Link>
      <article className="entry">
        <span className="date">{post.date}</span>
        <h1>{post.title}</h1>
        <div className="content" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
      </article>
    </main>
  );
}
