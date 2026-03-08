import Head from 'next/head';
import Link from 'next/link';
import CategoryNav from './CategoryNav';
import ThemeToggle from './ThemeToggle';
import styles from '../styles/Layout.module.css';

export default function Layout({ children, title = 'Tech Blog', showCategoryNav = true }) {
    return (
        <div className={styles.container}>
            <Head>
                <title>{title} | DevInsights</title>
                <meta name="description" content="A modern tech blog covering Java, React, Angular, System Design, and Cloud technologies" />
                <link rel="icon" href="/favicon.ico" />
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
            </Head>

            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <Link href="/" className={styles.logo}>
                        <span className={styles.logoText}>DevInsights</span>
                    </Link>
                    <nav className={styles.nav}>
                        <Link href="/" className={styles.navLink}>Home</Link>
                        <Link href="/category/java" className={styles.navLink}>Categories</Link>
                        <ThemeToggle />
                    </nav>
                </div>
            </header>

            {showCategoryNav && <CategoryNav />}

            <main className={styles.main}>
                {children}
            </main>

            <footer className={styles.footer}>
                <div className={styles.footerContent}>
                    <div className={styles.footerSection}>
                        <h4>DevInsights</h4>
                        <p>Your source for in-depth tech tutorials, system design guides, and cloud expertise.</p>
                    </div>
                    <div className={styles.footerSection}>
                        <h4>Categories</h4>
                        <div className={styles.footerLinks}>
                            <Link href="/category/java">Java</Link>
                            <Link href="/category/react">React</Link>
                            <Link href="/category/angular">Angular</Link>
                            <Link href="/category/system-design">System Design</Link>
                        </div>
                    </div>
                    <div className={styles.footerSection}>
                        <h4>Cloud</h4>
                        <div className={styles.footerLinks}>
                            <Link href="/category/azure">Azure</Link>
                            <Link href="/category/aws">AWS</Link>
                            <Link href="/category/use-cases">Use Cases</Link>
                        </div>
                    </div>
                </div>
                <div className={styles.footerBottom}>
                    <p>© 2025 DevInsights. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
