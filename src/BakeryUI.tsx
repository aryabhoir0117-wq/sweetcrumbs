import type { ReactNode } from 'react'
import { brand, imagePath, type Product } from './bakery'

export function Icon({ name, size = 18 }: { name: 'arrow' | 'diagonal' | 'menu' | 'close' | 'plus' | 'left' | 'pin' | 'instagram'; size?: number }) {
  const paths = {
    arrow: 'M3 12h17m-7-7 7 7-7 7', diagonal: 'M5 19 19 5M7 5h12v12',
    menu: 'M3 8h18M3 16h18', close: 'm5 5 14 14M19 5 5 19', plus: 'M12 4v16M4 12h16',
    left: 'M21 12H4m7-7-7 7 7 7', pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
    instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h.01',
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

export function Spark({ size = 16 }: { size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"><path d="M12 1v22M1 12h22M4.2 4.2l15.6 15.6m0-15.6L4.2 19.8" /></svg>
}

export function Brand() {
  return <a className="brand" href="#home" aria-label={`${brand.name} home`}><Spark size={22} /><span>{brand.name}<small>ARTISAN BAKERY</small></span></a>
}

export function LinkButton({ href, children, variant = 'solid', icon = 'arrow' }: { href: string; children: ReactNode; variant?: 'solid' | 'outline' | 'text' | 'light'; icon?: 'arrow' | 'diagonal' }) {
  return <a className={`button button--${variant}`} href={href}>{children}<Icon name={icon} size={16} /></a>
}

export function Heading({ label, children, description }: { label: string; children: ReactNode; description?: string }) {
  return <div className="section-heading"><p className="eyebrow"><Spark size={12} />{label}</p><h2>{children}</h2>{description && <p className="section-description">{description}</p>}</div>
}

export function ProductCard({ product, onPreview }: { product: Product; onPreview: (product: Product) => void }) {
  return <article className="product">
    <button className="product-image image-frame" type="button" aria-label={`Quick view: ${product.name}`} onClick={() => onPreview(product)}>
      <img src={imagePath(product.image)} alt={product.alt} loading="lazy" width="508" height="508" />
      <span className="product-preview" aria-hidden="true"><span>Quick view</span><Icon name="plus" size={17} /></span>
    </button>
    <div className="product-title"><h3>{product.name}</h3><span>{product.price}</span></div>
    <p>{product.description}</p>
  </article>
}

export function Seal() {
  return <svg className="hero-seal" viewBox="0 0 120 120" aria-hidden="true">
    <circle cx="60" cy="60" r="58" fill="var(--caramel)" /><circle cx="60" cy="60" r="51.5" fill="none" stroke="currentColor" opacity=".45" strokeWidth=".65" />
    <defs><path id="seal-top" d="M21 60a39 39 0 0 1 78 0" /><path id="seal-bottom" d="M15 62a45 45 0 0 0 90 0" /></defs>
    <text textAnchor="middle"><textPath href="#seal-top" startOffset="50%">SMALL BATCH</textPath><textPath href="#seal-bottom" startOffset="50%">BIG HEART</textPath></text>
    <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M39 66c-1-10 7-19 21-19s22 9 21 19c-6 4-14 3-21 0-7 3-15 4-21 0Zm10-16 3 18m17-18-2 18m-7-21v19M40 58l-5 10 8-1m37-9 5 10-8-1" /><path d="M32 53v6m-3-3h6m53-3v6m-3-3h6" /></g>
  </svg>
}
