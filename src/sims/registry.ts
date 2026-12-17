import type { SimId } from '@/types';

export interface SimMeta {
  id: SimId;
  title: string;
  blurb: string;
  concept: string;
  icon: 'send' | 'link' | 'pickaxe' | 'wallet' | 'key' | 'scale';
}

export const SIMS: SimMeta[] = [
  { id: 'tx-journey', title: 'Transaction Journey', blurb: 'Follow a payment from "send" to six confirmations.', concept: 'How blockchain transactions work', icon: 'send' },
  { id: 'chain', title: 'Chain of Blocks', blurb: 'Edit a block and watch the chain break.', concept: 'How blocks are connected', icon: 'link' },
  { id: 'mining', title: 'Mining Lab', blurb: 'Search for a valid hash, nonce by nonce.', concept: 'How Bitcoin mining works', icon: 'pickaxe' },
  { id: 'wallet', title: 'Wallet & Network', blurb: 'See what a wallet really holds, and restore one.', concept: 'How wallets interact with networks', icon: 'wallet' },
  { id: 'keys', title: 'Keys & Signatures', blurb: 'Sign a message and catch a forgery.', concept: 'How public and private keys work', icon: 'key' },
  { id: 'consensus', title: 'Consensus Arena', blurb: 'Pick block producers by work or by stake.', concept: 'How consensus mechanisms differ', icon: 'scale' },
];

export const getSim = (id: string) => SIMS.find((s) => s.id === id);
