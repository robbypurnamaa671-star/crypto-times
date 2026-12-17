import type { LearningPath } from '@/types';
import { analogy, checkpoint, diagram, example, h, info, lesson, list, p, q, warn } from '../helpers';

const D = 'decentralization';
export const decentralization: LearningPath = {
  id: D,
  title: 'Decentralization',
  tagline: 'Who is really in control?',
  description: 'What decentralization means in practice, how to measure it, its benefits and its costs, and how governance works in crypto networks.',
  level: 'intermediate',
  icon: 'network',
  color: '#0EA5E9',
  lessons: [
    lesson(
      D,
      'what-it-means',
      {
        title: 'Decentralization is a spectrum',
        summary: 'Not a yes or no question.',
        level: 'beginner',
        minutes: 5,
        terms: ['decentralization', 'node', 'censorship-resistance', 'single-point-of-failure'],
      },
      [
        p('**Decentralization** means no single person, company or government controls a system. In crypto it is not one switch but several dials:'),
        list(
          '**Who runs nodes?** Can ordinary people run one on modest hardware?',
          '**Who produces blocks?** A few large miners or validators, or many?',
          '**Who writes and approves code changes?**',
          '**Who holds the tokens?** Are holdings concentrated in a few wallets?',
          '**Who controls the front-end?** Even a decentralized protocol may be accessed mostly through one company\'s website.',
        ),
        diagram('central-vs-decentral', 'Centralized systems have a single point of control and failure.'),
        p('A system can be decentralized in one dimension and centralized in another. For example, a token\'s smart contract may be public, while an admin key held by its founders can still pause it.'),
        example('Node counts', 'Anyone can run a Bitcoin full node on an ordinary computer with enough storage, and there are many thousands of reachable nodes worldwide. Some faster chains require expensive data-centre hardware, so far fewer people can verify them independently.'),
        analogy('A centralized system is like one big library: efficient, but if it burns down or bans a book, everyone loses access. A decentralized system is like thousands of people each keeping a copy of every book.'),
        checkpoint(
          q('dec-l1-c', 'A token\'s code is public, but founders hold a key that can freeze all transfers. Is it fully decentralized?', ['Yes, the code is public', 'No, control is concentrated in the admin key', 'Yes, because it is on a blockchain', 'Only on weekends'], 1, 'An admin key is a central point of control, even if other parts are decentralized.'),
        ),
      ],
      ['Decentralization has many dimensions.', 'Public code does not guarantee decentralized control.', 'Look for single points of failure.'],
    ),
    lesson(
      D,
      'trade-offs',
      {
        title: 'Benefits, costs and the trilemma',
        summary: 'Why decentralized systems are slower, and why that can be worth it.',
        level: 'intermediate',
        minutes: 5,
        terms: ['blockchain-trilemma', 'censorship-resistance', 'scalability'],
      },
      [
        h('Benefits'),
        list(
          '**Censorship resistance:** hard for any single party to block transactions.',
          '**Resilience:** no single server whose failure stops everything.',
          '**Credible neutrality:** the rules apply equally and are hard to change secretly.',
        ),
        h('Costs'),
        list(
          '**Speed and cost:** every node repeats the work, so decentralized systems process less per second.',
          '**Coordination:** upgrades require wide agreement and can take years.',
          '**Responsibility:** without a central help desk, users carry more risk.',
        ),
        p('Ethereum co-founder Vitalik Buterin popularized the **blockchain trilemma**: it is hard to maximize decentralization, security and scalability all at once. Many designs choose two and compromise on the third, or use layers to balance them.'),
        example('Visa vs a blockchain', 'Card networks like Visa can handle thousands of transactions per second because they are centralized. Bitcoin\'s base layer handles far fewer, by design, in exchange for having no central operator.'),
        checkpoint(
          q('dec-l2-c', 'The blockchain trilemma involves balancing decentralization, security and:', ['Price', 'Scalability', 'Popularity', 'Mining'], 1, 'The three properties are decentralization, security and scalability.'),
        ),
      ],
      ['Decentralization buys resilience and neutrality.', 'It costs speed, coordination and convenience.', 'The trilemma: decentralization, security, scalability.'],
    ),
    lesson(
      D,
      'governance',
      {
        title: 'Governance: who changes the rules?',
        summary: 'Off-chain debate, on-chain votes and DAOs.',
        level: 'advanced',
        minutes: 6,
        terms: ['governance-token', 'dao', 'fork', 'bip'],
      },
      [
        p('Every network needs a way to change its rules. There are two broad styles:'),
        list(
          '**Off-chain governance:** proposals (like Bitcoin Improvement Proposals, BIPs) are debated publicly. Change happens only if node operators, miners or validators, developers and users choose to adopt it. Bitcoin and Ethereum work this way.',
          '**On-chain governance:** token holders vote directly through smart contracts, and approved changes can execute automatically.',
        ),
        p('A **DAO** (decentralized autonomous organisation) uses smart contracts and votes to manage shared funds or a protocol.'),
        warn('Token voting has a weakness: one token, one vote often means the largest holders decide. Turnout is frequently low, and attackers have used borrowed tokens to pass malicious proposals.'),
        example('Bitcoin\'s Taproot', 'Taproot, an upgrade improving privacy and flexibility, was proposed in 2018 and activated in November 2021 after miners signalled support. Slow, but broadly agreed.'),
        info('When the community cannot agree, a network can split through a hard fork. Bitcoin Cash split from Bitcoin in 2017 over a debate about block size.'),
        checkpoint(
          q('dec-l3-c', 'A common weakness of token-weighted voting is that:', ['Votes are secret', 'The largest holders can dominate decisions', 'Voting is free', 'Nobody can propose changes'], 1, 'One token, one vote gives large holders outsized influence.'),
        ),
      ],
      ['Governance can be off-chain (social) or on-chain (token votes).', 'DAOs manage funds or protocols with smart contracts.', 'Token voting can concentrate power among large holders.'],
    ),
  ],
  quiz: [
    q('dec-q1', 'What is a single point of failure?', ['A part whose failure stops the whole system', 'A type of token', 'A mining reward', 'A fork'], 0, 'Decentralization aims to remove single points of failure.'),
    q('dec-q2', 'Which is a benefit of decentralization?', ['Lower energy always', 'Censorship resistance', 'Instant transactions', 'Guaranteed profits'], 1, 'With no single controller, blocking transactions is difficult.'),
    q('dec-q3', 'Which is a common cost of decentralization?', ['More customer support', 'Lower throughput and slower upgrades', 'Higher interest rates', 'No transparency'], 1, 'Every node repeats work and upgrades need broad agreement.'),
    q('dec-q4', 'What is a DAO?', ['A crypto exchange', 'An organisation run with smart contracts and member votes', 'A hardware wallet', 'A government agency'], 1, 'DAOs coordinate decisions and funds through on-chain rules.'),
    q('dec-q5', 'Bitcoin Cash split from Bitcoin in 2017 because of a disagreement about:', ['Logos', 'Block size', 'Satoshi\'s identity', 'Stablecoins'], 1, 'The block size debate led to a hard fork creating Bitcoin Cash.'),
    q('dec-q6', 'A protocol is decentralized but most users access it via one company\'s website. This is a:', ['Fully decentralized system', 'Centralization point at the front-end', 'Layer 1', 'Stablecoin'], 1, 'Access layers can be centralized even when the protocol is not.'),
  ],
};

const M = 'mining-staking';
export const miningStaking: LearningPath = {
  id: M,
  title: 'Mining & Staking',
  tagline: 'How networks are secured',
  description: 'How Proof of Work mining and Proof of Stake staking secure blockchains, what they cost, and the real risks behind "staking rewards".',
  level: 'intermediate',
  icon: 'pickaxe',
  color: '#D97706',
  lessons: [
    lesson(
      M,
      'mining',
      {
        title: 'How mining works',
        summary: 'A global guessing game that secures Bitcoin.',
        level: 'beginner',
        minutes: 6,
        terms: ['mining', 'nonce', 'difficulty', 'hash-rate', 'proof-of-work', 'asic'],
      },
      [
        p('Miners collect transactions into a candidate block. To add it to the chain, they must find a block hash below a **target**, which in practice means the hash starts with many zeros.'),
        p('Because hashes are unpredictable, the only method is guessing: change a number in the block called the **nonce**, hash it, check, repeat. The whole Bitcoin network makes hundreds of quintillions of guesses per second. This total guessing speed is the **hash rate**.'),
        list(
          'The first miner to find a valid hash broadcasts the block.',
          'Other nodes check it instantly (verifying takes one hash; finding takes trillions).',
          'The winner receives the block reward plus transaction fees.',
          'Every 2,016 blocks the **difficulty** adjusts so blocks keep coming about every 10 minutes.',
        ),
        analogy('Mining is like a lottery where each ticket costs electricity. Buying more tickets (more computing power) raises your chances, but nobody can predict the winning ticket.'),
        example('From laptops to ASICs', 'In 2009, Bitcoin could be mined on a normal computer. Today, mining uses specialised chips called ASICs, built only for SHA-256 hashing, often in large facilities near cheap electricity.'),
        info('Try the Mining Lab simulation to mine a block yourself at different difficulties.'),
        checkpoint(
          q('min-l1-c', 'What do miners change on each guess?', ['The previous hash', 'The nonce', 'The block reward', 'The difficulty'], 1, 'Miners vary the nonce (and other fields) to get a new hash each attempt.'),
        ),
      ],
      ['Miners guess nonces until the block hash meets the target.', 'Finding is hard; verifying is easy.', 'Difficulty adjusts to keep ~10-minute blocks.'],
    ),
    lesson(
      M,
      'staking',
      {
        title: 'How staking works',
        summary: 'Securing a network with collateral instead of electricity.',
        level: 'intermediate',
        minutes: 6,
        terms: ['staking', 'validator', 'slashing', 'proof-of-stake', 'liquid-staking'],
      },
      [
        p('In **Proof of Stake**, validators lock coins as a security deposit called a **stake**. The protocol selects validators to propose blocks and others to attest (vote) that blocks are valid. Honest work earns rewards; provable cheating, like signing two conflicting blocks, leads to **slashing**: losing part of the stake.'),
        diagram('pow-vs-pos', 'PoW burns electricity to make attacks costly; PoS makes attackers risk their own stake.'),
        h('Ways people stake'),
        list(
          '**Solo staking:** running your own validator (32 ETH on Ethereum), with full control and full technical responsibility.',
          '**Staking pools and services:** combining funds with others, trusting an operator.',
          '**Liquid staking:** receiving a token that represents staked coins, which can be used elsewhere, adding smart contract risk.',
          '**Exchange staking:** convenient, but the exchange holds your coins.',
        ),
        warn('Staking rewards are not risk-free interest. Risks include price drops of the staked coin, slashing, lock-up periods, smart contract bugs and custodian failure.'),
        example('Celsius, 2022', 'The lender Celsius promised attractive yields on deposits. In June 2022 it froze withdrawals and later filed for bankruptcy, leaving customers waiting years for partial recovery.'),
        checkpoint(
          q('stk-l2-c', 'What is slashing?', ['A fee discount', 'Destroying part of a validator\'s stake as a penalty for cheating', 'Halving the block reward', 'A type of wallet'], 1, 'Slashing punishes provable misbehaviour by removing part of the stake.'),
        ),
      ],
      ['Validators lock stake and can be slashed for cheating.', 'Staking options range from solo to exchange-based.', 'Staking rewards carry real risks.'],
    ),
    lesson(
      M,
      'energy-and-security',
      {
        title: 'Energy, security and 51% attacks',
        summary: 'What attacks cost and the energy debate.',
        level: 'advanced',
        minutes: 6,
        terms: ['51-attack', 'hash-rate', 'finality', 'proof-of-work'],
      },
      [
        p('A **51% attack** happens when one party controls most of a network\'s mining power (PoW) or a very large share of stake (PoS). They could then rewrite recent blocks and double-spend their own coins. They still could not steal other people\'s coins without their private keys, or create coins beyond the rules.'),
        p('For large networks this is extremely expensive. Smaller networks with little hash power have been attacked successfully.'),
        example('Ethereum Classic', 'Ethereum Classic, a smaller Proof of Work chain, suffered several 51% attacks in 2019 and 2020, with attackers reorganising thousands of blocks to double-spend.'),
        h('The energy debate'),
        p('Bitcoin mining uses a large amount of electricity, comparable to some mid-sized countries according to the Cambridge Bitcoin Electricity Consumption Index. Supporters argue the energy buys security and often uses stranded or surplus power; critics point to emissions and opportunity cost. Proof of Stake uses a tiny fraction of the energy but has different trade-offs, like the role of large staking providers.'),
        info('A balanced view: both mechanisms have costs. PoW externalises cost as energy; PoS internalises it as capital at risk.'),
        checkpoint(
          q('min-l3-c', 'What can a 51% attacker NOT do?', ['Reorganise recent blocks', 'Double-spend their own coins', 'Spend coins from wallets whose keys they do not have', 'Delay some transactions'], 2, 'Without private keys, an attacker cannot sign transactions spending other people\'s coins.'),
        ),
      ],
      ['51% attacks allow double spends, not theft of others\' keys.', 'Small networks are more vulnerable.', 'PoW costs energy; PoS puts capital at risk.'],
    ),
  ],
  quiz: [
    q('min-q1', 'What is hash rate?', ['The price of mining hardware', 'The total speed of guesses made by miners', 'A transaction fee', 'A staking reward'], 1, 'Hash rate measures how many hashes per second the network computes.'),
    q('min-q2', 'What are ASICs?', ['Stablecoins', 'Chips built specifically for mining', 'Wallet apps', 'Governance votes'], 1, 'ASICs are specialised hardware designed for one hashing algorithm.'),
    q('min-q3', 'How much ETH does a solo Ethereum validator need?', ['1 ETH', '16 ETH', '32 ETH', '100 ETH'], 2, 'Solo validators deposit 32 ETH.'),
    q('min-q4', 'Which is a real risk of staking?', ['None at all', 'Slashing, lock-ups and smart contract or custodian risk', 'Guaranteed loss', 'It mines new Bitcoin'], 1, 'Staking has several risks, including slashing and price volatility.'),
    q('min-q5', 'Why are small PoW networks more exposed to 51% attacks?', ['They use stablecoins', 'Less total hash power makes majority control cheaper', 'They have no blocks', 'They are always centralized'], 1, 'Low hash rate means renting or buying majority power is affordable.'),
    q('min-q6', 'What happened to Celsius in 2022?', ['It launched Ethereum', 'It froze withdrawals and went bankrupt', 'It became a stablecoin', 'It won a mining contest'], 1, 'Celsius paused withdrawals in June 2022 and filed for bankruptcy in July 2022.'),
  ],
};

const MC = 'market-cycles';
export const marketCycles: LearningPath = {
  id: MC,
  title: 'Market Cycles & Volatility',
  tagline: 'Why prices swing, and why feelings follow',
  description: 'Understand volatility, boom and bust cycles, crowd psychology and common mistakes, without predictions or trading tips.',
  level: 'intermediate',
  icon: 'waves',
  color: '#A855F7',
  lessons: [
    lesson(
      MC,
      'volatility',
      {
        title: 'What volatility means',
        summary: 'Big swings, and why crypto has so many.',
        level: 'beginner',
        minutes: 5,
        terms: ['volatility', 'liquidity', 'market-cap'],
      },
      [
        p('**Volatility** describes how much and how quickly a price moves. Crypto assets are known for high volatility: moves of 10% in a day are not unusual, and drawdowns of 70% or more from a peak have happened several times in Bitcoin\'s history.'),
        h('Why so volatile?'),
        list(
          '**Young markets:** the value of new technology is uncertain and opinions change quickly.',
          '**Narratives:** prices react strongly to news, social media and regulation.',
          '**Liquidity:** smaller assets can move sharply when a few large orders arrive.',
          '**Leverage:** borrowed money amplifies moves and can trigger chains of forced selling.',
          '**24/7 trading:** markets never close, so reactions never pause.',
        ),
        warn('Past volatility tells you about risk, not about future direction. Nobody can reliably predict short-term crypto prices.'),
        example('Leverage cascades', 'When prices fall quickly, traders who borrowed to buy can be automatically "liquidated", forcing sales that push prices lower and trigger more liquidations.'),
        checkpoint(
          q('mc-l1-c', 'What does high volatility describe?', ['Guaranteed growth', 'Large and fast price swings', 'Low fees', 'Slow transactions'], 1, 'Volatility measures the size and speed of price changes, in both directions.'),
        ),
      ],
      ['Volatility = size and speed of price changes.', 'Crypto is volatile due to youth, narratives, liquidity and leverage.', 'Volatility is a risk measure, not a forecast.'],
    ),
    lesson(
      MC,
      'cycles',
      {
        title: 'Boom and bust cycles',
        summary: 'A pattern seen in many markets, explained without predictions.',
        level: 'intermediate',
        minutes: 6,
        terms: ['bull-market', 'bear-market', 'bubble', 'fomo'],
      },
      [
        p('Many markets, from tulips to tech stocks, have shown cycles of enthusiasm and fear. Crypto has had several visible ones. A common description has four stylised phases:'),
        diagram('market-cycle', 'A stylised illustration of sentiment over a cycle. Real markets are messier and do not follow a schedule.'),
        list(
          '**Accumulation:** after a crash, prices stay low and interest fades.',
          '**Expansion (bull market):** prices rise, media attention grows, newcomers arrive.',
          '**Euphoria / distribution:** prices rise very fast, "this time is different" stories spread, risk-taking peaks.',
          '**Contraction (bear market):** prices fall, projects fail, leverage unwinds, attention disappears.',
        ),
        p('Some people link Bitcoin cycles to halvings. That is a hypothesis, not a law: past patterns had few data points and many other causes, like interest rates and regulation.'),
        example('2017 and 2021 peaks', 'Both 2017 and 2021 saw rapid rises, heavy media coverage and many new projects, followed by long declines in 2018 and 2022. Many tokens launched during each boom never recovered.'),
        warn('This app does not predict where any cycle is or what comes next. Anyone claiming to know exactly is guessing or selling something.'),
        checkpoint(
          q('mc-l2-c', 'Linking Bitcoin cycles to halvings is best described as:', ['A guaranteed law', 'A hypothesis based on limited past data', 'Impossible', 'A government rule'], 1, 'With only a few cycles and many factors, it is a hypothesis, not a reliable rule.'),
        ),
      ],
      ['Markets often move through enthusiasm and fear cycles.', 'Phases are a description, not a timetable.', 'Halving-cycle theories rest on few data points.'],
    ),
    lesson(
      MC,
      'psychology',
      {
        title: 'Crowd psychology and biases',
        summary: 'The mental traps that markets exploit.',
        level: 'advanced',
        minutes: 5,
        terms: ['fomo', 'fud', 'confirmation-bias', 'dyor'],
      },
      [
        p('Prices are driven by people, and people have predictable biases:'),
        list(
          '**FOMO:** buying because others seem to be profiting.',
          '**Herd behaviour:** assuming that if many people believe something, it must be true.',
          '**Confirmation bias:** seeking information that supports what you already believe.',
          '**Loss aversion:** feeling losses more strongly than gains, which can lead to holding losing positions out of hope.',
          '**Recency bias:** expecting the recent trend to continue forever.',
          '**Overconfidence:** mistaking luck in a rising market for skill.',
        ),
        analogy('Markets are like a crowded room where everyone is watching everyone else. Panic and excitement spread faster than facts.'),
        info('A healthy learning habit: write down *why* you believe something before you act, and what evidence would change your mind.'),
        example('Social media hype', 'Coordinated "pump and dump" groups hype small tokens, then sell to the latecomers who buy in. The people promoting loudly are often the ones selling.'),
        checkpoint(
          q('mc-l3-c', 'Seeking only news that supports what you already believe is called:', ['Loss aversion', 'Confirmation bias', 'Diversification', 'Arbitrage'], 1, 'Confirmation bias filters out evidence that challenges our existing view.'),
        ),
      ],
      ['Biases like FOMO, herding and confirmation bias drive markets.', 'Writing down your reasoning reduces impulsive decisions.', 'Loud promoters may be selling to you.'],
    ),
  ],
  quiz: [
    q('mc-q1', 'Which factor increases crypto volatility?', ['Leverage', 'Bank holidays', 'Fixed exchange rates', 'Paper money'], 0, 'Borrowed money amplifies moves and causes cascading liquidations.'),
    q('mc-q2', 'A bear market describes:', ['A period of falling prices and pessimism', 'A new blockchain', 'A stablecoin', 'A mining pool'], 0, 'Bear markets are extended declines with negative sentiment.'),
    q('mc-q3', 'What is a liquidation in leveraged trading?', ['A gift', 'A forced closing of a borrowed position when losses exceed collateral', 'A mining reward', 'A token unlock'], 1, 'When collateral is insufficient, positions are closed automatically.'),
    q('mc-q4', 'Can anyone reliably predict short-term crypto prices?', ['Yes, with indicators', 'Yes, influencers can', 'No', 'Only on weekends'], 2, 'No method reliably predicts short-term prices.'),
    q('mc-q5', 'A "pump and dump" involves:', ['Long-term research', 'Hyping an asset then selling to latecomers', 'Mining with water cooling', 'A hard fork'], 1, 'Promoters inflate prices with hype and sell to those who buy late.'),
    q('mc-q6', 'Recency bias is the tendency to:', ['Ignore recent events', 'Expect recent trends to continue', 'Prefer old coins', 'Avoid all risk'], 1, 'People often assume what just happened will keep happening.'),
  ],
};
