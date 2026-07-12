import { TOKEN } from "@xarvea/shared";

export const CONTRACT_ADDRESS = TOKEN.contractAddress;
export const CONTRACT_DISPLAY = `${TOKEN.contractAddress.slice(0, 8)}...${TOKEN.contractAddress.slice(-4)}`;

export function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator === "undefined" || !navigator.clipboard) {
    return Promise.resolve(false);
  }
  return navigator.clipboard.writeText(text).then(
    () => true,
    () => false,
  );
}
