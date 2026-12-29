import { useEffect, useRef, useState } from 'react'
import { Brand, Heading, Icon, LinkButton, ProductCard, Seal, Spark } from './BakeryUI'
import { brand, categories, gallery, imagePath, links, products, reviews, type BakeryImage, type Category, type Product } from './bakery'

type Preview = { kind: 'product'; item: Product } | { kind: 'gallery'; item: BakeryImage }
const enquiryText = (item?: string) => `Hello Sweet Crumbs! I'd like to enquire about ${item ?? 'a bakery order'}.\n\nPickup date:\nQuantity:\nAny other details:`
const whatsappLink = (item?: string) => `https://wa.me/?text=${encodeURIComponent(enquiryText(item))}`

export default function App() {
  const [navOpen, setNavOpen] = useState(false)
  const [active, setActive] = useState(() => window.location.hash.slice(1) || 'home')
  const [category, setCategory] = useState<Category>('Pastries')
  const [preview, setPreview] = useState<Preview | null>(null)
  const [enquiry, setEnquiry] = useState<string>()
  const [review, setReview] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const menuToggle = useRef<HTMLButtonElement>(null)
  const cursor = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const sync = () => setActive(window.location.hash.slice(1) || 'home')
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    if (!navOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setNavOpen(false)
        menuToggle.current?.focus()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [navOpen])

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
          observer.unobserve(entry.target)
        }
      }
    }, { threshold: 0.12 })
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const element = dialog.current
    if (preview && element && !element.open) element.showModal()
  }, [preview])

  const quickView = (item: Product) => setPreview({ kind: 'product', item })
  const currentReview = reviews[review]

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="header" id="home">
      <div className="shell header-inner">
        <Brand />
        <nav className={`main-nav${navOpen ? ' is-open' : ''}`} id="main-nav" aria-label="Primary navigation">
          {links.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setNavOpen(false)}>{label}</a>)}
          <a className="mobile-order" href="#contact" onClick={() => setNavOpen(false)}>Order Now <Icon name="diagonal" size={16} /></a>
        </nav>
        <div className="header-order"><LinkButton href="#contact" icon="diagonal">Order Now</LinkButton></div>
        <button ref={menuToggle} className="nav-toggle round-button" type="button" aria-label={navOpen ? 'Close menu' : 'Open menu'} aria-expanded={navOpen} aria-controls="main-nav" onClick={() => setNavOpen(!navOpen)}><Icon name={navOpen ? 'close' : 'menu'} size={22} /></button>
      </div>
    </header>

    <main id="main">
      <section className="shell hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><Spark size={14} /> THE NEIGHBORHOOD BAKE SHOP</p>
          <h1 id="hero-title">A little sweetness,<br /><em>beautifully made.</em></h1>
          <p className="hero-description">Handcrafted pastries, celebration cakes, and everyday treats. Made slowly, baked fresh, and best shared.</p>
          <div className="hero-actions"><LinkButton href="#menu">Explore Our Menu</LinkButton><LinkButton href="#story" variant="outline">Our Story</LinkButton></div>
        </div>
        <figure className="hero-figure">
          <div className="hero-image image-frame"><img src={imagePath('hero')} alt="Two richly golden croissants on a ceramic plate" width="1280" height="960" fetchPriority="high" /></div>
          <Seal />
          <figcaption><span>01 / FROM THE OVEN</span><span>THE BUTTER CROISSANT</span></figcaption>
        </figure>
      </section>

      <div className="values" aria-label="Baked fresh daily, made by hand, seasonal ingredients, always a little sweet">
        <div className="shell values-inner" aria-hidden="true"><Spark /> <span>Baked fresh daily</span><Spark /> <span>Made by hand</span><Spark /> <span>Seasonal ingredients</span><Spark /> <span>Always a little sweet</span><Spark /></div>
      </div>

      <section className="shell section favorites" aria-label="Bestsellers" data-reveal>
        <Heading label="THE GOOD STUFF" description="The bakes our neighbors come back for, again and again.">Fresh from <em>the oven.</em></Heading>
        <div className="product-grid">{products.slice(0, 4).map((item) => <ProductCard key={item.name} product={item} onPreview={quickView} />)}</div>
        <div className="center-action"><LinkButton href="#menu" variant="outline">Explore the Full Menu</LinkButton></div>
      </section>

      <section id="story" className="story section" aria-label="Our story">
        <div className="shell story-grid" data-reveal>
          <figure className="story-figure"><div className="image-frame"><img src={imagePath('process')} alt="Hands shaping dough on a floured bakery workbench" loading="lazy" width="508" height="508" /></div><figcaption>01 / A little flour goes a long way.</figcaption></figure>
          <div className="story-copy">
            <Heading label="OUR STORY">Good things <br /> <em>take thyme.</em></Heading>
            <p>Sweet Crumbs started with a borrowed mixer, a well-loved recipe notebook, and a habit of sending friends home with something sweet.</p>
            <p>Today we bake a little more, but the good parts haven’t changed: real butter, seasonal fruit, and enough time to do things properly.</p>
            <details><summary>More about Sweet Crumbs <Icon name="plus" size={16} /></summary><p>Before the shop opens, we shape the day’s bread and roll out our pastry dough by hand. The counter changes with the seasons, but there’s always a place for the bakes that started it all.</p></details>
          </div>
        </div>
      </section>

      <section className="shell section menu-section" id="menu" aria-label="The bakery menu" data-reveal>
        <Heading label="THE BAKE SHOP" description="Something for the table, the walk home, or just because.">Find your <em>little treat.</em></Heading>
        <div className="filters" role="group" aria-label="Filter menu by category">{categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <p className="sr-only" aria-live="polite">Showing {products.filter((item) => item.category === category).length} items in {category}.</p>
        <div key={category} className="product-grid menu-grid">{products.filter((item) => item.category === category).map((item) => <ProductCard key={item.name} product={item} onPreview={quickView} />)}</div>
        <p className="menu-note">Sample prices shown. The counter changes with the seasons.</p>
      </section>

      <section id="gallery" className="gallery-section section" aria-label="Gallery">
        <div className="shell" data-reveal>
          <Heading label="THE CRUMB JOURNAL" description="A few favorite moments from the shop and the kitchen.">Behind <em>the bakes.</em></Heading>
          <div className="gallery-grid">{gallery.map((item) => <figure className="gallery-item" key={item.image}>
            <button className="image-frame gallery-button" type="button" aria-label={`Enlarge: ${item.alt}`} onClick={() => setPreview({ kind: 'gallery', item })}
              onPointerMove={(event) => { if (event.pointerType === 'mouse' && cursor.current) { cursor.current.style.left = `${event.clientX}px`; cursor.current.style.top = `${event.clientY}px`; cursor.current.dataset.visible = 'true' } }}
              onPointerLeave={() => { if (cursor.current) delete cursor.current.dataset.visible }}>
              <img src={imagePath(item.image)} alt={item.alt} loading="lazy" width="508" height="508" /><span className="gallery-icon"><Icon name="diagonal" size={16} /></span>
            </button><figcaption>{item.caption}</figcaption>
          </figure>)}</div>
          <span className="gallery-cursor" ref={cursor} aria-hidden="true">VIEW</span>
        </div>
      </section>

      <section className="testimonials section" aria-label="Fictional customer testimonials">
        <div className="shell testimonial-inner" data-reveal>
          <p className="eyebrow"><Spark size={13} /> KIND WORDS</p>
          <figure aria-live="polite" className="review" key={review}><blockquote>“{currentReview.quote}”</blockquote><figcaption><strong>{currentReview.name}</strong> <span>·</span> {currentReview.context}</figcaption></figure>
          <div className="review-controls"><button className="round-button" type="button" aria-label="Previous review" onClick={() => setReview((review + reviews.length - 1) % reviews.length)}><Icon name="left" /></button><span>{String(review + 1).padStart(2, '0')} / 0{reviews.length}</span><button className="round-button" type="button" aria-label="Next review" onClick={() => setReview((review + 1) % reviews.length)}><Icon name="arrow" /></button></div>
          <p className="demo-note">Fictional reviews for this bakery concept.</p>
        </div>
      </section>

      <section className="shell section visit" id="visit" aria-label="Visit us" data-reveal>
        <div>
          <Heading label="COME ON IN">See you <em>soon.</em></Heading>
          <div className="visit-details"><div><h3>Find us</h3><address>{brand.address[0]}<br />{brand.address[1]}</address><p><a href={`mailto:${brand.email}`}>{brand.email}</a><br /><span>{brand.phone}</span></p><a className="social" href={brand.instagram} target="_blank" rel="noreferrer"><Icon name="instagram" size={16} /> Instagram <Icon name="diagonal" size={13} /></a></div><div><h3>Shop hours</h3><dl>{brand.hours.map(([day, time]) => <div key={day}><dt>{day}</dt><dd>{time}</dd></div>)}</dl></div></div>
          <p className="demo-note">Sample location, hours, and contact details.</p>
        </div>
        <div className="map" role="img" aria-label="Illustrated placeholder map for 24 Honeycomb Lane">
          <svg aria-hidden="true" viewBox="0 0 550 350" preserveAspectRatio="xMidYMid slice"><rect width="550" height="350" fill="#e8e8d9"/><path d="M0 231l129 5 3 114H0ZM411 0h139v112l-100-18Z" fill="#cdd5ac"/><path d="M-10 50 562 177M-10 103l562 124M42-10l74 370M201-10l20 370M342-10l-39 370M462-10 390 360M-10 281l572-4M-10 216l572 10" stroke="#f8f3e9" strokeWidth="13" fill="none"/><path d="M-10 314 562 68M-10 80l562 117" stroke="#f8f3e9" strokeWidth="22" fill="none"/><path d="M-10 314 562 68" stroke="#d9c2a2" strokeWidth="1.6" strokeDasharray="5 4" fill="none"/></svg>
          <div className="map-label"><Icon name="pin" size={21} /> Sweet Crumbs</div><span className="map-note">ILLUSTRATED MAP / DEMO LOCATION</span>
        </div>
      </section>

      <section id="contact" className="contact" aria-label="Order enquiries"><div className="shell contact-inner"><div><Heading label="SOMETHING SWEET IN MIND?">Let’s bake <em>something.</em></Heading><p>{enquiry ? `Your enquiry draft is for ${enquiry}.` : 'A birthday cake, a pastry box, or a little something for the office? Tell us what you have in mind.'}</p></div><div><LinkButton href={whatsappLink(enquiry)} variant="light" icon="diagonal">Draft a WhatsApp Enquiry</LinkButton><p className="contact-note">Demo only · No bakery number connected</p></div></div></section>
    </main>

    <footer className="footer"><div className="shell"><div className="footer-main"><div><Brand /><p>{brand.tagline}</p></div><nav aria-label="Footer navigation">{links.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav><a className="social" href={brand.instagram} target="_blank" rel="noreferrer"><Icon name="instagram" size={17} /> Instagram <Icon name="diagonal" size={13} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {brand.name}</span><span>A fictional artisan bakery website template.</span><a href="#home">Back to top ↑</a></div></div></footer>

    <dialog className={`preview-dialog${preview?.kind === 'gallery' ? ' preview-dialog--gallery' : ''}`} ref={dialog} aria-label={preview?.kind === 'product' ? preview.item.name : 'Gallery preview'} onClose={() => setPreview(null)} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
      {preview && <div className="preview-content"><button className="round-button dialog-close" type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}><Icon name="close" /></button><img src={imagePath(preview.item.image)} alt={preview.item.alt} />
        {preview.kind === 'product' ? <div className="preview-copy"><p className="eyebrow"><Spark size={12} />{preview.item.category}</p><h2>{preview.item.name}</h2><p>{preview.item.note}</p><p className="preview-price">{preview.item.price} <span>· sample price</span></p><a className="button button--solid" href="#contact" onClick={() => { setEnquiry(preview.item.name); dialog.current?.close() }}>Enquire about this bake <Icon name="arrow" size={16} /></a></div> : <p className="preview-caption">{preview.item.caption}</p>}
      </div>}
    </dialog>
  </>
}
