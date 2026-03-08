import Layout from '../components/Layout';
import BlogCard from '../components/BlogCard';
import { getLatestPosts } from '../lib/posts';
import styles from '../styles/Home.module.css';

export default function Home({ posts }) {
  return (
    <Layout title="Home">
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            <span className={styles.heroHighlight}>DevInsights</span>
            <br />
            Your Tech Knowledge Hub
          </h1>
          <p className={styles.heroDescription}>
            Explore in-depth tutorials on Java, React, Angular, System Design,
            Cloud technologies, and real-world use cases. Level up your development skills.
          </p>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>7</span>
              <span className={styles.statLabel}>Categories</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{posts.length}+</span>
              <span className={styles.statLabel}>Articles</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>∞</span>
              <span className={styles.statLabel}>Learning</span>
            </div>
          </div>
        </div>
        <div className={styles.heroGraphic}>
          <div className={styles.orb}></div>
          <div className={styles.orb}></div>
          <div className={styles.orb}></div>
        </div>
      </section>

      <section className={styles.latestPosts}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Latest Articles</h2>
          <p className={styles.sectionSubtitle}>Stay updated with our newest content</p>
        </div>

        <div className={styles.postsGrid}>
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        {posts.length === 0 && (
          <div className={styles.emptyState}>
            <p>No posts yet. Check back soon!</p>
          </div>
        )}
      </section>
    </Layout>
  );
}

export async function getStaticProps() {
  const posts = getLatestPosts(6);

  return {
    props: {
      posts
    }
  };
}
