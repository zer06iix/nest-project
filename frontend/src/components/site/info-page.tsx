import { Header } from '@/components/marketplace'
import { SiteFooter } from '@/components/site/site-footer'

export function InfoPage({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string
  title: string
  children: React.ReactNode
}) {
  return (
    <>
      <Header />
      <main className='container section info-page'>
        <p className='eyebrow'>{eyebrow}</p>
        <h1 className='mt-2'>{title}</h1>
        {children}
      </main>
      <SiteFooter />
    </>
  )
}
