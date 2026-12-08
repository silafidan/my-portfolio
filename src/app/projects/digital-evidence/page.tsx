
import Link from "next/link";

const technologies = [
    "Python",
    "FastAPI",
    "PostgreSQL",
    "SQLAlchemy",
    "Alembic",
    "Docker",
];

const projectDetails = [
    {
        number: "01",
        title: "Backend API",
        description:
            "FastAPI ile geliştirilen backend, dijital delil inceleme süreçlerine ait kayıtları yönetmek için yapılandırılıyor.",
        status: "Geliştirme aşamasında",
    },
    {
        number: "02",
        title: "Veri tabanı ve modeller",
        description:
            "PostgreSQL ve SQLAlchemy kullanılarak uygulamanın veri modelleri ve veritabanı bağlantısı oluşturuldu. Alembic ile şema değişiklikleri yönetiliyor.",
        status: "Temel yapı oluşturuldu",
    },
    {
        number: "03",
        title: "Docker ve geliştirme ortamı",
        description:
            "PostgreSQL geliştirme ortamı Docker ile çalıştırılıyor. Bu yaklaşım, uygulamanın bağımlılıklarını ve geliştirme ortamını düzenli tutmayı amaçlıyor.",
        status: "Geliştirme ortamı kuruldu",
    },
];

export default function DigitalEvidencePage() {
    return (
        <main className="min-h-screen overflow-hidden bg-[#fffdfb] text-[#211516]">
            <header className="site-header">
                <Link href="/" className="wordmark">
                    Meryem Sıla Fidan<span>•</span>
                </Link>

                <nav className="desktop-nav" aria-label="Proje navigasyonu">
                    <Link href="/#home">Ana Sayfa</Link>
                    <Link href="/#projects">Projeler</Link>
                    <Link href="/#skills">Beceriler</Link>
                    <Link href="/#contact">İletişim</Link>
                </nav>

                <Link className="header-contact" href="/#projects">
                    Tüm Projeler <span>↗</span>
                </Link>
            </header>

            <section className="hero-section !min-h-0 !grid-cols-1 !py-16 md:!py-24">
                <div className="mx-auto w-full max-w-6xl">
                    <p className="eyebrow">
                        <span className="eyebrow-dot" />
                        BACKEND · API · DIGITAL INVESTIGATION
                    </p>

                    <div className="mt-8 grid gap-10 md:grid-cols-[1.3fr_0.7fr] md:items-end">
                        <div>
                            <p className="hero-intro">02 / Seçilmiş Proje</p>

                            <h1 className="mt-4 font-serif text-5xl font-normal leading-tight tracking-tight md:text-7xl">
                                Digital Evidence
                                <span className="text-[#7b1426]">.</span>
                            </h1>

                            <h2 className="mt-5 max-w-3xl font-serif text-2xl font-normal leading-snug text-[#7b1426] md:text-3xl">
                                Digital Evidence Investigation API
                            </h2>
                        </div>

                        <p className="max-w-xl text-base leading-8 text-[#716567]">
                            Dijital delil inceleme kayıtlarını yönetmek için geliştirilen
                            bir backend API projesi. FastAPI, PostgreSQL ve Docker
                            kullanılarak yapılandırılan sistemin geliştirme çalışmaları
                            devam ediyor.
                        </p>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-2">
                        {technologies.map((technology) => (
                            <span
                                key={technology}
                                className="rounded-full border border-[#eadedf] bg-white px-4 py-2 text-xs text-[#7b4a53]"
                            >
                                {technology}
                            </span>
                        ))}
                    </div>

                    <div className="mt-9 flex flex-wrap gap-3">
                        <a
                            href="https://github.com/silafidan/digital-investigation-platform"
                            target="_blank"
                            rel="noreferrer"
                            className="button-primary"
                        >
                            GitHub deposunu incele <span>↗</span>
                        </a>

                        <Link href="/#projects" className="button-secondary">
                            ← Diğer projeler
                        </Link>
                    </div>

                    <p className="mt-6 text-sm text-[#7b1426]">
                        ● Geliştirme aşamasında
                    </p>
                </div>
            </section>

            <section className="projects-section !pt-16 md:!pt-24">
                <div className="section-heading">
                    <div>
                        <p className="section-kicker">PROJE BİLEŞENLERİ</p>
                        <h2>Backend altyapısı.</h2>
                    </div>

                    <p className="section-description">
                        API, veri tabanı ve geliştirme ortamı için oluşturulan temel
                        bileşenler.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
                    {projectDetails.map((detail) => (
                        <article
                            key={detail.number}
                            className="overflow-hidden rounded-lg border border-[#eadedf] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                            <div className="flex items-center justify-between border-b border-[#eadedf] px-5 py-4">
                                <span className="text-xs tracking-[0.16em] text-[#7b1426]">
                                    {detail.number} / DIGITAL EVIDENCE
                                </span>
                                <span className="text-[#7b1426]">↗</span>
                            </div>

                            <div className="min-h-44 bg-[#f8f0ef] p-7 md:p-9">
                                <span className="font-serif text-5xl text-[#7b1426]">
                                    {detail.number}
                                </span>

                                <div className="mt-5 flex flex-wrap gap-2">
                                    {technologies
                                        .slice(
                                            detail.number === "01" ? 0 : detail.number === "02" ? 2 : 5,
                                            detail.number === "01" ? 2 : detail.number === "02" ? 5 : 6
                                        )
                                        .map((technology) => (
                                            <span
                                                key={technology}
                                                className="rounded-full border border-[#eadedf] bg-white px-3 py-1.5 text-xs text-[#7b4a53]"
                                            >
                                                {technology}
                                            </span>
                                        ))}
                                </div>
                            </div>

                            <div className="px-6 py-5">
                                <h3 className="font-serif text-2xl font-normal text-[#211516]">
                                    {detail.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[#716567]">
                                    {detail.description}
                                </p>

                                <p className="mt-4 text-xs tracking-wide text-[#7b1426]">
                                    {detail.status}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="about-section !grid-cols-1 md:!grid-cols-[1fr_1.5fr]">
                <div>
                    <p className="section-kicker">TEKNİK YAKLAŞIM</p>

                    <h2 className="mt-4 font-serif text-4xl font-normal leading-tight">
                        Düzenli ve sürdürülebilir bir backend.
                    </h2>
                </div>

                <div className="about-text">
                    <p>
                        FastAPI uygulama katmanını, SQLAlchemy veri tabanı işlemlerini,
                        PostgreSQL kalıcı veri saklamayı, Alembic ise veri tabanı
                        şeması geçişlerini yönetmek için kullanılıyor.
                    </p>

                    <p className="mt-4">
                        Docker ile yerel PostgreSQL ortamı yapılandırıldı. Kullanıcı
                        doğrulama ve inceleme kayıtlarının yönetimi üzerinde çalışmalar
                        yürütülüyor.
                    </p>

                    <p className="mt-4 text-sm">
                        Proje geliştirme aşamasındadır. Burada belirtilen durumlar
                        mevcut geliştirme sürecini yansıtır; tamamlanmamış özellikler
                        bitmiş gibi sunulmamaktadır.
                    </p>
                </div>
            </section>

            <section className="contact-section">
                <div className="contact-orb" />

                <p className="section-kicker">DAHA FAZLASINI KEŞFET</p>

                <h2>Diğer projelerime göz at.</h2>

                <p>
                    Backend, yapay zekâ ve otomasyon alanlarındaki çalışmalarım.
                </p>

                <Link href="/#projects" className="button-light">
                    Tüm projeler <span>↗</span>
                </Link>
            </section>

            <footer className="site-footer">
                <Link href="/" className="wordmark">
                    Meryem Sıla Fidan<span>•</span>
                </Link>

                <p>© 2026 · Özenle tasarlandı ve geliştirildi.</p>

                <Link href="/#home">ANA SAYFAYA DÖN ↑</Link>
            </footer>
        </main>
    );
}
