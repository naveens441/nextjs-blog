import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import BlogCard from '../../components/BlogCard';
import Pagination from '../../components/Pagination';
import { getPostsByCategory } from '../../lib/posts';
import { getAllCategories, getCategoryBySlug } from '../../lib/categories';
import styles from '../../styles/Category.module.css';

export default function CategoryPage({ category, posts, totalPages, currentPage }) {
    const router = useRouter();

    if (router.isFallback) {
        return <div>Loading...</div>;
    }

    return (
        <Layout title={category.name}>
            <div className={styles.categoryHeader}>
                <div className={styles.categoryIcon} style={{ background: category.color }}>
                    {category.icon}
                </div>
                <div>
                    <h1 className={styles.categoryTitle}>{category.name}</h1>
                    <p className={styles.categoryCount}>
                        {posts.length} article{posts.length !== 1 ? 's' : ''}
                        {totalPages > 1 && ` • Page ${currentPage} of ${totalPages}`}
                    </p>
                </div>
            </div>

            <div className={styles.postsGrid}>
                {posts.map((post) => (
                    <BlogCard key={post.slug} post={post} />
                ))}
            </div>

            {posts.length === 0 && (
                <div className={styles.emptyState}>
                    <h3>No articles yet</h3>
                    <p>Stay tuned! We're working on new content for this category.</p>
                </div>
            )}

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                basePath={`/category/${category.slug}`}
            />
        </Layout>
    );
}

export async function getStaticPaths() {
    const categories = getAllCategories();
    const paths = categories.map((category) => ({
        params: { slug: category.slug }
    }));

    return { paths, fallback: false };
}

export async function getStaticProps({ params, query }) {
    const category = getCategoryBySlug(params.slug);

    if (!category) {
        return { notFound: true };
    }

    // For static generation, we generate page 1. 
    // Client-side routing will handle other pages.
    const page = 1;
    const { posts, totalPages } = getPostsByCategory(params.slug, page);

    return {
        props: {
            category,
            posts,
            totalPages,
            currentPage: page
        }
    };
}
