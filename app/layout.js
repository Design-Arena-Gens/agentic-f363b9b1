export const metadata = {
  title: 'Doctor 3D Model Viewer',
  description: '3D animated doctor character',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
