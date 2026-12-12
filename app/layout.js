import "./globals.css";

export const metadata = {
  title: "明明德現炒美食｜線上點餐",
  description: "明明德現炒美食線上點餐（嘉義縣民雄鄉大學路1995號）",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-Hant">
      <body className="font-body min-h-screen">{children}</body>
    </html>
  );
}
