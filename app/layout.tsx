import './globals.css'; 

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body className="m-0 p-0 box-border font-sans bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 text-white min-h-screen flex flex-col items-center p-5">
        {children}
      </body>
    </html>
  );
}