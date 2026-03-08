import Link from 'next/link';
import Layout from '../../components/Layout';
import { getPostBySlug, getAllPostSlugs } from '../../lib/posts';
import { getCategoryBySlug } from '../../lib/categories';
import styles from '../../styles/BlogPost.module.css';

export default function BlogPost({ post }) {
    const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <Layout title={post.title} showCategoryNav={false}>
            <article className={styles.article}>
                <header className={styles.header}>
                    <div className={styles.meta}>
                        <span className={styles.date}>{formattedDate}</span>
                        <span className={styles.dot}>•</span>
                        <span className={styles.readTime}>{post.readTime} min read</span>
                    </div>

                    <h1 className={styles.title}>{post.title}</h1>

                    <div className={styles.topics}>
                        {post.topics && post.topics.map((topic) => {
                            const category = getCategoryBySlug(topic);
                            return (
                                <Link
                                    key={topic}
                                    href={`/category/${topic}`}
                                    className={styles.topic}
                                    style={{ '--topic-color': category?.color || '#6366f1' }}
                                >
                                    {category?.icon} {category?.name || topic}
                                </Link>
                            );
                        })}
                    </div>
                </header>

                <div
                    className={styles.content}
                    dangerouslySetInnerHTML={{ __html: post.contentHtml }}
                />

                <footer className={styles.footer}>
                    <Link href="/" className={styles.backLink}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                        Back to all articles
                    </Link>
                </footer>
            </article>
        </Layout>
    );
}

export async function getStaticPaths() {
    const paths = getAllPostSlugs();
    return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
    const post = await getPostBySlug(params.slug);

    return {
        props: {
            post
        }
    };
}
