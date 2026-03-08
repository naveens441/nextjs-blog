import Link from 'next/link';
import { useRouter } from 'next/router';
import { getAllCategories } from '../lib/categories';
import styles from '../styles/CategoryNav.module.css';

export default function CategoryNav() {
    const router = useRouter();
    const { slug } = router.query;
    const categories = getAllCategories();

    return (
        <nav className={styles.categoryNav}>
            <div className={styles.categoryContainer}>
                <Link
                    href="/"
                    className={`${styles.categoryPill} ${!slug ? styles.active : ''}`}
                >
                    All Posts
                </Link>
                {categories.map((category) => (
                    <Link
                        key={category.slug}
                        href={`/category/${category.slug}`}
                        className={`${styles.categoryPill} ${slug === category.slug ? styles.active : ''}`}
                        style={{
                            '--category-color': category.color,
                        }}
                    >
                        <span className={styles.categoryIcon}>{category.icon}</span>
                        <span>{category.name}</span>
                    </Link>
                ))}
            </div>
        </nav>
    );
}
