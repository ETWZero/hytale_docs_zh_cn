import type { Metadata, Viewport } from "next";
import { RootProvider } from "fumadocs-ui/provider/next";
import "./styles/global.css";
import "./styles/official-docs.css";
import "./styles/transitions.css";

export const metadata: Metadata = {
  title: {
    default: "Hytale 文档的中文社区翻译",
    template: "%s | Hytale 文档的中文社区翻译",
  },
  description:
    "分叉自 HytaleModding 的 Hytale 官方模组开发文档中文翻译版，在此基础上同步官方网站的文档。",
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="transition-colors">
        <RootProvider theme={{ defaultTheme: "dark", enableSystem: false }}>
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
