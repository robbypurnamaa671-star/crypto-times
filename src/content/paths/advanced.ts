import type { LearningPath } from '@/types';
import { analogy, checkpoint, diagram, example, h, info, lesson, list, p, q, warn } from '../helpers';

const DF = 'defi';
export const defi: LearningPath = {
  id: DF,
  title: 'DeFi Fundamentals',
  tagline: 'Finance rebuilt as open code',
  description: 'Decentralized exchanges, lending, liquidity pools and yields: how DeFi works and the specific risks that come with it.',
  level: 'advanced',
  icon: 'repeat',
  color: '#22C55E',
  lessons: [
    lesson(
      DF,
      'what-is-defi',
      {
        title: 'What is DeFi?',
        summary: 'Financial services without the institution.',
        level: 'intermediate',
        minutes: 5,
        terms: ['defi', 'dapp', 'smart-contract', 'composability', 'tvl'],
      },
      [
        p('**DeFi** (decentralized finance) means financial services such as exchanging, lending and borrowing that run as smart contracts. Instead of a bank deciding, code with public rules does the work.'),
        list(
          '**Permissionless:** anyone with a wallet can use most protocols, with no application form.',
          '**Transparent:** balances and rules are visible on-chain.',
          '**Composable:** protocols can plug into each other like building blocks, sometimes called "money Legos".',
          '**Non-custodial:** you usually keep control of your keys while using the service.',
        ),
        p('The amount of crypto deposited in DeFi protocols is measured as **total value locked (TVL)**.'),
        analogy('Traditional finance is like a restaurant: staff take your order and handle the kitchen. DeFi is like a set of public vending machines anyone can use or connect together, with no staff to help if something jams.'),
        example('A swap that touches three protocols', 'A single DeFi transaction can borrow from a lending pool, swap on a decentralized exchange and repay the loan, all in one step. No bank account, application or business hours are involved, only a wallet and network fees.'),
        warn('Composability cuts both ways: if one building block fails, everything stacked on it can fail too.'),
        checkpoint(
          q('defi-l1-c', 'What does "composable" mean in DeFi?', ['Protocols can be combined like building blocks', 'Protocols are written by composers', 'Fees are fixed', 'It needs a bank'], 0, 'Protocols can integrate and build on each other freely.'),
        ),
      ],
      ['DeFi runs financial services as smart contracts.', 'It is permissionless, transparent and composable.', 'Failures can spread through connected protocols.'],
    ),
    lesson(
      DF,
      'dex-amm',
      {
        title: 'DEXs and liquidity pools',
        summary: 'How swaps work without an order book.',
        level: 'advanced',
        minutes: 7,
        terms: ['dex', 'amm', 'liquidity-pool', 'impermanent-loss', 'slippage'],
      },
      [
        p('A **decentralized exchange (DEX)** lets users swap tokens directly from their wallets. Many DEXs use an **automated market maker (AMM)** instead of matching buyers and sellers.'),
        diagram('amm', 'In a constant-product pool, the two reserves multiplied together stay constant (x × y = k).'),
        p('An AMM holds a **liquidity pool** with two tokens. Uniswap popularised the **constant-product formula** x × y = k. When you add token A to the pool and take out token B, the price moves automatically so that the product stays the same. Large swaps relative to the pool size move the price more, an effect called **slippage**.'),
        p('People who deposit tokens into the pool are **liquidity providers (LPs)**. They earn a share of trading fees, but face **impermanent loss**: if prices change, they can end up with less value than if they had simply held the tokens.'),
        example('A tiny pool', 'A pool holds 10 ETH and 20,000 USDC, so k = 200,000. Someone adds 1 ETH. The pool now must hold 200,000 ÷ 11 ≈ 18,182 USDC, so the trader receives about 1,818 USDC (before fees), less than the 2,000 the starting ratio suggested. That gap is slippage.'),
        checkpoint(
          q('defi-l2-c', 'In a constant-product AMM, what stays the same during a swap (before fees)?', ['Token A reserve', 'Token B reserve', 'The product of both reserves', 'The number of users'], 2, 'x × y = k: the product of the reserves stays constant.'),
        ),
      ],
      ['DEXs swap from wallets, often via AMMs.', 'x × y = k sets prices automatically.', 'LPs earn fees but face impermanent loss.'],
    ),
    lesson(
      DF,
      'lending-risks',
      {
        title: 'Lending, yields and DeFi risks',
        summary: 'Collateral, liquidations and where yield comes from.',
        level: 'advanced',
        minutes: 6,
        terms: ['collateral', 'liquidation', 'over-collateralization', 'flash-loan', 'oracle'],
      },
      [
        p('DeFi lending protocols pool deposits from lenders and let borrowers take loans by locking **collateral** worth more than the loan. If the collateral\'s value falls below a threshold, the protocol **liquidates** it to repay the lenders.'),
        example('Collateral in action', 'You lock ETH worth $1,500 and borrow $1,000 of a stablecoin. If ETH falls so that your collateral is worth only about $1,100, the protocol may sell part of it, often with a penalty, to protect lenders.'),
        h('Where does yield come from?'),
        list(
          'Interest paid by borrowers.',
          'Trading fees paid by people swapping in a pool.',
          'Token incentives: new tokens handed out to attract users, which can dilute value.',
        ),
        p('If you cannot identify the source of a yield, it may be coming from new depositors or from risks you cannot see.'),
        h('Key DeFi risks'),
        list(
          '**Smart contract bugs** that attackers exploit.',
          '**Oracle manipulation:** tricking a protocol about prices.',
          '**Governance attacks** and admin keys.',
          '**Bridge hacks** when assets move across chains.',
          '**Depegs** of stablecoins used as collateral.',
        ),
        warn('Flash loans let anyone borrow huge sums within a single transaction, as long as it is repaid in the same transaction. They are a legitimate tool, but also often used to amplify exploits.'),
        checkpoint(
          q('defi-l3-c', 'Why do DeFi loans usually require over-collateralization?', ['To pay miners', 'There is no credit check, so excess collateral protects lenders', 'To create NFTs', 'Regulators require it'], 1, 'Without identity or credit scores, extra collateral is the protection.'),
        ),
      ],
      ['DeFi loans are backed by excess collateral and liquidations.', 'Real yield comes from interest, fees or incentives.', 'Smart contract, oracle and bridge risks are significant.'],
    ),
  ],
  quiz: [
    q('defi-q1', 'What does DeFi stand for?', ['Defined finance', 'Decentralized finance', 'Digital fiat', 'Default finance'], 1, 'DeFi = decentralized finance.'),
    q('defi-q2', 'What does an AMM replace?', ['Blockchains', 'Order books that match buyers and sellers', 'Wallets', 'Validators'], 1, 'AMMs price trades with formulas and pools instead of order books.'),
    q('defi-q3', 'Impermanent loss affects:', ['Miners', 'Liquidity providers when prices change', 'Validators who go offline', 'Bitcoin holders'], 1, 'LPs can end up worse off than simply holding when prices move.'),
    q('defi-q4', 'What triggers a DeFi liquidation?', ['A holiday', 'Collateral value falling below a required threshold', 'A new token launch', 'A hard fork'], 1, 'Liquidation protects lenders when collateral becomes insufficient.'),
    q('defi-q5', 'What is TVL?', ['Total value locked in DeFi protocols', 'Transaction volume limit', 'Token validation layer', 'Time value of loans'], 0, 'TVL measures the value deposited in protocols.'),
    q('defi-q6', 'A flash loan must be:', ['Repaid within a year', 'Repaid within the same transaction', 'Backed by a bank', 'Approved by a DAO'], 1, 'If not repaid in the same transaction, the whole transaction reverts.'),
  ],
};

const N = 'nfts';
export const nfts: LearningPath = {
  id: N,
  title: 'NFTs & Digital Ownership',
  tagline: 'Unique tokens, and what they really prove',
  description: 'What NFTs are, what owning one actually gives you, real uses beyond art, and the risks the 2021 boom revealed.',
  level: 'advanced',
  icon: 'image',
  color: '#F43F5E',
  lessons: [
    lesson(
      N,
      'what-is-nft',
      {
        title: 'What is an NFT?',
        summary: 'Fungible vs non-fungible, explained.',
        level: 'beginner',
        minutes: 5,
        terms: ['nft', 'fungible', 'erc-721', 'metadata'],
      },
      [
        p('**Fungible** means interchangeable: one dollar is as good as any other dollar. **Non-fungible** means unique: a concert seat in row A is not the same as one in row Z.'),
        p('An **NFT (non-fungible token)** is a token with a unique ID on a blockchain. The chain records who owns each ID and lets owners transfer it. Most NFTs follow standards like ERC-721.'),
        diagram('chain', 'An NFT\'s ownership is recorded on-chain like any other transaction.'),
        example('CryptoPunks, 2017', 'CryptoPunks, 10,000 pixel-art characters released in 2017, were one of the earliest NFT projects on Ethereum and became a template for later collections.'),
        analogy('An NFT is like a numbered certificate in a public registry. The registry proves who holds certificate #4821. What the certificate entitles you to depends on what it points to and any legal terms behind it.'),
        checkpoint(
          q('nft-l1-c', 'Which item is non-fungible?', ['A one-dollar bill', 'One bitcoin', 'A specific numbered concert seat', 'A litre of petrol'], 2, 'A specific seat is unique, so it is non-fungible.'),
        ),
      ],
      ['Fungible = interchangeable; non-fungible = unique.', 'NFTs are unique token IDs recorded on-chain.', 'What an NFT grants depends on what it points to.'],
    ),
    lesson(
      N,
      'what-you-own',
      {
        title: 'What do you actually own?',
        summary: 'Tokens, metadata, files and rights.',
        level: 'intermediate',
        minutes: 6,
        terms: ['metadata', 'ipfs', 'nft'],
      },
      [
        p('Buying an NFT usually gives you ownership of a **token**. It does not automatically give you the artwork\'s copyright or the right to stop others viewing the image.'),
        list(
          '**On-chain:** the token ID and owner. Sometimes the art itself, but usually not, because storing files on-chain is expensive.',
          '**Metadata:** a description and a link to the media, often stored on IPFS (a decentralized file network) or on an ordinary web server.',
          '**Rights:** set by the creator\'s licence, which varies a lot. Some grant commercial use; many grant almost nothing.',
        ),
        warn('If the media is stored on a company\'s server and that company shuts down, the link can break, leaving the token pointing at nothing.'),
        example('Right-click, save as', 'A common joke in 2021 was that anyone could copy an NFT\'s image. True, but the token records ownership, the way a signed print differs from a photo of it. Whether that ownership is valuable is a separate question.'),
        checkpoint(
          q('nft-l2-c', 'Buying an NFT usually gives you:', ['Copyright of the artwork', 'Ownership of a token, with rights set by a licence', 'Ownership of the blockchain', 'A share of the company'], 1, 'You own the token; any rights to the art come from separate licence terms.'),
        ),
      ],
      ['You own a token, not automatically the copyright.', 'Media is often stored off-chain via metadata links.', 'Licences determine what you can do with the art.'],
    ),
    lesson(
      N,
      'uses-and-risks',
      {
        title: 'Real uses, and lessons from the boom',
        summary: 'Tickets, gaming, identity, and a cooling market.',
        level: 'advanced',
        minutes: 5,
        terms: ['nft', 'wash-trading', 'royalties', 'soulbound-token'],
      },
      [
        h('Uses beyond art'),
        list(
          '**Tickets and memberships** that can be verified and resold under set rules.',
          '**Gaming items** that players own and can trade.',
          '**Domain names** on blockchain naming systems.',
          '**Credentials:** certificates or attendance badges, including non-transferable "soulbound" tokens.',
          '**Creator royalties:** a share of resales, though many marketplaces made royalties optional from 2022–2023.',
        ),
        h('Lessons from 2021–2022'),
        p('NFT trading volume boomed in 2021 and fell sharply in 2022. Many collections lost most of their value. Researchers also found widespread **wash trading**, where the same people trade an item back and forth to fake demand.'),
        example('Beeple', 'In March 2021, the artwork "Everydays: The First 5000 Days" by Beeple sold at Christie\'s for about $69 million, bringing NFTs to mainstream attention at the height of the boom.'),
        info('A useful filter: does the NFT do something useful that a normal database could not, and who guarantees the benefits promised?'),
        checkpoint(
          q('nft-l3-c', 'What is wash trading?', ['Cleaning hardware', 'Trading an asset with yourself or allies to fake demand', 'A form of staking', 'A security audit'], 1, 'Wash trading inflates volume and prices with fake activity.'),
        ),
      ],
      ['NFTs are used for tickets, games, names and credentials.', 'The 2021 boom was followed by a sharp decline.', 'Wash trading can fake demand.'],
    ),
  ],
  quiz: [
    q('nft-q1', 'NFT stands for:', ['New financial token', 'Non-fungible token', 'Network fee transfer', 'Node file transfer'], 1, 'NFT = non-fungible token.'),
    q('nft-q2', 'Where is NFT artwork usually stored?', ['Always on-chain', 'Usually off-chain, linked via metadata', 'In your seed phrase', 'In the mempool'], 1, 'Most media is stored off-chain due to cost.'),
    q('nft-q3', 'What is IPFS?', ['A stablecoin', 'A decentralized file storage network', 'A wallet', 'A Bitcoin upgrade'], 1, 'IPFS stores content addressed by its hash across many nodes.'),
    q('nft-q4', 'What is a soulbound token?', ['A token that cannot be transferred', 'A memecoin', 'A mining reward', 'A stablecoin'], 0, 'Soulbound tokens are non-transferable, useful for credentials.'),
    q('nft-q5', 'Which statement about NFT copyright is correct?', ['Buying an NFT always transfers copyright', 'Rights depend on the creator\'s licence', 'NFTs cannot have licences', 'Copyright belongs to the blockchain'], 1, 'Licences vary; copyright is not automatic.'),
    q('nft-q6', 'What happened to the NFT market in 2022?', ['It grew tenfold', 'Volume and prices fell sharply', 'It was banned worldwide', 'It merged with Bitcoin'], 1, 'Activity dropped sharply after the 2021 boom.'),
  ],
};

const TK = 'tokenomics';
export const tokenomics: LearningPath = {
  id: TK,
  title: 'Tokenomics',
  tagline: 'The economics written into a token',
  description: 'Supply, distribution, inflation, burning, vesting and incentives: how to read a token\'s economic design without making price calls.',
  level: 'advanced',
  icon: 'pie',
  color: '#3B82F6',
  lessons: [
    lesson(
      TK,
      'supply',
      {
        title: 'Supply: circulating, total and max',
        summary: 'Three numbers that are easy to confuse.',
        level: 'intermediate',
        minutes: 5,
        terms: ['circulating-supply', 'max-supply', 'fully-diluted-valuation', 'market-cap'],
      },
      [
        p('**Tokenomics** (token + economics) describes how a token is created, distributed and used. Start with supply:'),
        diagram('token-supply', 'Circulating supply is usually only part of total and maximum supply.'),
        list(
          '**Circulating supply:** tokens currently available in the market.',
          '**Total supply:** all tokens created so far, including locked ones.',
          '**Max supply:** the most that can ever exist, if there is a cap. Bitcoin\'s is about 21 million; ETH has no fixed cap.',
        ),
        p('**Market cap** uses circulating supply. **Fully diluted valuation (FDV)** multiplies price by max (or total) supply. A large gap between the two means many tokens could still enter the market.'),
        example('Low float, high FDV', 'A new token might have only 10% of its supply circulating. Its market cap looks small, but its FDV could be ten times larger. As locked tokens unlock, supply grows.'),
        checkpoint(
          q('tok-l1-c', 'FDV uses which supply figure?', ['Circulating supply', 'Max or total supply', 'Daily volume', 'Burned supply'], 1, 'Fully diluted valuation assumes all tokens are in circulation.'),
        ),
      ],
      ['Know circulating vs total vs max supply.', 'Market cap uses circulating supply; FDV uses full supply.', 'A big gap signals future supply growth.'],
    ),
    lesson(
      TK,
      'distribution',
      {
        title: 'Distribution and vesting',
        summary: 'Who gets tokens, and when they can sell.',
        level: 'advanced',
        minutes: 6,
        terms: ['vesting', 'airdrop', 'pre-mine', 'token-unlock'],
      },
      [
        p('How tokens are first handed out shapes who holds power and who might sell. Common allocations include:'),
        list(
          '**Team and early investors**, often with large shares.',
          '**Treasury / foundation** for future development.',
          '**Community:** airdrops, rewards, liquidity incentives.',
          '**Public sale**, if there is one.',
        ),
        p('**Vesting** schedules lock insider tokens and release them over time, often with a **cliff** (nothing unlocks for, say, 12 months) followed by gradual monthly unlocks. Unlock dates are usually public.'),
        p('An **airdrop** gives free tokens to users, often to reward early activity or decentralize ownership. Bitcoin had no pre-mine: every coin came from mining. Many newer tokens are fully **pre-mined** and allocated at launch.'),
        warn('Concentrated ownership means a few wallets can heavily influence governance and supply. Check how much the top holders control.'),
        example('Reading an allocation', 'If 45% goes to team and investors with a 1-year cliff, the months after the cliff may bring substantial new tradable supply. This is information about supply, not a prediction about price.'),
        checkpoint(
          q('tok-l2-c', 'What is a vesting cliff?', ['A crash in price', 'A period before any locked tokens unlock', 'A type of airdrop', 'A burn mechanism'], 1, 'A cliff delays unlocking until a set date, after which tokens release over time.'),
        ),
      ],
      ['Allocation shows who holds power and supply.', 'Vesting and cliffs control when insiders can sell.', 'Concentration is a governance and supply risk.'],
    ),
    lesson(
      TK,
      'inflation-burn',
      {
        title: 'Inflation, burning and incentives',
        summary: 'How supply changes over time and why.',
        level: 'advanced',
        minutes: 6,
        terms: ['token-burn', 'inflation', 'staking', 'eip-1559'],
      },
      [
        p('Token supply can grow or shrink over time:'),
        list(
          '**Inflation (issuance):** new tokens paid to miners, validators or users as rewards. This dilutes holders who do not receive them.',
          '**Burning:** tokens permanently destroyed, reducing supply. Ethereum burns the base fee of every transaction (EIP-1559, since August 2021).',
          '**Buybacks:** a project uses revenue to buy and sometimes burn tokens.',
        ),
        example('Ethereum\'s supply', 'After The Merge, ETH issuance dropped sharply. In busy periods, more ETH was burned than issued, so supply shrank; in quieter periods, supply grew slightly. Supply depends on network usage.'),
        h('Incentive design'),
        p('Good tokenomics aligns incentives: users, builders and validators benefit when the network is useful. Weak designs rely on high emissions to attract users who leave when rewards end.'),
        info('Ask: what is the token *needed* for? If the only answer is "to be traded" or "to earn more of the same token", demand may depend entirely on speculation.'),
        checkpoint(
          q('tok-l3-c', 'Since August 2021, what happens to the base fee on Ethereum?', ['It goes to miners', 'It is burned', 'It is sent to a foundation', 'It is refunded'], 1, 'EIP-1559 burns the base fee, removing that ETH from supply.'),
        ),
      ],
      ['Issuance dilutes; burning reduces supply.', 'Ethereum burns base fees since EIP-1559.', 'Sustainable tokens have demand beyond speculation.'],
    ),
  ],
  quiz: [
    q('tok-q1', 'Tokenomics describes:', ['A token\'s supply, distribution and incentives', 'A wallet brand', 'A blockchain explorer', 'Mining hardware'], 0, 'Tokenomics covers the economic design of a token.'),
    q('tok-q2', 'Circulating supply is:', ['All tokens ever possible', 'Tokens currently available in the market', 'Burned tokens', 'Tokens in the mempool'], 1, 'Circulating supply excludes locked or unreleased tokens.'),
    q('tok-q3', 'Does ETH have a fixed maximum supply?', ['Yes, 21 million', 'Yes, 100 million', 'No fixed cap', 'Yes, 1 billion'], 2, 'ETH has no hard cap; issuance and burning together determine supply.'),
    q('tok-q4', 'What is an airdrop?', ['A hardware wallet', 'Free distribution of tokens to users', 'A hack', 'A mining pool'], 1, 'Airdrops distribute tokens, often to reward early users.'),
    q('tok-q5', 'Burning tokens:', ['Creates new tokens', 'Permanently removes tokens from supply', 'Locks them for a year', 'Sends them to miners'], 1, 'Burned tokens are sent to unspendable addresses and leave supply.'),
    q('tok-q6', 'A big gap between market cap and FDV suggests:', ['No more tokens will be issued', 'Many tokens may still enter circulation', 'The project is a stablecoin', 'The token is a coin'], 1, 'The gap reflects tokens that are locked or not yet issued.'),
  ],
};
