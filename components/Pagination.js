import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from '../styles/Pagination.module.css';

export default function Pagination({ currentPage, totalPages, basePath }) {
    const router = useRouter();

    if (totalPages <= 1) return null;

    const pages = [];
    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage + 1 < maxVisible) {
        startPage = Math.max(1, endPage - maxVisible + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
    }

    const getPageUrl = (page) => {
        if (page === 1) return basePath;
        return `${basePath}?page=${page}`;
    };

    return (
        <nav className={styles.pagination}>
            <Link
                href={getPageUrl(currentPage - 1)}
                className={`${styles.pageBtn} ${styles.navBtn} ${currentPage === 1 ? styles.disabled : ''}`}
                aria-disabled={currentPage === 1}
                onClick={(e) => currentPage === 1 && e.preventDefault()}
            >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 18l-6-6 6-6" />
                </svg>
                <span>Previous</span>
            </Link>

            <div className={styles.pages}>
                {startPage > 1 && (
                    <>
                        <Link href={getPageUrl(1)} className={styles.pageBtn}>1</Link>
                        {startPage > 2 && <span className={styles.ellipsis}>...</span>}
                    </>
                )}

                {pages.map((page) => (
                    <Link
                        key={page}
                        href={getPageUrl(page)}
                        className={`${styles.pageBtn} ${page === currentPage ? styles.active : ''}`}
                    >
                        {page}
                    </Link>
                ))}

                {endPage < totalPages && (
                    <>
                        {endPage < totalPages - 1 && <span className={styles.ellipsis}>...</span>}
                        <Link href={getPageUrl(totalPages)} className={styles.pageBtn}>{totalPages}</Link>
                    </>
                )}
            </div>

            <Link
                href={getPageUrl(currentPage + 1)}
                className={`${styles.pageBtn} ${styles.navBtn} ${currentPage === totalPages ? styles.disabled : ''}`}
                aria-disabled={currentPage === totalPages}
                onClick={(e) => currentPage === totalPages && e.preventDefault()}
            >
                <span>Next</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 18l6-6-6-6" />
                </svg>
            </Link>
        </nav>
    );
}
