import Link from 'next/link';
import { getCategoryBySlug } from '../lib/categories';
import styles from '../styles/BlogCard.module.css';

export default function BlogCard({ post }) {
    const { slug, title, topics, readTime, date, excerpt } = post;

    const formattedDate = new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    return (
        <article className={styles.card}>
            <Link href={`/blog/${slug}`} className={styles.cardLink}>
                <div className={styles.cardContent}>
                    <div className={styles.meta}>
                        <span className={styles.date}>{formattedDate}</span>
                        <span className={styles.dot}>•</span>
                        <span className={styles.readTime}>{readTime} min read</span>
                    </div>

                    <h2 className={styles.title}>{title}</h2>

                    <p className={styles.excerpt}>{excerpt}</p>

                    <div className={styles.topics}>
                        {topics && topics.map((topic) => {
                            const category = getCategoryBySlug(topic);
                            return (
                                <span
                                    key={topic}
                                    className={styles.topic}
                                    style={{ '--topic-color': category?.color || '#6366f1' }}
                                >
                                    {category?.icon} {category?.name || topic}
                                </span>
                            );
                        })}
                    </div>
                </div>

                <div className={styles.arrow}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </div>
            </Link>
        </article>
    );
}
