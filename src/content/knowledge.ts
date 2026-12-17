import type { HistoryEvent, InfoCard, Myth } from '@/types';

export const myths: Myth[] = [
  { id: 'anonymous', myth: 'Bitcoin is completely anonymous.', reality: 'Bitcoin is pseudonymous, and every transaction is public forever.', detail: 'Addresses are not names, but blockchain analysis firms link addresses to people using exchange records and spending patterns. Law enforcement has traced many criminals this way, including in the 2016 Bitfinex hack case.' },
  { id: 'criminals', myth: 'Crypto is mainly used by criminals.', reality: 'Illicit activity is a small share of total on-chain volume.', detail: 'Blockchain analytics firm Chainalysis estimates illicit addresses received well under 1% of on-chain transaction volume in recent years. Crime does happen, especially scams and hacks, but most activity is trading, investing and transfers. Cash remains far more widely used for crime.' },
  { id: 'guaranteed', myth: 'Crypto always goes up in the long run.', reality: 'Nothing guarantees future prices. Many cryptocurrencies have gone to zero.', detail: 'Survivorship bias makes winners visible and failures forgotten. Thousands of tokens launched in 2017 and 2021 lost almost all value. Past performance does not predict future results.' },
  { id: 'too-late', myth: 'You need to buy a whole bitcoin.', reality: 'Bitcoin is divisible into 100 million satoshis.', detail: 'A unit price says nothing about whether something is "affordable" or "cheap". The whole-coin idea leads people towards assets with low unit prices, which is a misunderstanding of how value works.' },
  { id: 'cheap', myth: 'A token priced at $0.001 is cheap and can easily reach $1.', reality: 'Price per token means little without supply.', detail: 'A token with 1 trillion units at $0.001 already has a $1 billion market cap. Reaching $1 would require a $1 trillion market cap. Always consider supply alongside price.' },
  { id: 'blockchain-hack', myth: 'Bitcoin has been hacked many times.', reality: 'The Bitcoin protocol has not been broken; exchanges and wallets have.', detail: 'Major losses (Mt. Gox, Bitfinex, many others) came from hacked companies, stolen keys or scams, not from breaking Bitcoin\'s cryptography. One serious early bug was a 2010 overflow bug that created billions of coins, which developers fixed within hours.' },
  { id: 'wallet-coins', myth: 'My coins are stored in my wallet app.', reality: 'Coins live on the blockchain. Your wallet holds the keys.', detail: 'That is why you can restore funds on a new device using your seed phrase, and why anyone with your seed phrase can access your funds from anywhere.' },
  { id: 'energy-waste', myth: 'All cryptocurrencies use huge amounts of energy.', reality: 'Energy use depends on the consensus mechanism.', detail: 'Proof of Work networks like Bitcoin use substantial electricity. Proof of Stake networks like Ethereum (since 2022) use a tiny fraction. Generalising from one to all is inaccurate.' },
  { id: 'stable-safe', myth: 'Stablecoins are risk-free.', reality: 'Stablecoins carry issuer, reserve, design and regulatory risks.', detail: 'TerraUSD collapsed in 2022, and even USDC briefly fell to about $0.88 in March 2023 when part of its reserves were stuck at a failing bank. Issuers can also freeze tokens.' },
  { id: 'blockchain-truth', myth: 'If it is on the blockchain, it must be true.', reality: 'Blockchains preserve data; they do not verify real-world truth.', detail: 'A blockchain proves that a record was written and not changed afterwards. If someone records false information, the blockchain stores the false information faithfully. This is the "garbage in, garbage out" problem.' },
  { id: 'no-regulation', myth: 'Crypto is unregulated everywhere.', reality: 'Many countries regulate crypto businesses, and rules are growing.', detail: 'Exchanges commonly must register and verify customers. The EU\'s MiCA regulation applied from 2024, and many countries tax crypto gains. Rules vary widely, so local laws matter.' },
  { id: 'audited-safe', myth: 'An audited smart contract cannot be hacked.', reality: 'Audits reduce risk; they do not eliminate it.', detail: 'Audits review code at one point in time and can miss bugs. Several large DeFi exploits hit audited protocols, sometimes via the way protocols interacted with each other.' },
];

export const history: HistoryEvent[] = [
  { date: 'Oct 2008', title: 'The Bitcoin white paper', text: 'Satoshi Nakamoto publishes "Bitcoin: A Peer-to-Peer Electronic Cash System".' },
  { date: 'Jan 2009', title: 'Genesis block', text: 'The Bitcoin network starts. Days later, Hal Finney receives the first Bitcoin transaction from Satoshi.' },
  { date: 'May 2010', title: 'Bitcoin Pizza Day', text: 'Laszlo Hanyecz pays 10,000 BTC for two pizzas, one of the first real-world purchases.' },
  { date: 'Feb 2014', title: 'Mt. Gox collapses', text: 'The largest Bitcoin exchange of its time halts withdrawals and later reports about 850,000 BTC missing, a lasting lesson about custody.' },
  { date: 'Jul 2015', title: 'Ethereum launches', text: 'A programmable blockchain goes live, enabling smart contracts and tokens.' },
  { date: 'Jun 2016', title: 'The DAO exploit', text: 'A smart contract bug drains about a third of The DAO\'s funds; Ethereum hard-forks, and Ethereum Classic continues the old chain.' },
  { date: 'Aug 2017', title: 'SegWit and Bitcoin Cash', text: 'Bitcoin activates Segregated Witness; a group favouring bigger blocks forks off to create Bitcoin Cash.' },
  { date: '2017', title: 'The ICO boom', text: 'Thousands of projects raise money by selling tokens, many with only a white paper. Regulators later act against fraudulent offerings.' },
  { date: '2018', title: 'Lightning Network on mainnet', text: 'Early Lightning implementations go live on Bitcoin mainnet for fast, small payments.' },
  { date: '2020', title: '"DeFi Summer"', text: 'Lending protocols and decentralized exchanges grow rapidly, popularising liquidity mining.' },
  { date: 'Mar 2021', title: 'NFT mania peaks in headlines', text: 'Beeple\'s digital artwork sells at Christie\'s for about $69 million.' },
  { date: 'Sep 2021', title: 'El Salvador adopts Bitcoin', text: 'The first country to make Bitcoin legal tender. Mandatory acceptance was later removed in early 2025.' },
  { date: 'Nov 2021', title: 'Taproot activates', text: 'Bitcoin\'s biggest upgrade in years improves privacy and flexibility with Schnorr signatures.' },
  { date: 'May 2022', title: 'Terra/UST collapses', text: 'An algorithmic stablecoin loses its peg and tens of billions in value vanish within days.' },
  { date: 'Sep 2022', title: 'The Merge', text: 'Ethereum switches from Proof of Work to Proof of Stake, cutting energy use by about 99.95%.' },
  { date: 'Nov 2022', title: 'FTX collapses', text: 'A major exchange fails after misusing customer funds; its founder is later convicted of fraud.' },
  { date: 'Jan 2024', title: 'US spot Bitcoin ETFs', text: 'US regulators approve exchange-traded funds that hold bitcoin directly, bringing it into traditional brokerage accounts.' },
  { date: 'Mar 2024', title: 'Ethereum Dencun upgrade', text: 'Blob data (EIP-4844) makes rollup transactions much cheaper.' },
  { date: 'Apr 2024', title: 'Fourth Bitcoin halving', text: 'The block reward drops from 6.25 to 3.125 BTC.' },
];

export const innovations: InfoCard[] = [
  { title: 'Proof of Work consensus', text: 'Bitcoin combined hashing, economic incentives and the longest-chain rule to let strangers agree on one history without a central authority, solving double spending for digital cash.' },
  { title: 'Smart contracts', text: 'Ethereum showed that a blockchain could run general programs, enabling tokens, DeFi, DAOs and NFTs on one shared platform.' },
  { title: 'Token standards', text: 'ERC-20 and ERC-721 gave every token a common interface, so wallets and apps could support thousands of assets automatically.' },
  { title: 'Automated market makers', text: 'Formula-based liquidity pools let anyone trade or provide liquidity without an order book or a company in the middle.' },
  { title: 'Hierarchical deterministic wallets', text: 'Standards like BIP-32 and BIP-39 let a single seed phrase back up an entire wallet, making self-custody far more practical.' },
  { title: 'Layer 2 and rollups', text: 'Payment channels and rollups move activity off the main chain while still settling to it, a major approach to scaling.' },
  { title: 'Proof of Stake', text: 'Securing networks with staked collateral instead of energy, with penalties for misbehaviour.' },
  { title: 'Zero-knowledge proofs', text: 'Cryptography that proves a statement is true without revealing the underlying data, used for privacy and for scaling via ZK rollups.' },
];

export const mistakes: InfoCard[] = [
  { title: 'Investing money you cannot afford to lose', text: 'Crypto prices can fall sharply. Money needed for rent, food or emergencies is not money to put at risk.' },
  { title: 'Following hype instead of understanding', text: 'Buying because of a viral post or a friend\'s gains means relying on someone else\'s judgment, often someone with their own interests.' },
  { title: 'Using borrowed money (leverage)', text: 'Leverage magnifies losses as well as gains. Leveraged positions can be wiped out by short moves that unleveraged holders would survive.' },
  { title: 'Ignoring security basics', text: 'Reused passwords, SMS-only 2FA, screenshots of seed phrases and clicking links in messages cause many losses.' },
  { title: 'Keeping everything on one platform', text: 'Exchanges can fail, freeze withdrawals or be hacked. Understand custody and the risks of each platform you use.' },
  { title: 'Chasing yields without asking where they come from', text: 'If a return cannot be explained, it may be funded by new deposits or by risks that are not disclosed.' },
  { title: 'Panic decisions during big moves', text: 'Acting on fear or excitement in a fast market tends to lock in bad outcomes. Having a plan made in calm conditions helps.' },
  { title: 'Forgetting taxes and local rules', text: 'Many countries tax crypto disposals. Not keeping records can create problems later. Check your local rules or a qualified professional.' },
];

export const scams: InfoCard[] = [
  { title: 'Fake giveaways', text: 'Impersonated celebrities or companies promise to send back double whatever you send.', points: ['"Send X, receive 2X"', 'Countdown timers', 'Livestreams with deepfake video'] },
  { title: 'Phishing sites and apps', text: 'Clones of real wallets or exchanges capture your login or seed phrase.', points: ['Look-alike web addresses', 'Search ads leading to fake sites', 'Requests to "verify" your seed phrase'] },
  { title: 'Fake support agents', text: 'Scammers reply to public complaints, posing as help desks.', points: ['They contact you first', 'They ask for seed phrases or remote access', 'They move the chat to private messages'] },
  { title: 'Pig-butchering / romance scams', text: 'A long online relationship leads to a fake investment platform with fake profits.', points: ['A stranger becomes a close friend quickly', 'They share "their" trading success', 'Withdrawals require extra fees'] },
  { title: 'Ponzi and "guaranteed return" schemes', text: 'Returns are paid from new deposits until the scheme collapses.', points: ['Fixed daily or monthly returns', 'Referral bonuses', 'Vague "trading bot" or "arbitrage" explanations'] },
  { title: 'Rug pulls and honeypots', text: 'Tokens designed so creators can drain liquidity, or so buyers cannot sell.', points: ['Anonymous team', 'Liquidity not locked', 'Contract can block selling or mint more'] },
  { title: 'Malicious approvals and airdrops', text: 'Free tokens appear in your wallet and point to a site that requests dangerous approvals.', points: ['Unknown tokens you never bought', 'Links in token names', 'Requests to "claim" by signing'] },
  { title: 'Recovery scams', text: 'After a loss, "fund recovery experts" promise to retrieve your crypto for an upfront fee.', points: ['They contact victims directly', 'They demand payment first', 'They claim special access to blockchains or police'] },
];

export const speculationVsResearch = {
  rows: [
    { aspect: 'Main question', speculation: 'Will the price go up soon?', research: 'What does this do, and does it work?' },
    { aspect: 'Time frame', speculation: 'Hours to weeks', research: 'Months to years' },
    { aspect: 'Information used', speculation: 'Price charts, social media, momentum', research: 'Documentation, code, usage data, team, tokenomics' },
    { aspect: 'Driven by', speculation: 'Sentiment and narratives', research: 'Evidence and reasoning' },
    { aspect: 'Typical emotion', speculation: 'Excitement and FOMO', research: 'Curiosity and scepticism' },
    { aspect: 'Biggest risk', speculation: 'Buying hype near a peak', research: 'Being right about tech but wrong about value' },
  ],
  checklist: [
    'Can I explain in two sentences what this project does?',
    'Does it really need a blockchain and its own token?',
    'Is anyone using it for its intended purpose today?',
    'Who controls it? Are there admin keys or concentrated holders?',
    'How is supply distributed, and when do insiders unlock tokens?',
    'Has the code been audited, and have there been incidents?',
    'What are the strongest arguments against it?',
    'Where does any promised yield or revenue actually come from?',
  ],
  note: 'Research builds understanding. It does not make outcomes certain, and it is not a recommendation to buy or sell anything.',
};

export const knowledgeSections = [
  { id: 'myths', title: 'Myths vs Reality', blurb: 'Tap a myth to see the facts.', icon: 'help' },
  { id: 'history', title: 'Crypto History', blurb: 'Key events from 2008 to today.', icon: 'history' },
  { id: 'innovations', title: 'Famous Innovations', blurb: 'Ideas that shaped the ecosystem.', icon: 'lightbulb' },
  { id: 'mistakes', title: 'Common Beginner Mistakes', blurb: 'Learn from others, not the hard way.', icon: 'alert' },
  { id: 'scams', title: 'Security Threats & Scams', blurb: 'How scams work and their red flags.', icon: 'shield' },
  { id: 'research', title: 'Speculation vs Research', blurb: 'Two very different mindsets.', icon: 'scale' },
] as const;
