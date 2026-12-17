import type { LearningPath } from '@/types';
import { analogy, checkpoint, diagram, example, h, info, lesson, list, p, q, warn } from '../helpers';

const E = 'ethereum';
export const ethereum: LearningPath = {
  id: E,
  title: 'Ethereum & Smart Contracts',
  tagline: 'A blockchain you can program',
  description: 'How Ethereum extends the blockchain idea with smart contracts, what gas is, and how the network changed with The Merge and rollups.',
  level: 'intermediate',
  icon: 'code',
  color: '#6366F1',
  lessons: [
    lesson(
      E,
      'world-computer',
      {
        title: 'Ethereum: a programmable blockchain',
        summary: 'From digital money to shared applications.',
        level: 'beginner',
        minutes: 5,
        terms: ['ethereum', 'ether', 'smart-contract', 'evm'],
      },
      [
        p('Bitcoin focuses on being money. **Ethereum**, proposed by Vitalik Buterin in late 2013 and launched on 30 July 2015, asked a different question: what if a blockchain could run any program?'),
        p('Ethereum\'s native coin is **ether (ETH)**. Its network runs the **Ethereum Virtual Machine (EVM)**, a shared computer that every node runs identically. Programs on it are called **smart contracts**.'),
        list(
          'Bitcoin tracks *who owns which coins*.',
          'Ethereum tracks *who owns what* plus *the state of every program*, like balances in a token or the rules of a lending pool.',
        ),
        analogy('Bitcoin is like a very secure calculator that does one job. Ethereum is like a shared smartphone where anyone can install apps that everyone can inspect.'),
        example('What runs on Ethereum', 'Stablecoins, decentralized exchanges, lending protocols, NFT collections and DAOs (internet-native organisations) all run as smart contracts on Ethereum and similar chains.'),
        checkpoint(
          q('eth-l1-c', 'What is the Ethereum Virtual Machine?', ['A mining rig', 'A shared computing environment that runs smart contracts', 'A wallet app', 'A company server'], 1, 'The EVM is the environment every Ethereum node runs to execute smart contracts identically.'),
        ),
      ],
      ['Ethereum launched in 2015 as a programmable blockchain.', 'ETH is its native coin.', 'Smart contracts run on the EVM, replicated by every node.'],
    ),
    lesson(
      E,
      'smart-contracts',
      {
        title: 'Smart contracts and gas',
        summary: 'Code that runs exactly as written, for a fee.',
        level: 'intermediate',
        minutes: 6,
        terms: ['smart-contract', 'gas', 'gwei', 'smart-contract-audit'],
      },
      [
        p('A **smart contract** is code stored on a blockchain that runs automatically when called. It is not "smart" and not legally a contract. It is simply a program whose rules nobody can quietly change once deployed (unless it was designed to be upgradeable).'),
        analogy('A vending machine is the classic comparison: insert the right amount, press a button, receive a snack. No shopkeeper needed, and the machine treats everyone the same.'),
        h('Gas: paying for computation'),
        p('Every operation costs **gas**, paid in ETH. Gas stops infinite loops and spam, because every step costs money. Fees are usually quoted in **gwei** (one billionth of an ETH). Since the London upgrade in August 2021 (EIP-1559), each block has a base fee that is burned, plus an optional tip to validators.'),
        h('Code is law, bugs included'),
        p('Because contracts run exactly as written, a bug is a feature to attackers. That is why serious projects get **audits** and why users should treat new, unaudited contracts with care.'),
        example('The DAO, 2016', 'The DAO was a smart contract fund that raised ETH worth about 150 million US dollars. In June 2016 an attacker used a coding flaw (re-entrancy) to drain about a third of it. The response led to a hard fork and the creation of Ethereum Classic.'),
        warn('An audit lowers risk but does not remove it. Audited contracts have still been exploited.'),
        checkpoint(
          q('eth-l2-c', 'Why does Ethereum charge gas?', ['To pay Vitalik Buterin', 'To pay for computation and prevent spam', 'To fund banks', 'To create seed phrases'], 1, 'Gas prices computation so the shared network cannot be abused for free.'),
        ),
      ],
      ['Smart contracts are programs that run as written.', 'Gas pays for computation and limits abuse.', 'Bugs can be exploited, so audits and caution matter.'],
    ),
    lesson(
      E,
      'merge-and-scaling',
      {
        title: 'The Merge and scaling Ethereum',
        summary: 'Proof of Stake, rollups and the roadmap.',
        level: 'advanced',
        minutes: 6,
        terms: ['the-merge', 'proof-of-stake', 'rollup', 'layer-2', 'validator'],
      },
      [
        p('On 15 September 2022, Ethereum completed **The Merge**, switching from Proof of Work to Proof of Stake. The Ethereum Foundation estimated this cut the network\'s energy use by about 99.95%.'),
        p('Validators now lock up ETH (32 ETH to run a validator on their own) and are randomly selected to propose and attest to blocks. Misbehaviour can be punished by **slashing**.'),
        h('Scaling with rollups'),
        p('Ethereum mainnet can only process a limited number of transactions per second, so fees rise when demand is high. The main scaling approach is **rollups**: Layer 2 networks that execute transactions off-chain, then post compressed data and proofs back to Ethereum.'),
        list(
          '**Optimistic rollups** assume batches are valid unless someone submits a fraud proof during a challenge window.',
          '**Zero-knowledge (ZK) rollups** post a cryptographic validity proof with each batch.',
        ),
        example('Dencun, March 2024', 'The Dencun upgrade introduced "blobs" (EIP-4844), a cheaper way for rollups to post data. Fees on many Layer 2 networks dropped sharply afterward.'),
        info('Scaling is a trade-off between decentralization, security and speed. Layer 2s inherit some of Ethereum\'s security but add their own assumptions, like who operates the sequencer.'),
        checkpoint(
          q('eth-l3-c', 'What do rollups do?', ['Replace ETH with a new coin', 'Execute transactions off-chain and post data back to Ethereum', 'Mine blocks with GPUs', 'Store private keys'], 1, 'Rollups batch transactions elsewhere and settle to Ethereum for security.'),
        ),
      ],
      ['The Merge (Sept 2022) moved Ethereum to Proof of Stake.', 'Rollups are Ethereum\'s main scaling path.', 'Dencun (2024) made rollup data cheaper.'],
    ),
  ],
  quiz: [
    q('eth-q1', 'When did Ethereum launch?', ['2009', '2013', '2015', '2020'], 2, 'Ethereum\'s mainnet launched on 30 July 2015.'),
    q('eth-q2', 'What is a smart contract?', ['A legal agreement signed online', 'Code on a blockchain that runs automatically', 'A hardware wallet', 'A stock certificate'], 1, 'Smart contracts are programs stored and executed on a blockchain.'),
    q('eth-q3', 'What is gwei?', ['A token standard', 'One billionth of an ETH, used for fees', 'A wallet', 'A consensus rule'], 1, '1 gwei = 0.000000001 ETH.'),
    q('eth-q4', 'What happened at The Merge?', ['Ethereum merged with Bitcoin', 'Ethereum moved from Proof of Work to Proof of Stake', 'All tokens were burned', 'Gas fees were removed'], 1, 'The Merge in September 2022 switched consensus to Proof of Stake.'),
    q('eth-q5', 'The DAO exploit in 2016 led to:', ['Bitcoin\'s creation', 'A hard fork creating Ethereum Classic', 'The end of smart contracts', 'Stablecoins'], 1, 'Ethereum hard-forked to recover funds; the original chain continued as Ethereum Classic.'),
    q('eth-q6', 'ZK rollups prove batches are valid using:', ['A trusted bank', 'Cryptographic validity proofs', 'Mining puzzles', 'Social media votes'], 1, 'Zero-knowledge rollups attach mathematical proofs of correctness.'),
  ],
};

const A = 'altcoins';
export const altcoins: LearningPath = {
  id: A,
  title: 'Altcoins & Tokens',
  tagline: 'Beyond Bitcoin: thousands of experiments',
  description: 'Why there are so many cryptocurrencies, the main categories, token standards, and how to think critically about new projects.',
  level: 'intermediate',
  icon: 'layers',
  color: '#EC4899',
  lessons: [
    lesson(
      A,
      'why-altcoins',
      {
        title: 'Why so many cryptocurrencies?',
        summary: 'Altcoins, their categories, and their purposes.',
        level: 'beginner',
        minutes: 5,
        terms: ['altcoin', 'memecoin', 'utility-token', 'governance-token'],
      },
      [
        p('An **altcoin** is any cryptocurrency other than Bitcoin. Because the software is open-source, anyone can copy it, change it and launch a new network or token. Data sites track many thousands of them, and most have little activity.'),
        h('Main categories'),
        list(
          '**Smart contract platforms:** Layer 1 chains that host applications (Ethereum, Solana, Cardano and others).',
          '**Stablecoins:** tokens designed to track a currency like the US dollar.',
          '**Utility tokens:** used to access a service, such as paying for storage on a network.',
          '**Governance tokens:** give holders votes on a protocol\'s decisions.',
          '**Memecoins:** tokens driven mainly by internet culture and community, often with no other purpose.',
        ),
        example('Dogecoin', 'Dogecoin was created in December 2013 as a joke based on an internet meme. It shows how community attention alone can create a large market, which also means attention can disappear just as quickly.'),
        warn('Mentioning a project in this lesson is not an endorsement. Many altcoins have failed, been abandoned, or turned out to be scams.'),
        checkpoint(
          q('alt-l1-c', 'A token that gives holders votes on a protocol\'s rules is a:', ['Memecoin', 'Governance token', 'Stablecoin', 'Layer 1'], 1, 'Governance tokens grant voting power over protocol decisions.'),
        ),
      ],
      ['Altcoins are all cryptocurrencies other than Bitcoin.', 'Categories include platforms, stablecoins, utility, governance and memecoins.', 'Most altcoins fail; existence is not quality.'],
    ),
    lesson(
      A,
      'token-standards',
      {
        title: 'Token standards: ERC-20 and friends',
        summary: 'How tokens share a common language.',
        level: 'intermediate',
        minutes: 5,
        terms: ['erc-20', 'erc-721', 'token', 'smart-contract'],
      },
      [
        p('A token is just a smart contract that keeps a list of balances. To make wallets and apps work with every token automatically, Ethereum developers agreed on **standards**: shared rules for function names and behaviour.'),
        list(
          '**ERC-20:** fungible tokens, where every unit is identical (like stablecoins or governance tokens).',
          '**ERC-721:** non-fungible tokens (NFTs), where each token is unique.',
          '**ERC-1155:** a multi-token standard that can hold both kinds in one contract, popular in games.',
        ),
        analogy('Standards are like electrical sockets. Because every plug follows the same shape, any appliance works in any socket. ERC-20 lets any wallet "plug in" any token.'),
        p('Other chains have their own equivalents, but the idea is the same: common interfaces make an ecosystem of interoperable tools.'),
        example('Launching a token is easy', 'Creating an ERC-20 token can take minutes and costs little. That is why a token\'s existence says nothing about its value, team, or legitimacy.'),
        checkpoint(
          q('alt-l2-c', 'Which standard is used for fungible tokens on Ethereum?', ['ERC-20', 'ERC-721', 'BIP-39', 'SHA-256'], 0, 'ERC-20 defines interchangeable (fungible) tokens.'),
        ),
      ],
      ['Tokens are smart contracts that track balances.', 'ERC-20 = fungible; ERC-721 = unique NFTs; ERC-1155 = both.', 'Easy creation means existence proves nothing.'],
    ),
    lesson(
      A,
      'evaluating-projects',
      {
        title: 'Thinking critically about projects',
        summary: 'Questions to ask before believing the hype.',
        level: 'advanced',
        minutes: 6,
        terms: ['white-paper', 'tokenomics', 'dyor', 'vesting'],
      },
      [
        p('This lesson is about **critical thinking**, not picking investments. These questions help you understand what a project is and whether its claims hold up.'),
        list(
          '**Problem:** what specific problem does it solve? Does it need a blockchain or a token to do it?',
          '**Usage:** are real people using it for its stated purpose, apart from trading the token?',
          '**Team & transparency:** who builds it? Is the code open-source and audited?',
          '**Token supply:** how many tokens exist, who holds them, and when do insiders\' tokens unlock?',
          '**Decentralization:** can one person or company change the rules, freeze funds or mint unlimited tokens?',
          '**Claims:** are returns or partnerships promised that sound too good to be true?',
        ),
        example('Big promises, weak substance', 'During the 2017 initial coin offering (ICO) boom, thousands of projects raised money with only a white paper. Studies later found a large share had failed or were fraudulent within a few years.'),
        info('Read the Speculation vs Research section in Knowledge for a full comparison.'),
        checkpoint(
          q('alt-l3-c', 'Which question best tests a project\'s substance?', ['How many followers does it have?', 'Is it being used for its stated purpose beyond trading?', 'Is the logo professional?', 'Is the price going up?'], 1, 'Real usage for the intended purpose is stronger evidence than attention or price.'),
        ),
      ],
      ['Focus on problem, usage, team, supply and control.', 'Popularity and price are not evidence of substance.', 'Many hyped projects have failed.'],
    ),
  ],
  quiz: [
    q('alt-q1', 'What is an altcoin?', ['Only Ethereum', 'Any cryptocurrency other than Bitcoin', 'A Bitcoin fork only', 'A hardware wallet'], 1, 'Altcoin refers to any cryptocurrency that is not Bitcoin.'),
    q('alt-q2', 'ERC-721 tokens are:', ['Fungible', 'Unique (non-fungible)', 'Always stablecoins', 'Mining rewards'], 1, 'ERC-721 is the standard for non-fungible, unique tokens.'),
    q('alt-q3', 'Dogecoin started as:', ['A bank project', 'A joke based on a meme', 'A government currency', 'A stablecoin'], 1, 'Dogecoin was created in 2013 as a lighthearted meme coin.'),
    q('alt-q4', 'Why does a token\'s existence say little about its quality?', ['Tokens are illegal', 'Creating a token is quick and cheap', 'Tokens cannot be traded', 'Only banks make tokens'], 1, 'Anyone can launch a token in minutes, so existence proves nothing.'),
    q('alt-q5', 'What was the ICO boom?', ['A 2017 wave of token fundraising, often with only a white paper', 'A Bitcoin upgrade', 'A government ban', 'An NFT standard'], 0, 'In 2017 many projects raised money via initial coin offerings; many later failed.'),
    q('alt-q6', 'Insider token unlocks matter because:', ['They increase security', 'Large new supply can enter the market at known dates', 'They make tokens fungible', 'They lower fees'], 1, 'Unlock schedules show when early holders can sell, which affects supply.'),
  ],
};

const SC = 'stablecoins';
export const stablecoins: LearningPath = {
  id: SC,
  title: 'Stablecoins',
  tagline: 'Crypto designed to hold steady',
  description: 'How stablecoins try to keep a fixed value, the three main designs, and what happens when a peg breaks.',
  level: 'intermediate',
  icon: 'anchor',
  color: '#10B981',
  lessons: [
    lesson(
      SC,
      'what-are-stablecoins',
      {
        title: 'What is a stablecoin?',
        summary: 'Tokens that aim to track a currency.',
        level: 'beginner',
        minutes: 4,
        terms: ['stablecoin', 'peg', 'fiat'],
      },
      [
        p('Most cryptocurrencies swing in price. A **stablecoin** is a token designed to keep a steady value, usually **pegged** to one US dollar. They act as a bridge between traditional money and blockchains.'),
        list(
          'Moving dollar value across borders, 24/7.',
          'A steady unit inside DeFi apps for lending and payments.',
          'Pricing things on-chain without constant price swings.',
        ),
        p('By transfer volume, stablecoins are among the most used assets in crypto. Well-known examples include USDT (Tether) and USDC (Circle).'),
        example('Sending dollars abroad on a weekend', 'A freelancer paid in a dollar stablecoin can receive it on a Sunday night in minutes, while a traditional international bank transfer might wait until banks open. The trade-off: they must trust the issuer and still convert it to local money to spend it.'),
        analogy('A fiat-backed stablecoin is like a casino chip: it represents a dollar held at the cashier. It is only as good as the cashier\'s reserves and willingness to redeem.'),
        checkpoint(
          q('stb-l1-c', 'Most stablecoins aim to track:', ['The price of Bitcoin', 'One US dollar', 'Gold only', 'The stock market'], 1, 'The most common peg is 1:1 with the US dollar.'),
        ),
      ],
      ['Stablecoins aim for a steady value, usually $1.', 'They move dollar value on blockchains.', 'Their stability depends on what backs them.'],
    ),
    lesson(
      SC,
      'designs',
      {
        title: 'Three ways to hold a peg',
        summary: 'Fiat-backed, crypto-backed and algorithmic.',
        level: 'intermediate',
        minutes: 6,
        terms: ['stablecoin', 'collateral', 'over-collateralization', 'peg'],
      },
      [
        diagram('stablecoin-types', 'Different stablecoins rely on different things to hold their value.'),
        list(
          '**Fiat-backed:** a company holds cash and short-term government bonds and issues tokens 1:1. Simple and stable, but you must trust the issuer\'s reserves, and the issuer can usually freeze tokens.',
          '**Crypto-collateralized:** users lock more crypto than the stablecoins they mint (over-collateralization), managed by smart contracts. DAI is the best-known example. More transparent and decentralized, but complex and exposed to sharp crypto price falls.',
          '**Algorithmic:** tries to hold the peg with code and incentives, often using a second token, with little or no real collateral. Historically the most fragile design.',
        ),
        h('Why reserves matter'),
        p('If holders believe a stablecoin can always be redeemed for $1, arbitrage keeps the price near $1. If that belief breaks, many try to exit at once, like a bank run.'),
        example('USDC de-peg, March 2023', 'When Silicon Valley Bank failed, Circle disclosed that part of USDC\'s reserves were held there. USDC briefly traded around 87–88 cents before recovering once the US government guaranteed the bank\'s deposits.'),
        checkpoint(
          q('stb-l2-c', 'What is over-collateralization?', ['Locking more value than the stablecoins you mint', 'Printing unlimited tokens', 'Backing tokens with nothing', 'Using only cash'], 0, 'Crypto-backed stablecoins require extra collateral to absorb price drops.'),
        ),
      ],
      ['Fiat-backed depend on the issuer and reserves.', 'Crypto-backed use excess on-chain collateral.', 'Algorithmic designs have been the most fragile.'],
    ),
    lesson(
      SC,
      'terra',
      {
        title: 'Case study: the Terra/UST collapse',
        summary: 'How a $40+ billion system unwound in days.',
        level: 'advanced',
        minutes: 5,
        terms: ['peg', 'death-spiral', 'stablecoin'],
      },
      [
        p('TerraUSD (UST) was an **algorithmic stablecoin**. It used a sister token, LUNA: users could always swap 1 UST for $1 worth of newly created LUNA, and the reverse. The idea was that arbitrage would keep UST at $1.'),
        p('Demand for UST was boosted by the Anchor protocol, which advertised yields of nearly 20% on UST deposits, rates that were not sustainable from real income.'),
        h('The spiral'),
        list(
          'In May 2022, large withdrawals pushed UST slightly below $1.',
          'Holders redeemed UST for LUNA, creating huge amounts of new LUNA.',
          'More LUNA supply crashed LUNA\'s price, making UST less credible, which caused more redemptions.',
          'Within about a week UST fell far below $1 and LUNA became almost worthless. The combined market value lost was estimated at over $40 billion.',
        ),
        example('The numbers', 'Before the collapse, UST had grown to roughly $18 billion in circulation and LUNA was among the ten largest crypto assets by market cap. Within days, LUNA\'s supply exploded from about 350 million to trillions of tokens.'),
        p('This feedback loop is often called a **death spiral**. It also triggered failures at crypto lenders and funds that had exposure to Terra.'),
        warn('Lesson: a "stable" label and a high advertised yield are not guarantees. Always ask what backs the value and where the yield comes from.'),
        checkpoint(
          q('stb-l3-c', 'What made UST fragile?', ['It was backed 1:1 by cash', 'Its peg relied on a sister token and confidence rather than solid reserves', 'It was a Bitcoin fork', 'It had no users'], 1, 'With little real collateral, UST depended on confidence in LUNA, which collapsed.'),
        ),
      ],
      ['UST relied on minting LUNA to hold its peg.', 'Unsustainable yields fuelled demand.', 'Lost confidence created a death spiral in May 2022.'],
    ),
  ],
  quiz: [
    q('stb-q1', 'What does "peg" mean for a stablecoin?', ['Its target fixed value', 'Its mining reward', 'Its seed phrase', 'Its blockchain'], 0, 'The peg is the value it aims to keep, typically $1.'),
    q('stb-q2', 'A fiat-backed stablecoin relies on:', ['Mining', 'An issuer holding real reserves', 'Algorithms only', 'NFT collateral'], 1, 'Fiat-backed stablecoins depend on reserves held by the issuer.'),
    q('stb-q3', 'DAI is an example of a:', ['Fiat-backed stablecoin', 'Crypto-collateralized stablecoin', 'Memecoin', 'Proof of Work coin'], 1, 'DAI is minted against over-collateralized crypto in smart contracts.'),
    q('stb-q4', 'Which design failed dramatically with TerraUSD in 2022?', ['Fiat-backed', 'Crypto-collateralized', 'Algorithmic', 'Commodity-backed'], 2, 'UST was an algorithmic stablecoin that lost its peg in May 2022.'),
    q('stb-q5', 'Why did USDC briefly lose its peg in March 2023?', ['A smart contract bug', 'Part of its reserves were at Silicon Valley Bank when it failed', 'A 51% attack', 'Mining stopped'], 1, 'Reserve exposure to a failed bank shook confidence until deposits were guaranteed.'),
    q('stb-q6', 'A key question for any stablecoin is:', ['How catchy its name is', 'What backs it and can it be redeemed', 'How many memes exist', 'How fast its price grows'], 1, 'Backing and redeemability determine whether a peg can hold under stress.'),
  ],
};
