import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpLeft,
  Asterisk,
  Check,
  Code2,
  Compass,
  Heart,
  Layers3,
  Menu,
  PenTool,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';
import { ContactForm } from './components/ContactForm';
import { Reveal } from './components/Reveal';

const navigation = [
  { label: 'نمونه‌کارها', href: '#work' },
  { label: 'خدمات', href: '#services' },
  { label: 'مسیر همکاری', href: '#process' },
  { label: 'درباره بنی', href: '#about' },
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a className={`logo ${light ? 'logo-light' : ''}`} href="#top" aria-label="استودیو بنی، بازگشت به ابتدای صفحه">
      <span className="logo-mark" aria-hidden="true">ب</span>
      <span className="logo-type">
        <strong>بنی</strong>
        <small>استودیو دیجیتال</small>
      </span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-is-open', menuOpen);
    return () => document.body.classList.remove('menu-is-open');
  }, [menuOpen]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  return (
    <header className={`site-header ${scrolled || menuOpen ? 'is-scrolled' : ''}`}>
      <div className="header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="ناوبری اصلی">
          {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a className="header-cta" href="#contact">
          شروع یک پروژه
          <ArrowUpLeft size={18} />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'بستن منو' : 'باز کردن منو'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
      <div id="mobile-navigation" className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <nav aria-label="ناوبری موبایل">
          {navigation.map((item, index) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
              <span>۰{index + 1}</span>{item.label}<ArrowUpLeft size={20} />
            </a>
          ))}
          <a className="button button-primary" href="#contact" onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
            بیایید حرف بزنیم <ArrowLeft size={19} />
          </a>
        </nav>
      </div>
    </header>
  );
}

function SectionIntro({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description?: string }) {
  return (
    <div className="section-intro">
      <div>
        <p className="eyebrow"><span />{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function ProjectCard({
  className = '',
  number,
  title,
  description,
  tags,
  children,
}: {
  className?: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  children: ReactNode;
}) {
  return (
    <article className={`project-card ${className}`}>
      <div className="project-art">{children}<span className="concept-label">پروژه مفهومی</span></div>
      <div className="project-meta">
        <span className="project-number">({number})</span>
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
          <ul className="tag-list" aria-label="خدمات انجام‌شده">
            {tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        </div>
      </div>
    </article>
  );
}

function DashboardArtwork() {
  return (
    <div className="dashboard-stage">
      <div className="dashboard-window" aria-hidden="true">
        <div className="dashboard-topbar">
          <span className="dashboard-brand">پِی</span>
          <span className="dashboard-search" />
          <span className="dashboard-avatar" />
        </div>
        <div className="dashboard-body">
          <div className="dashboard-sidebar">
            <span className="active" /><span /><span /><span /><span />
          </div>
          <div className="dashboard-content">
            <div className="dashboard-greeting"><span>موجودی کل</span><strong>۲۴٬۸۰۰٬۰۰۰ <small>تومان</small></strong></div>
            <div className="dashboard-chart">
              <svg viewBox="0 0 440 150" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#d9f99d" stopOpacity=".45" />
                    <stop offset="1" stopColor="#d9f99d" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 130 C45 125,60 90,95 98 S155 125,190 76 S250 88,282 52 S345 65,380 22 S420 34,440 10 L440 150 L0 150Z" fill="url(#chart-fill)" />
                <path d="M0 130 C45 125,60 90,95 98 S155 125,190 76 S250 88,282 52 S345 65,380 22 S420 34,440 10" fill="none" stroke="#d9f99d" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </div>
            <div className="dashboard-cards"><span /><span /><span /></div>
          </div>
        </div>
      </div>
      <div className="dashboard-float"><span>رضایت کاربران</span><strong>۹۸٪</strong><ArrowUpLeft size={20} /></div>
    </div>
  );
}

function App() {
  const currentYear = new Intl.DateTimeFormat('fa-IR', { year: 'numeric' }).format(new Date());

  return (
    <>
      <a className="skip-link" href="#main-content">پرش به محتوای اصلی</a>
      <Header />
      <main id="main-content">
        <section className="hero" id="top">
          <div className="hero-decoration hero-decoration-one" aria-hidden="true" />
          <div className="hero-decoration hero-decoration-two" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="availability"><span className="status-dot" />پذیرش پروژه‌های جدید<span className="availability-line" /></div>
              <h1>وب‌سایتت فقط<br />دیده نشود؛<br /><span className="hero-accent">به یاد بماند.</span></h1>
              <p className="hero-lead">در بنی، استراتژی، طراحی و کد را کنار هم می‌گذاریم تا برندت تجربه‌ای روشن، سریع و ماندگار داشته باشد.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contact">شروع یک پروژه <ArrowUpLeft size={21} /></a>
                <a className="text-link" href="#work">دیدن نمونه‌کارها <ArrowDown size={18} /></a>
              </div>
              <ul className="hero-assurances" aria-label="ویژگی‌های همکاری">
                <li><Check size={16} />طراحی اختصاصی</li>
                <li><Check size={16} />تجربه راست‌چین</li>
                <li><Check size={16} />کد تمیز و سریع</li>
              </ul>
            </div>

            <div className="hero-visual" aria-label="ترکیب هنری انتزاعی؛ نماد خلاقیت و دقت در استودیو بنی">
              <div className="hero-media">
                <img src="/images/beni-hero.jpg" alt="مجسمه انتزاعی سبز با کره مرجانی و حلقه فلزی" fetchPriority="high" />
                <div className="hero-media-caption">
                  <span>طراحی با فکر.</span>
                  <strong>اجرا با وسواس.</strong>
                </div>
              </div>
              <div className="hero-sticker" aria-hidden="true"><Sparkles size={27} /><span>ایده به<br />تجربه</span></div>
              <div className="hero-note" aria-hidden="true"><Asterisk size={22} /><span>ساخته‌شده برای<br /><strong>فرق‌کردن</strong></span></div>
            </div>
          </div>
          <a className="scroll-cue" href="#work" aria-label="رفتن به بخش نمونه‌کارها"><span>بیشتر ببین</span><ArrowDown size={17} /></a>
        </section>

        <div className="marquee" aria-label="خدمات استودیو: استراتژی، طراحی، توسعه و رشد">
          <div className="marquee-track">
            {[0, 1].map((group) => (
              <div className="marquee-group" key={group} aria-hidden={group === 1}>
                <span>استراتژی</span><Asterisk /><span>تجربه کاربری</span><Asterisk /><span>طراحی رابط</span><Asterisk /><span>توسعه وب</span><Asterisk /><span>هویت دیجیتال</span><Asterisk />
              </div>
            ))}
          </div>
        </div>

        <section className="section work-section" id="work">
          <div className="container">
            <Reveal>
              <SectionIntro
                eyebrow="نمونه‌کارهای منتخب"
                title={<>هر پروژه، یک قصه‌ی <span className="underlined">تازه.</span></>}
                description="از یک ایده‌ی ساده تا محصولی که آدم‌ها دوست دارند هر روز از آن استفاده کنند."
              />
            </Reveal>
            <div className="work-grid">
              <Reveal className="work-item work-item-large">
                <ProjectCard
                  number="۰۱"
                  title="نُوا؛ زیبایی، بی‌پیرایه"
                  description="فروشگاهی آرام و روشن برای برند مراقبت پوست که انتخاب‌کردن را ساده می‌کند."
                  tags={['استراتژی برند', 'طراحی فروشگاه', 'توسعه']}
                >
                  <img src="/images/project-nova.jpg" alt="بسته‌بندی مینیمال محصولات مراقبت پوست نوا" loading="lazy" />
                </ProjectCard>
              </Reveal>
              <Reveal className="work-item" delay={100}>
                <ProjectCard
                  className="project-card-offset"
                  number="۰۲"
                  title="هفت؛ سفر از اینجا شروع می‌شود"
                  description="پلتفرمی برای کشف اقامتگاه‌های خاص و ساختن خاطره‌های دور از شلوغی."
                  tags={['تجربه کاربری', 'طراحی رابط']}
                >
                  <img src="/images/project-haft.jpg" alt="اقامتگاه مدرن میان کوهستان سبز و مه" loading="lazy" />
                </ProjectCard>
              </Reveal>
              <Reveal className="work-item work-item-wide">
                <ProjectCard
                  className="project-wide"
                  number="۰۳"
                  title="پِی؛ مالی، بدون پیچیدگی"
                  description="داشبوردی که عددهای مهم را به تصمیم‌های روشن و قابل‌فهم تبدیل می‌کند."
                  tags={['طراحی محصول', 'داشبورد', 'دیزاین سیستم']}
                >
                  <DashboardArtwork />
                </ProjectCard>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <Reveal>
              <SectionIntro
                eyebrow="از ایده تا اجرا"
                title={<>هر چیزی که برای<br /><span className="green-text">درخشیدن</span> لازم داری.</>}
                description="لازم نیست بین چند تیم مختلف سرگردان شوی؛ مسیر طراحی و ساخت، یک‌جا و منسجم پیش می‌رود."
              />
            </Reveal>
            <Reveal className="services-list">
              <details name="beni-services" open>
                <summary>
                  <span className="service-index">۰۱</span>
                  <span className="service-icon"><Compass /></span>
                  <span className="service-title">استراتژی و جهت‌دهی</span>
                  <span className="service-summary">پیدا کردن مسیر درست، پیش از شروع طراحی</span>
                  <span className="service-plus"><Plus /></span>
                </summary>
                <div className="service-content">
                  <p>با شناخت کسب‌وکار، مخاطب و رقبا، جایگاه برند و هدف محصول را روشن می‌کنیم. خروجی این مرحله نقشه‌ای است که همه تصمیم‌های بعدی بر اساس آن گرفته می‌شوند.</p>
                  <ul><li>پژوهش مخاطب و رقبا</li><li>معماری اطلاعات</li><li>استراتژی محتوا</li><li>نقشه راه محصول</li></ul>
                </div>
              </details>
              <details name="beni-services">
                <summary>
                  <span className="service-index">۰۲</span>
                  <span className="service-icon"><PenTool /></span>
                  <span className="service-title">طراحی تجربه و رابط</span>
                  <span className="service-summary">ساده، زیبا و ساخته‌شده برای آدم‌ها</span>
                  <span className="service-plus"><Plus /></span>
                </summary>
                <div className="service-content">
                  <p>از وایرفریم تا جزئیات حرکت و تعامل، تجربه‌ای می‌سازیم که هم حس برند تو را منتقل کند و هم کاربر را بدون سردرگمی به هدفش برساند.</p>
                  <ul><li>وایرفریم و نمونه اولیه</li><li>طراحی رابط کاربری</li><li>دیزاین سیستم</li><li>طراحی واکنش‌گرا</li></ul>
                </div>
              </details>
              <details name="beni-services">
                <summary>
                  <span className="service-index">۰۳</span>
                  <span className="service-icon"><Code2 /></span>
                  <span className="service-title">توسعه و انتشار</span>
                  <span className="service-summary">کدی سریع، امن و آماده برای رشد</span>
                  <span className="service-plus"><Plus /></span>
                </summary>
                <div className="service-content">
                  <p>طراحی را با فناوری‌های مدرن به محصولی واقعی تبدیل می‌کنیم؛ بهینه برای موبایل، موتورهای جست‌وجو و توسعه‌های آینده، از راه‌اندازی پایگاه داده تا انتشار نهایی.</p>
                  <ul><li>توسعه فرانت‌اند</li><li>اتصال به Supabase</li><li>بهینه‌سازی سرعت و SEO</li><li>استقرار و پشتیبانی</li></ul>
                </div>
              </details>
            </Reveal>
          </div>
        </section>

        <section className="section process-section" id="process">
          <div className="process-orb" aria-hidden="true" />
          <div className="container">
            <Reveal>
              <div className="process-heading">
                <p className="eyebrow eyebrow-light"><span />مسیر همکاری</p>
                <h2>بدون پیچیدگی.<br /><span>با یک نقشه‌ی روشن.</span></h2>
                <p>در هر مرحله می‌دانی کجای مسیر هستیم، چه چیزی می‌سازیم و قدم بعدی چیست.</p>
              </div>
            </Reveal>
            <div className="process-grid">
              {[
                { number: '۰۱', title: 'کشف و گفت‌وگو', text: 'به حرف‌هایت خوب گوش می‌دهیم، سؤال می‌پرسیم و هدف اصلی پروژه را پیدا می‌کنیم.' },
                { number: '۰۲', title: 'نقشه و طراحی', text: 'ساختار و مسیر کاربر را می‌چینیم و بعد زبان بصری مخصوص برندت را طراحی می‌کنیم.' },
                { number: '۰۳', title: 'ساخت و آزمون', text: 'طراحی را به کد تبدیل می‌کنیم و روی دستگاه‌ها و سناریوهای واقعی می‌آزماییمش.' },
                { number: '۰۴', title: 'انتشار و همراهی', text: 'محصول را منتشر می‌کنیم و برای بهترشدن مداوم، کنارت می‌مانیم.' },
              ].map((step, index) => (
                <Reveal className="process-step" delay={index * 90} key={step.number}>
                  <span className="process-number">{step.number}</span>
                  <span className="process-line" />
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </Reveal>
              ))}
            </div>
            <div className="process-bottom"><span>شفاف در هر قدم</span><span>همکاری نزدیک</span><span>تحویل قابل‌پیگیری</span></div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-grid">
            <Reveal className="about-heading">
              <p className="eyebrow"><span />این بنی است</p>
              <h2>کوچک در تیم.<br /><span className="coral-text">بزرگ در دقت.</span></h2>
              <div className="about-doodle" aria-hidden="true"><Layers3 /><span>ساخته‌شده<br />با فکر و علاقه</span></div>
            </Reveal>
            <Reveal className="about-copy" delay={100}>
              <p className="about-lead">بنی یک استودیوی مستقل طراحی و توسعه است؛ برای برندهایی که نمی‌خواهند شبیه بقیه باشند.</p>
              <p>ما معتقدیم نتیجه‌ی خوب از گفت‌وگوی خوب شروع می‌شود. برای همین به‌جای فرایندهای پیچیده و واسطه‌های متعدد، مستقیم و نزدیک با تو کار می‌کنیم؛ از اولین طرح روی کاغذ تا لحظه‌ی انتشار.</p>
              <div className="principles">
                <div><span><Compass /></span><h3>هدف قبل از زیبایی</h3><p>هر انتخاب بصری باید به هدف کسب‌وکار و تجربه کاربر کمک کند.</p></div>
                <div><span><Sparkles /></span><h3>جزئیات، تفاوت می‌سازد</h3><p>از فاصله‌ها و تایپوگرافی تا سرعت بارگذاری، هیچ‌چیز تصادفی نیست.</p></div>
                <div><span><Heart /></span><h3>همکاری، نه فقط تحویل</h3><p>با شفافیت و همراهی، چیزی می‌سازیم که واقعاً به کارت بیاید.</p></div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="container faq-container">
            <Reveal>
              <div className="faq-heading">
                <p className="eyebrow"><span />سؤال‌های پرتکرار</p>
                <h2>شاید پاسخش<br />همین‌جا باشد.</h2>
                <p>سؤال دیگری داری؟ <a href="#contact">برایمان بنویس.</a></p>
              </div>
            </Reveal>
            <Reveal className="faq-list" delay={100}>
              <details>
                <summary>یک پروژه معمولاً چقدر طول می‌کشد؟<Plus /></summary>
                <p>بسته به ابعاد پروژه متفاوت است؛ یک وب‌سایت معرفی معمولاً ۳ تا ۶ هفته و محصولات پیچیده‌تر زمان بیشتری نیاز دارند. بعد از جلسه اول، زمان‌بندی شفاف و مرحله‌به‌مرحله دریافت می‌کنی.</p>
              </details>
              <details>
                <summary>آیا محتوای سایت را هم آماده می‌کنید؟<Plus /></summary>
                <p>در استراتژی محتوا و ساختار متن‌ها همراهت هستیم. تولید کامل محتوا، عکاسی یا تصویرسازی اختصاصی هم می‌تواند بر اساس نیاز به دامنه پروژه اضافه شود.</p>
              </details>
              <details>
                <summary>بعد از انتشار هم پشتیبانی داری؟<Plus /></summary>
                <p>بله. دوره رفع اشکال و آموزش استفاده بخشی از تحویل پروژه است. برای توسعه، بهینه‌سازی و پشتیبانی مداوم هم می‌توانیم مسیر همکاری جداگانه‌ای تعریف کنیم.</p>
              </details>
              <details>
                <summary>امکان بازطراحی سایت فعلی وجود دارد؟<Plus /></summary>
                <p>حتماً. ابتدا سایت فعلی را از نظر تجربه کاربری، محتوا، ظاهر و عملکرد فنی بررسی می‌کنیم؛ بعد پیشنهاد می‌دهیم چه بخش‌هایی حفظ و چه بخش‌هایی دوباره ساخته شوند.</p>
              </details>
            </Reveal>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container">
            <div className="contact-shell">
              <div className="contact-copy">
                <p className="eyebrow eyebrow-light"><span />حالا نوبت قصه‌ی توست</p>
                <h2>یک ایده داری؟<br /><span>بیایید بسازیمش.</span></h2>
                <p>لازم نیست همه‌چیز را از قبل بدانی. همین که چه چیزی در ذهنت است را بنویسی، برای شروع کافی است.</p>
                <div className="contact-expectations">
                  <div><span>۰۱</span><p><strong>فرم را پر کن</strong>فقط چند دقیقه زمان می‌برد.</p></div>
                  <div><span>۰۲</span><p><strong>باهم صحبت می‌کنیم</strong>برای شناخت بهتر هدف و نیازت.</p></div>
                  <div><span>۰۳</span><p><strong>نقشه راه می‌گیری</strong>با زمان‌بندی و مسیر روشن.</p></div>
                </div>
                <div className="contact-signature" aria-hidden="true">بنی<Asterisk /></div>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div><Logo light /><p>طراحی معنادار. توسعه دقیق.<br />تجربه‌هایی که به یاد می‌مانند.</p></div>
            <a className="footer-big-link" href="#contact">یک چیز خوب بسازیم <ArrowUpLeft /></a>
          </div>
          <div className="footer-bottom">
            <p>© {currentYear} استودیو بنی؛ ساخته‌شده با <Heart size={14} aria-label="علاقه" /> و کد تمیز.</p>
            <nav aria-label="پیوندهای پابرگ">
              <a href="#work">نمونه‌کارها</a>
              <a href="#services">خدمات</a>
              <a href="https://github.com/tomasrakpos/Beni" target="_blank" rel="noreferrer"><Code2 size={16} />گیت‌هاب</a>
            </nav>
            <a className="back-to-top" href="#top">بازگشت به بالا <ArrowUpLeft size={17} /></a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
