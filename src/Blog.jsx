import { cs2FramePacing } from './blog/cs2FramePacing';
import CatalogLayout from './components/CatalogLayout';
import { blogLink } from './data/portfolio';

const posts = [cs2FramePacing];
const postDateFormat = new Intl.DateTimeFormat('en-CA', { dateStyle: 'long', timeZone: 'UTC' });

function Blog() {
  return (
    <CatalogLayout currentPage={blogLink.href}>
      <section className="blog-page" aria-labelledby="blog-title">
        <header className="blog-page__header">
          <h1 id="blog-title">{blogLink.label}</h1>
          <p>Notes on projects, benchmarking, and home lab experiments.</p>
        </header>

        <div className="blog-page__posts">
          {posts.map(({ slug, title, date, Content }) => (
            <article id={slug} key={slug} className="blog-post" aria-labelledby={`${slug}-title`}>
              <details open>
                <summary className="blog-post__summary">
                  <h2 id={`${slug}-title`}>{title}</h2>
                </summary>
                <time dateTime={date}>{postDateFormat.format(new Date(date))}</time>
                <Content />
              </details>
            </article>
          ))}
        </div>
      </section>
    </CatalogLayout>
  );
}

export default Blog;
