import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const postsDir = path.join(process.cwd(), 'posts');

export function getAllPosts() {
  const files = fs.existsSync(postsDir) ? fs.readdirSync(postsDir) : [];
  return files
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const slug = file.replace(/\.md$/, '');
      const { data } = matter(fs.readFileSync(path.join(postsDir, file), 'utf8'));
      return { slug, title: data.title || slug, date: data.date || '' };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPost(slug) {
  const raw = fs.readFileSync(path.join(postsDir, `${slug}.md`), 'utf8');
  const { data, content } = matter(raw);
  const processed = await remark().use(html).process(content);
  return { slug, title: data.title || slug, date: data.date || '', contentHtml: processed.toString() };
}
