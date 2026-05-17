"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";

/** Small bespoke wrap of RainbowKit's ConnectButton to match Eclipse's dark UI. */
export function ConnectWalletButton() {
  return (
    <ConnectButton.Custom>
      {({ account, chain, openConnectModal, openAccountModal, openChainModal, mounted }) => {
        const ready = mounted;
        const connected = ready && account && chain;
        return (
          <div
            {...(!ready && {
              "aria-hidden": true,
              style: { opacity: 0, pointerEvents: "none", userSelect: "none" },
            })}
          >
            {(() => {
              if (!connected) {
                return (
                  <button
                    type="button"
                    onClick={openConnectModal}
                    className="border border-line-2 bg-surface rounded-lg px-3 md:px-4 py-2 text-[12px] md:text-[12.5px] font-medium hover:bg-white/[0.06] transition-colors whitespace-nowrap"
                  >
                    Connect
                  </button>
                );
              }
              if (chain.unsupported) {
                return (
                  <button
                    type="button"
                    onClick={openChainModal}
                    className="border border-danger/50 text-danger rounded-lg px-3 py-2 text-[12.5px] font-medium"
                  >
                    Wrong network
                  </button>
                );
              }
              return (
                <button
                  type="button"
                  onClick={openAccountModal}
                  className="border border-line-2 bg-surface rounded-lg px-3 py-2 text-[12.5px] font-medium hover:bg-white/[0.06] transition-colors inline-flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-success" />
                  {account.displayName}
                  {account.displayBalance ? (
                    <span className="text-muted ml-1">{account.displayBalance}</span>
                  ) : null}
                </button>
              );
            })()}
          </div>
        );
      }}
    </ConnectButton.Custom>
  );
}
