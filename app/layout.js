import './globals.css'

export const metadata = {
  title: 'TV Repair & Service in Bengaluru | InstaFixHome - Free Pickup & Drop',
  description: 'Professional TV Repair & Service in Bengaluru. Free pickup & drop, 6 months warranty. Expert repair for Samsung, LG, Sony, OnePlus & more. LED, LCD, Smart TV specialists serving all areas of Bengaluru.',
  keywords: 'TV repair Bengaluru, television repair, LED TV repair, Smart TV repair, Samsung TV repair, LG TV repair, free pickup drop, TV service Bengaluru',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white">
        {children}
      </body>
    </html>
  )
}
