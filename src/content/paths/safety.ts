import type { LearningPath } from '@/types';
import { analogy, checkpoint, diagram, example, h, info, lesson, list, p, q, warn } from '../helpers';

const W = 'wallets';
export const wallets: LearningPath = {
  id: W,
  title: 'Crypto Wallets & Private Keys',
  tagline: 'Your keys, your responsibility',
  description: 'What a wallet really stores, how public and private keys work, why seed phrases matter, and the trade-offs between hot, cold and custodial options.',
  level: 'beginner',
  icon: 'wallet',
  color: '#8B5CF6',
  lessons: [
    lesson(
      W,
      'keys',
      {
        title: 'Public keys, private keys, addresses',
        summary: 'The pair of numbers that controls every coin.',
        level: 'beginner',
        minutes: 5,
        terms: ['private-key', 'public-key', 'address', 'digital-signature'],
      },
      [
        p('Every crypto account is controlled by a **key pair**:'),
        list(
          '**Private key:** a huge secret number. Whoever knows it can move the funds. Never share it.',
          '**Public key:** calculated from the private key. Safe to share; used to check your signatures.',
          '**Address:** a shorter code derived from the public key. This is what you give people to receive funds.',
        ),
        diagram('key-pair', 'Private key → public key → address. Each step is easy forwards and practically impossible backwards.'),
        p('When you send coins, your wallet creates a **digital signature** using your private key. Anyone can use your public key to check that the signature is valid, but nobody can use it to find your private key.'),
        analogy('An address is like a mailbox slot: anyone can drop letters in. The private key is the only key that opens the box. Showing people the slot is safe. Giving away the key is not.'),
        example('How big is "huge"?', 'A Bitcoin private key is a 256-bit number. There are about 10^77 possibilities, close to the estimated number of atoms in the observable universe. Guessing someone\'s key at random is not a realistic attack.'),
        info('Explore this in the Keys & Signatures simulation, where you sign a message and see tampering get caught.'),
        checkpoint(
          q('wal-l1-c', 'Which of these is safe to share publicly?', ['Private key', 'Seed phrase', 'Receiving address', 'Wallet password'], 2, 'Addresses are designed to be shared so others can send you funds.'),
        ),
      ],
      ['Private keys control funds and must stay secret.', 'Public keys and addresses can be shared.', 'Signatures prove ownership without revealing the private key.'],
    ),
    lesson(
      W,
      'seed-phrases',
      {
        title: 'Wallets and seed phrases',
        summary: 'A wallet holds keys, not coins.',
        level: 'beginner',
        minutes: 5,
        terms: ['wallet', 'seed-phrase', 'self-custody'],
      },
      [
        p('A common misunderstanding is that coins live inside your wallet app. They do not. Coins exist only as records on the blockchain. A **wallet** stores your keys and uses them to sign transactions.'),
        p('Most modern wallets generate a **seed phrase** (also called a recovery phrase): usually 12 or 24 ordinary words from a standard list. Every key in the wallet is mathematically derived from this phrase.'),
        list(
          'Lose your phone but keep the seed phrase: you can restore everything on a new device.',
          'Keep your phone but someone else learns the seed phrase: they can take everything.',
          'Lose both the phone and the seed phrase: the funds are gone for good.',
        ),
        warn('No legitimate wallet, exchange, support agent or app will ever ask for your seed phrase. Anyone who asks is trying to steal from you.'),
        h('Storing a seed phrase'),
        list(
          'Write it on paper or metal, offline. Avoid screenshots, cloud notes and email.',
          'Store it somewhere safe from fire, water and curious visitors.',
          'Consider a second copy in a separate secure place.',
        ),
        example('Lost forever', 'Analysts estimate that millions of bitcoin are permanently inaccessible because owners lost their keys, including early miners who discarded old hard drives.'),
        checkpoint(
          q('wal-l2-c', 'Your phone breaks, but you have your seed phrase. What happens to your crypto?', ['It is lost', 'You can restore access on a new wallet', 'The exchange must refund you', 'It moves to the network'], 1, 'Because keys are derived from the seed phrase, you can restore them on any compatible wallet.'),
        ),
      ],
      ['Wallets store keys; coins live on the blockchain.', 'The seed phrase can recreate all your keys.', 'Never share it or store it online.'],
    ),
    lesson(
      W,
      'wallet-types',
      {
        title: 'Hot, cold and custodial wallets',
        summary: 'Convenience versus security, and who holds the keys.',
        level: 'intermediate',
        minutes: 5,
        terms: ['hot-wallet', 'cold-wallet', 'custodial', 'self-custody', 'exchange'],
      },
      [
        diagram('wallet-types', 'Custodial: a company holds the keys. Self-custody: you do, either online (hot) or offline (cold).'),
        h('Custodial vs self-custody'),
        p('With a **custodial** account, such as on an exchange, the company holds the keys and shows you a balance. It is convenient and you can reset a forgotten password, but you depend on the company staying honest, solvent and secure.'),
        p('With **self-custody**, you hold the keys. Nobody can freeze your funds, but nobody can rescue you from mistakes either. The saying *"not your keys, not your coins"* comes from this difference.'),
        h('Hot vs cold'),
        list(
          '**Hot wallets** are apps on internet-connected devices. Handy for small, everyday amounts, but exposed to malware and phishing.',
          '**Cold wallets** keep keys offline, often on a dedicated hardware device that signs transactions internally. Safer for long-term storage, less convenient.',
        ),
        example('FTX, 2022', 'When the FTX exchange collapsed in November 2022, customers could not withdraw funds held in their accounts. It showed the risk of trusting a custodian, even a large and famous one.'),
        info('There is no single "best" option. Many people combine them: a small hot wallet for convenience and cold storage for larger, long-term holdings.'),
        checkpoint(
          q('wal-l3-c', 'What is the main risk of a custodial account?', ['You must remember a seed phrase', 'You depend on the company to stay honest and solvent', 'It cannot receive funds', 'It only works offline'], 1, 'With custody, the company holds the keys, so its failures become your losses.'),
        ),
      ],
      ['Custodial = company holds keys; self-custody = you do.', 'Hot wallets are online and convenient; cold wallets are offline and safer.', 'Many people combine approaches depending on amounts.'],
    ),
  ],
  quiz: [
    q('wal-q1', 'What does a crypto wallet actually store?', ['The coins themselves', 'Your keys', 'Bank details', 'The whole blockchain'], 1, 'Coins live on the blockchain; wallets store the keys that control them.'),
    q('wal-q2', 'What is a seed phrase?', ['A password for an exchange', 'Words that can regenerate all your wallet keys', 'A type of token', 'A mining reward'], 1, 'Seed phrases (often 12 or 24 words) encode the master secret from which keys are derived.'),
    q('wal-q3', 'A "support agent" asks for your seed phrase to fix a problem. You should:', ['Share it quickly', 'Share half of it', 'Refuse: it is a scam', 'Email it instead'], 2, 'No legitimate service ever needs your seed phrase.'),
    q('wal-q4', 'A cold wallet is best described as:', ['A wallet with no funds', 'Keys kept offline', 'A wallet in a cold country', 'An exchange account'], 1, 'Cold wallets keep private keys away from internet-connected devices.'),
    q('wal-q5', 'What does a digital signature prove?', ['Your real name', 'That the holder of the private key approved the transaction', 'Your bank balance', 'The current price'], 1, 'Signatures prove authorisation by the key holder without revealing the key.'),
    q('wal-q6', '"Not your keys, not your coins" warns about:', ['Hardware failure', 'Relying on a custodian who holds your keys', 'High fees', 'Slow blocks'], 1, 'If someone else holds the keys, you rely on them to give you access.'),
  ],
};

const S = 'security';
export const security: LearningPath = {
  id: S,
  title: 'Crypto Security & Common Scams',
  tagline: 'Spot the traps before they cost you',
  description: 'The most common crypto scams, how they work, the red flags that give them away, and simple habits that keep you safe.',
  level: 'beginner',
  icon: 'shield',
  color: '#EF8A3C',
  lessons: [
    lesson(
      S,
      'common-scams',
      {
        title: 'The most common crypto scams',
        summary: 'Phishing, fake giveaways, romance scams and more.',
        level: 'beginner',
        minutes: 6,
        terms: ['phishing', 'pig-butchering', 'ponzi-scheme', 'rug-pull'],
      },
      [
        p('Because crypto transactions are fast, global and irreversible, scammers love them. Most scams rely on psychology, not hacking. Learn the patterns:'),
        list(
          '**Phishing:** fake websites, apps or emails that copy real services to steal your password or seed phrase.',
          '**Fake giveaways:** "Send 1 coin, get 2 back!" often using deepfake videos or hacked celebrity accounts. Nobody doubles your money.',
          '**Impersonation:** fake "support" agents on social media or messaging apps who offer help and ask for your seed phrase or remote access.',
          '**Romance and "pig-butchering" scams:** a friendly stranger builds trust over weeks, then introduces a fake investment platform that shows fake profits until you try to withdraw.',
          '**Ponzi schemes:** "guaranteed" high returns paid from new investors\' money until it collapses.',
          '**Rug pulls:** developers launch a token, attract money, then drain the funds and disappear.',
        ),
        example('Twitter hack, July 2020', 'Attackers took over the accounts of famous people and companies and posted a "send bitcoin, get double back" message. In a few hours, victims sent over 100,000 US dollars worth of bitcoin.'),
        warn('If an offer promises guaranteed or very high returns, creates urgency, or asks you to send crypto first, treat it as a scam until proven otherwise.'),
        checkpoint(
          q('sec-l1-c', 'A celebrity account posts: "Send 0.1 BTC and I\'ll send back 0.2!" This is:', ['A rare opportunity', 'A fake giveaway scam', 'A normal promotion', 'A mining reward'], 1, 'Real people and companies do not double your crypto. It is always a scam.'),
        ),
      ],
      ['Most crypto scams exploit trust, greed and urgency.', 'Doubling giveaways and "guaranteed returns" are always scams.', 'Fake support agents ask for seed phrases; real ones never do.'],
    ),
    lesson(
      S,
      'red-flags',
      {
        title: 'Red flags and how to check',
        summary: 'A practical checklist before you click, sign or send.',
        level: 'beginner',
        minutes: 5,
        terms: ['phishing', 'two-factor', 'smart-contract-audit'],
      },
      [
        h('Red flags'),
        list(
          'Guaranteed profits or "risk-free" returns.',
          'Pressure to act now: "only 2 hours left".',
          'Requests for your seed phrase, private key or remote screen access.',
          'Unsolicited messages from strangers who steer the chat toward investing.',
          'A website address with small spelling differences from the real one.',
          'You can deposit easily but withdrawals require extra "taxes" or "fees" first.',
        ),
        h('How to check'),
        list(
          'Type website addresses yourself or use saved bookmarks instead of links in messages.',
          'Search the project or platform name plus "scam" and check official regulator warning lists in your country.',
          'Ask someone you trust. Scammers try to isolate victims and keep things secret.',
          'Remember: if you cannot explain where the returns come from, assume they come from other victims.',
        ),
        example('The withdrawal "tax"', 'In many fake platform scams, the victim\'s dashboard shows large gains. When they try to withdraw, they are told to pay a "tax" or "unlock fee" first. Paying never unlocks anything; it only increases the loss.'),
        checkpoint(
          q('sec-l2-c', 'A platform says you must pay a fee before you can withdraw your profits. This most likely means:', ['Normal tax rules', 'A scam: the profits are probably fake', 'The network is busy', 'You need a cold wallet'], 1, 'Demanding upfront "release fees" is a classic sign of a fake platform.'),
        ),
      ],
      ['Guarantees, urgency and secrecy are major red flags.', 'Use bookmarks, not links from messages.', 'Talk to someone you trust before sending money.'],
    ),
    lesson(
      S,
      'security-habits',
      {
        title: 'Everyday security habits',
        summary: 'Simple routines that block most attacks.',
        level: 'intermediate',
        minutes: 5,
        terms: ['two-factor', 'token-approval', 'address-poisoning', 'cold-wallet'],
      },
      [
        list(
          '**Use strong, unique passwords** and a password manager.',
          '**Turn on two-factor authentication (2FA)**, preferring an authenticator app or security key over SMS, because SIM-swap attacks can hijack phone numbers.',
          '**Keep devices updated** and install apps only from official stores.',
          '**Check addresses carefully.** Some malware swaps a copied address for the attacker\'s. Compare the first and last several characters before sending.',
          '**Send a small test first** when using a new address.',
          '**Review token approvals.** Approving a smart contract can let it move your tokens later. Only approve what you understand, and revoke old approvals.',
          '**Separate funds:** keep only small amounts in hot wallets.',
        ),
        example('Address poisoning', 'Attackers send tiny transfers from addresses that look almost identical to ones you used before, hoping you will later copy the wrong one from your history. Always verify the full address against a trusted source.'),
        info('Security is a habit, not a product. The best hardware wallet cannot protect a seed phrase that has been typed into a fake website.'),
        checkpoint(
          q('sec-l3-c', 'Why is an authenticator app usually safer than SMS for 2FA?', ['It is faster', 'SMS codes can be stolen with SIM-swap attacks', 'It does not need a phone', 'SMS is illegal'], 1, 'In a SIM swap, an attacker takes over your phone number and receives your SMS codes.'),
        ),
      ],
      ['Use unique passwords and app- or key-based 2FA.', 'Verify addresses and send a test transaction first.', 'Treat smart contract approvals with care and revoke old ones.'],
    ),
  ],
  quiz: [
    q('sec-q1', 'What is phishing?', ['Mining with low power', 'Fake sites or messages that trick you into revealing secrets', 'A type of stablecoin', 'A consensus method'], 1, 'Phishing imitates trusted services to steal credentials or seed phrases.'),
    q('sec-q2', 'What is a "rug pull"?', ['A blockchain upgrade', 'Developers draining project funds and disappearing', 'A hardware wallet feature', 'A legal token sale'], 1, 'In a rug pull, project creators take investors\' money and abandon the project.'),
    q('sec-q3', 'Which is the strongest red flag?', ['An app with a long privacy policy', 'Guaranteed high returns with no clear source', 'A project with open-source code', 'A slow website'], 1, 'Guaranteed high returns are the hallmark of Ponzi schemes and scams.'),
    q('sec-q4', 'What does a "pig-butchering" scam usually involve?', ['A farming token', 'A long-term fake relationship leading to a fake investment platform', 'A mining machine', 'A hacked exchange'], 1, 'Scammers build trust over time, then steer victims to fake platforms.'),
    q('sec-q5', 'Before sending to a new address, a good habit is to:', ['Send everything at once', 'Send a small test amount first', 'Share your seed phrase with the receiver', 'Disable 2FA'], 1, 'A small test confirms the address works before risking larger amounts.'),
    q('sec-q6', 'Why should you review smart contract approvals?', ['They expire every day', 'An approved contract may be able to move your tokens later', 'They increase your balance', 'They are required for mining'], 1, 'Approvals grant spending permission; malicious or hacked contracts can abuse them.'),
  ],
};

const T = 'terminology';
export const terminology: LearningPath = {
  id: T,
  title: 'Crypto Terminology Essentials',
  tagline: 'Speak the language with confidence',
  description: 'The words you will meet everywhere in crypto, grouped so they make sense together. Pairs well with the Dictionary.',
  level: 'beginner',
  icon: 'book',
  color: '#06B6D4',
  lessons: [
    lesson(
      T,
      'core-words',
      {
        title: 'Core building-block words',
        summary: 'Coin, token, node, gas, and friends.',
        level: 'beginner',
        minutes: 4,
        terms: ['coin', 'token', 'node', 'gas', 'layer-1', 'layer-2'],
      },
      [
        list(
          '**Coin:** the native asset of its own blockchain, like BTC on Bitcoin or ETH on Ethereum.',
          '**Token:** an asset created on top of an existing blockchain using a smart contract, like a stablecoin on Ethereum.',
          '**Node:** a computer that runs the network software and keeps a copy of the ledger.',
          '**Gas / fees:** what you pay the network to process a transaction.',
          '**Layer 1:** a base blockchain such as Bitcoin or Ethereum.',
          '**Layer 2:** a system built on top of a Layer 1 to make transactions faster or cheaper, such as the Lightning Network or rollups.',
        ),
        diagram('layers', 'Layer 2 systems batch activity and settle back to the more secure Layer 1.'),
        example('Paying fees in the coin', 'To send a USDC token on Ethereum, your wallet must also hold a little ETH, because network fees (gas) are paid in Ethereum\'s native coin, not in the token.'),
        analogy('A coin is like the official currency of a country. A token is like a gift card or concert ticket that uses that country\'s infrastructure.'),
        checkpoint(
          q('term-l1-c', 'USDC running on Ethereum is best described as a:', ['Coin', 'Token', 'Node', 'Layer 1'], 1, 'USDC is issued through smart contracts on existing blockchains, so it is a token.'),
        ),
      ],
      ['Coins are native to their own chain; tokens are built on another chain.', 'Nodes keep and verify the ledger.', 'Layer 2 builds on Layer 1 for speed and cost.'],
    ),
    lesson(
      T,
      'market-words',
      {
        title: 'Market and community slang',
        summary: 'HODL, FOMO, FUD, whales and more, with context.',
        level: 'beginner',
        minutes: 4,
        terms: ['hodl', 'fomo', 'fud', 'whale', 'market-cap', 'dyor'],
      },
      [
        list(
          '**HODL:** a 2013 forum typo of "hold" that became slang for not selling during price drops.',
          '**FOMO:** fear of missing out, the urge to buy because others seem to be making money.',
          '**FUD:** fear, uncertainty and doubt, negative information (true or false) that spreads quickly.',
          '**Whale:** an account holding a very large amount of a cryptocurrency.',
          '**Market capitalisation:** price multiplied by circulating supply. A rough size measure, not a measure of value or quality.',
          '**DYOR:** "do your own research", often said sincerely, sometimes used to dodge responsibility.',
        ),
        warn('Slang can hide emotions. FOMO and FUD describe exactly the feelings that lead to rushed decisions. Recognising them is a skill.'),
        example('Market cap illusion', 'A token with a huge supply and a tiny price can have a larger market cap than one with a high price and small supply. A low price per token does not mean it is "cheap".'),
        checkpoint(
          q('term-l2-c', 'Market capitalisation is calculated as:', ['Price × circulating supply', 'Price ÷ supply', 'Number of holders × 100', 'Total fees paid'], 0, 'Market cap = price per unit × circulating supply.'),
        ),
      ],
      ['HODL, FOMO and FUD describe behaviours and emotions.', 'Market cap = price × circulating supply.', 'A low unit price does not mean an asset is cheap.'],
    ),
    lesson(
      T,
      'technical-words',
      {
        title: 'Technical words decoded',
        summary: 'Forks, oracles, bridges and gas limits in plain English.',
        level: 'intermediate',
        minutes: 5,
        terms: ['fork', 'oracle', 'bridge', 'dapp', 'mainnet', 'testnet'],
      },
      [
        list(
          '**Fork:** a change to a blockchain\'s rules. A *soft fork* is backward-compatible; a *hard fork* is not, and can split a network in two if people disagree.',
          '**Mainnet / testnet:** the real network versus a practice network with valueless coins for developers.',
          '**dApp:** a decentralized application whose core logic runs as smart contracts.',
          '**Oracle:** a service that brings outside data, like exchange rates, onto a blockchain.',
          '**Bridge:** a system that moves assets between blockchains, usually by locking them on one chain and issuing a representation on another.',
        ),
        example('A famous split', 'In 2016, after The DAO exploit, Ethereum hard-forked to return stolen funds. Those who rejected the change kept the original chain running as Ethereum Classic.'),
        warn('Bridges have been some of the most attacked parts of crypto. The Ronin bridge hack in March 2022 lost over 600 million US dollars.'),
        checkpoint(
          q('term-l3-c', 'What does an oracle do?', ['Mines blocks', 'Brings off-chain data onto a blockchain', 'Stores seed phrases', 'Prints tokens'], 1, 'Smart contracts cannot see the outside world directly; oracles provide that data.'),
        ),
      ],
      ['Hard forks can split networks; soft forks stay compatible.', 'Oracles feed outside data to smart contracts.', 'Bridges connect chains but are frequent attack targets.'],
    ),
  ],
  quiz: [
    q('term-q1', 'What is the main difference between a coin and a token?', ['Tokens are always free', 'A coin is native to its blockchain; a token is built on top of one', 'Coins are physical', 'There is no difference'], 1, 'Coins are native assets; tokens are created through smart contracts on existing chains.'),
    q('term-q2', 'What does FOMO stand for?', ['Fear of missing out', 'Funds on main order', 'First offer market option', 'Fork of main operation'], 0, 'FOMO is the fear of missing out on gains others seem to be making.'),
    q('term-q3', 'A "whale" is:', ['A large blockchain', 'An account holding a very large amount of a crypto asset', 'A type of wallet', 'A failed project'], 1, 'Whales hold large amounts and their trades can move markets.'),
    q('term-q4', 'A hard fork that people disagree on can:', ['Delete all coins', 'Split a blockchain into two networks', 'Make transactions free', 'Create a seed phrase'], 1, 'If not everyone upgrades, two incompatible chains continue separately.'),
    q('term-q5', 'What is a testnet?', ['A network for practice with valueless coins', 'A government blockchain', 'A paid exam', 'A hardware wallet'], 0, 'Testnets let developers experiment without risking real value.'),
    q('term-q6', 'Layer 2 networks mainly aim to:', ['Replace Layer 1 entirely', 'Make transactions faster or cheaper while settling to Layer 1', 'Store seed phrases', 'Mine new coins'], 1, 'Layer 2 systems process activity off the main chain and settle back to it.'),
  ],
};
