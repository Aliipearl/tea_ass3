import './globals.css';

export const metadata = {
  title: 'تعلم',
  description: 'منصة تعليمية للأطفال: صعوبات التعلم، الصم والبكم، المكفوفون، وطيف التوحد',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@500;700;900&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-[#fff8e7] font-cairo text-[#2b2d42] dark:bg-[#1d1b2e] dark:text-[#fff7e0]">
        {children}
      </body>
    </html>
  );
}
