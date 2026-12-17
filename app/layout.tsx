import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import StyledComponentsRegistry from "@/lib/registry";
import Providers from "@/components/Providers";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  title: "Lacrei Saúde",
  description:
    "Encontre profissionais de saúde que acolhem a comunidade LGBTQIAPN+.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={nunito.variable}>
      <body>
        <StyledComponentsRegistry>
          <Providers>{children}</Providers>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
