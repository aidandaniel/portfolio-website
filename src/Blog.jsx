import CatalogLayout from './components/CatalogLayout';
import { blogLink } from './data/portfolio';

// List posts newest first. Each post has a slug, title, ISO date, and an array of paragraphs.
const posts = [];
const postDateFormat = new Intl.DateTimeFormat('en-CA', { dateStyle: 'long', timeZone: 'UTC' });

function Blog() {
  return (
    <CatalogLayout currentPage={blogLink.href}>
      <section className="blog-page" aria-labelledby="blog-title">
        <header className="blog-page__header">
          <h1 id="blog-title">{blogLink.label}</h1>
          <p>Notes on projects, benchmarking, and home lab experiments.</p>
        </header>

        {posts.length === 0 ? (
          <p className="blog-page__empty">No posts yet.</p>
        ) : (
          <div className="blog-page__posts">
            {posts.map(({ slug, title, date, paragraphs }) => (
              <article id={slug} key={slug}>
                <time dateTime={date}>{postDateFormat.format(new Date(date))}</time>
                <h2>{title}</h2>
                {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              </article>
            ))}
          </div>
        )}
      </section>
    </CatalogLayout>
  );
}

export default Blog;
