import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { polygon, mainnet } from "wagmi/chains";

export const wagmiConfig = getDefaultConfig({
  appName: "Eclipse",
  // Get a free Project ID at https://cloud.walletconnect.com
  projectId: process.env.NEXT_PUBLIC_WC_PROJECT_ID || "demo",
  chains: [polygon, mainnet],
  ssr: true,
});
