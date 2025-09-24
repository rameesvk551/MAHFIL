import './global.css';
import Header from './shared/widgets/header';

export const metadata = {
  title: 'RAIH',
  description: 'Ecommerce SaaS Application',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>

        <Header/>
       
        {children}
      </body>
    </html>
  )
}
