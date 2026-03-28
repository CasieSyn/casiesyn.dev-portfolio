import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CustomCursor from '@/components/layout/CustomCursor'
import SplashProvider from '@/components/providers/SplashProvider'

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SplashProvider>
      <Header />
      <main>{children}</main>
      <CustomCursor />
      <Footer />
    </SplashProvider>
  )
}
