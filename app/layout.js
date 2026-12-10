export const metadata = {
  title: 'Mevach Cloud — Dashboard',
  description: 'Deploy and manage your cloud apps on Mevach',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif', backgroundColor: '#0a0a0f', color: '#f4f4f8' }}>
        {children}
      </body>
    </html>
  );
                   }
