
import Image from "next/image";
import Link from "next/link";

const screenshots = [
    { file: "register.png", title: "Kayıt Ekranı", number: "01" },
    { file: "dashboard.png", title: "Hasta Paneli", number: "02" },
    { file: "ai-assistant.png", title: "Yapay Zekâ Asistanı", number: "03" },
    { file: "conversation-example.png", title: "Sohbet ve Değerlendirme", number: "04" },
    { file: "appointments.png", title: "Randevu Takibi", number: "05" },
    { file: "doctor-panel.png", title: "Doktor Paneli", number: "06" },
    { file: "medication.png", title: "İlaç Takibi", number: "07" },
    { file: "psychological-tests.png", title: "Psikolojik Testler", number: "08" },
    { file: "test-results.png", title: "Test Sonuçları", number: "09" },
    { file: "architecture.png", title: "Sistem Mimarisi", number: "10" },
    { file: "workflow.png", title: "n8n AI Agent İş Akışı", number: "11" },
];

const technologies = [
    "Python",
    "Flask",
    "SQLAlchemy",
    "SQLite",
    "n8n",
    "OpenAI API",
];

export default function SmartHealthPage() {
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
                        AI · PSİKOLOJİK SAĞLIK · LİSANS BİTİRME PROJESİ
                    </p>

                    <div className="mt-8 grid gap-10 md:grid-cols-[1.3fr_0.7fr] md:items-end">
                        <div>
                            <p className="hero-intro">01 / Seçilmiş Proje</p>
                            <h1 className="mt-4 font-serif text-5xl font-normal leading-tight tracking-tight md:text-7xl">
                                SmartHealth<span className="text-[#7b1426]">.</span>
                            </h1>

                            <h2 className="mt-5 max-w-3xl font-serif text-2xl font-normal leading-snug text-[#7b1426] md:text-3xl">
                                Yapay Zekâ Destekli Psikolojik Hasta Takip ve Yönlendirme Sistemi
                            </h2>
                        </div>

                        <p className="max-w-xl text-base leading-8 text-[#716567]">
                            Psikolojik belirtilerin değerlendirilmesini ve uygun uzmanlık
                            alanlarına yönlendirmeyi desteklemek için geliştirilen web tabanlı
                            bir lisans bitirme projesi.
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
                            href="https://github.com/nezihakrgl/HastaTakipSistemiProje"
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
                </div>
            </section>

            <section className="projects-section !pt-16 md:!pt-24">
                <div className="section-heading">
                    <div>
                        <p className="section-kicker">PROJE GALERİSİ</p>
                        <h2>Uygulamadan görüntüler.</h2>
                    </div>
                    <p className="section-description">
                        Kullanıcı arayüzleri, takip modülleri ve projenin teknik
                        mimarisinden seçilmiş ekranlar.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
                    {screenshots.map((screenshot) => (
                        <article
                            key={screenshot.file}
                            className="overflow-hidden rounded-lg border border-[#eadedf] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                            <div className="flex items-center justify-between border-b border-[#eadedf] px-5 py-4">
                                <span className="text-xs tracking-[0.16em] text-[#7b1426]">
                                    {screenshot.number} / SMARTHEALTH
                                </span>
                                <span className="text-[#7b1426]">↗</span>
                            </div>

                            <div className="relative aspect-[16/10] bg-[#f8f0ef]">
                                <Image
                                    src={`/projects/smarthealth/${screenshot.file}`}
                                    alt={screenshot.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-contain p-3"
                                />
                            </div>

                            <div className="px-6 py-5">
                                <h3 className="font-serif text-2xl font-normal text-[#211516]">
                                    {screenshot.title}
                                </h3>
                                <p className="mt-2 text-sm leading-7 text-[#716567]">
                                    SmartHealth projesinin arayüz ve işleyişini gösteren ekran.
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
                        Birbirine bağlı akıllı modüller.
                    </h2>
                </div>

                <div className="about-text">
                    <p>
                        Backend tarafında Flask ve SQLAlchemy, veri saklama için SQLite
                        kullanıldı. Yapay zekâ iş akışında n8n, webhook entegrasyonu ve
                        OpenAI API bileşenlerinden yararlanıldı.
                    </p>
                    <p className="mt-4">
                        Sistem; yapay zekâ destekli sohbet, kural tabanlı risk analizi,
                        psikolojik testler, randevu ve ilaç takibi gibi modülleri bir araya
                        getirir.
                    </p>
                    <p className="mt-4 text-sm">
                        Bu çalışma akademik bir yazılım projesidir; profesyonel psikolojik
                        değerlendirme veya klinik tanının yerine geçmez.
                    </p>
                </div>
            </section>

            <section className="contact-section">
                <div className="contact-orb" />
                <p className="section-kicker">DAHA FAZLASINI KEŞFET</p>
                <h2>Diğer projelerime göz at.</h2>
                <p>Backend, yapay zekâ ve otomasyon alanlarındaki çalışmalarım.</p>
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
