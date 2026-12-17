import type { LearningPath } from '@/types';
import { analogy, checkpoint, diagram, example, h, info, lesson, list, p, q, warn } from '../helpers';

const F = 'fundamentals';
export const fundamentals: LearningPath = {
  id: F,
  title: 'Cryptocurrency Fundamentals',
  tagline: 'What crypto is, and why it exists',
  description:
    'Start here. Understand what money does, what makes cryptocurrency different from the money in your bank account, and what it can and cannot do.',
  level: 'beginner',
  icon: 'coins',
  color: '#5B6CFF',
  lessons: [
    lesson(
      F,
      'what-is-money',
      {
        title: 'What money actually does',
        summary: 'Before crypto makes sense, money needs to make sense.',
        level: 'beginner',
        minutes: 4,
        terms: ['fiat', 'cryptocurrency', 'ledger'],
      },
      [
        p('Money is a tool that lets strangers trade without trusting each other personally. Economists usually describe three jobs that money does:'),
        list(
          '**Medium of exchange:** people accept it in return for goods and services.',
          '**Unit of account:** it gives us a common way to measure prices ("this coffee costs 3").',
          '**Store of value:** it keeps some of its buying power over time, so you can save it.',
        ),
        p('Most money today is **fiat money**: currency issued by a government, like the US dollar or the Indonesian rupiah. It is not backed by gold. People accept it because the law requires it for taxes and debts, and because everyone else accepts it.'),
        h('Money is mostly records'),
        p('Most of your money is not paper. It is a number in your bank\'s database, called a **ledger**. When you pay by card, nothing physical moves: banks update their ledgers to subtract from your account and add to the shop\'s. You trust the bank to keep that record honest and available.'),
        analogy('Think of a ledger as a shared notebook that records who owns what. With normal money, banks hold the notebook. With cryptocurrency, thousands of computers each hold a copy and agree on every change.'),
        example('A simple bank transfer', 'When Sara sends 50 to her brother, her bank checks she has enough, subtracts 50 from her record and asks his bank to add 50 to his. Two companies, two ledgers, and both must be trusted to get it right.'),
        checkpoint(
          q('fund-l1-c', 'When you pay by card, what mainly changes?', ['Physical cash moves between banks', 'Numbers in banks\' ledgers are updated', 'Gold is transferred', 'A new coin is printed'], 1, 'Card payments update records (ledgers). No physical money moves at that moment.'),
        ),
      ],
      ['Money is a tool for trading with strangers: exchange, accounting and saving.', 'Most modern money is fiat, issued by governments.', 'Most money is really entries in ledgers kept by banks.'],
    ),
    lesson(
      F,
      'what-is-crypto',
      {
        title: 'What is a cryptocurrency?',
        summary: 'Digital money whose ledger is kept by a network instead of a bank.',
        level: 'beginner',
        minutes: 5,
        terms: ['cryptocurrency', 'blockchain', 'decentralization', 'node'],
      },
      [
        p('A **cryptocurrency** is a digital asset whose ownership records are kept on a shared ledger run by a network of computers, called **nodes**, instead of a single company. Cryptography (the maths of codes and signatures) proves who is allowed to move which coins.'),
        diagram('central-vs-decentral', 'A bank keeps one master ledger. A crypto network keeps many matching copies.'),
        h('The problem crypto solved'),
        p('Copying a digital file is free, so how do you stop someone spending the same digital coin twice? Before 2009 the answer was always "a trusted company keeps the records". Bitcoin was the first system to solve this **double-spending problem** without a central company, by having a network agree on one public history of transactions.'),
        h('What makes it different'),
        list(
          '**No central operator** can freeze or reverse a transaction on its own.',
          '**Open access:** anyone with an internet connection can use the network.',
          '**Transparent:** on most networks, every transaction is publicly visible.',
          '**Programmable:** some networks, like Ethereum, run small programs called smart contracts.',
        ),
        p('These features come with real trade-offs. If you send coins to the wrong address or lose your keys, there is usually no customer service that can undo it. Prices can swing sharply. And "decentralized" is a spectrum, not a yes-or-no label.'),
        example('Bitcoin, 2009', 'The Bitcoin network started on 3 January 2009 when its pseudonymous creator, Satoshi Nakamoto, mined the first block, known as the genesis block.'),
        warn('A cryptocurrency is not automatically a good investment, a scam, or a currency in the everyday sense. Understanding how it works comes first.'),
        checkpoint(
          q('fund-l2-c', 'What problem did Bitcoin solve without needing a trusted company?', ['Making payments free', 'Double spending', 'Inflation everywhere', 'Identity theft'], 1, 'Bitcoin\'s key breakthrough was preventing the same digital coin from being spent twice, using a shared public history instead of a central record-keeper.'),
        ),
      ],
      ['A cryptocurrency is a digital asset recorded on a ledger kept by a network.', 'Bitcoin solved double spending without a central authority.', 'Benefits come with trade-offs: irreversibility, volatility and personal responsibility.'],
    ),
    lesson(
      F,
      'uses-and-limits',
      {
        title: 'What crypto can and cannot do',
        summary: 'A balanced look at real uses and real limitations.',
        level: 'beginner',
        minutes: 5,
        terms: ['stablecoin', 'volatility', 'smart-contract'],
      },
      [
        p('Crypto is sometimes described as either a revolution or a fraud. Both labels skip the details. Here is a balanced view.'),
        h('Real uses today'),
        list(
          '**Cross-border transfers:** sending value internationally, sometimes faster than bank wires, especially with stablecoins.',
          '**Censorship resistance:** people facing capital controls or frozen accounts have used crypto to hold and move value.',
          '**Programmable finance (DeFi):** lending and exchange services run by smart contracts.',
          '**Digital ownership:** tokens that prove ownership of a digital item or membership.',
        ),
        h('Real limitations'),
        list(
          '**Volatility:** prices of most cryptocurrencies can rise or fall by large amounts in days.',
          '**Irreversibility:** mistakes and thefts are usually permanent.',
          '**Scalability:** popular networks can become slow or expensive when busy.',
          '**Regulation:** rules differ by country and keep changing.',
          '**Scams:** the open, fast-moving nature of crypto attracts fraud.',
        ),
        example('El Salvador', 'In September 2021 El Salvador made Bitcoin legal tender. Adoption for everyday payments stayed low, and in early 2025 the country changed the law so businesses were no longer required to accept it. A clear case of a big idea meeting real-world limits.'),
        info('A useful habit: for any crypto project, ask "what problem does this solve, and is a blockchain actually needed to solve it?"'),
        checkpoint(
          q('fund-l3-c', 'Which is a real limitation of most cryptocurrencies?', ['They cannot be sent abroad', 'Transactions are usually irreversible', 'They only work in one country', 'They require a bank account'], 1, 'On most networks, a confirmed transaction cannot be reversed by anyone, including for honest mistakes.'),
        ),
      ],
      ['Crypto has genuine uses: transfers, censorship resistance, DeFi, digital ownership.', 'It also has genuine limits: volatility, irreversibility, scaling, regulation and scams.', 'Always ask whether a blockchain is truly needed.'],
    ),
  ],
  quiz: [
    q('fund-q1', 'Which is NOT one of the three classic functions of money?', ['Medium of exchange', 'Unit of account', 'Store of value', 'Guaranteed profit'], 3, 'Money is for exchange, accounting and saving. No form of money guarantees profit.'),
    q('fund-q2', 'What is fiat money?', ['Money backed by Bitcoin', 'Government-issued currency not backed by a commodity', 'Any digital currency', 'Gold coins'], 1, 'Fiat money is issued by governments and is not backed by gold or another commodity.'),
    q('fund-q3', 'Who keeps the ledger for a cryptocurrency like Bitcoin?', ['One central bank', 'A single company', 'A network of nodes that each hold a copy', 'The wallet app you use'], 2, 'Thousands of independent nodes keep and verify copies of the ledger.'),
    q('fund-q4', 'When did the Bitcoin network start?', ['January 2009', 'June 2015', 'October 2001', 'March 2013'], 0, 'The genesis block was mined on 3 January 2009.'),
    q('fund-q5', 'You send crypto to the wrong address. What usually happens?', ['Your bank reverses it', 'The network refunds you after 24 hours', 'It is usually lost unless the receiver returns it', 'The wallet app cancels it'], 2, 'Confirmed transactions are generally irreversible. Only the receiver could send it back.'),
    q('fund-q6', 'What is a good first question about any crypto project?', ['How fast will the price rise?', 'Which celebrity supports it?', 'What problem does it solve, and does it need a blockchain?', 'How many people are talking about it?'], 2, 'Focusing on the problem and whether a blockchain is necessary helps separate substance from hype.'),
  ],
};

const B = 'blockchain';
export const blockchain: LearningPath = {
  id: B,
  title: 'Blockchain Technology',
  tagline: 'How a chain of blocks keeps everyone honest',
  description:
    'Learn how blocks, hashes and consensus combine to create a shared record that is very hard to change, and where blockchains are and are not useful.',
  level: 'beginner',
  icon: 'blocks',
  color: '#14B8A6',
  lessons: [
    lesson(
      B,
      'hashes',
      {
        title: 'Hashes: digital fingerprints',
        summary: 'The simple idea that makes tampering obvious.',
        level: 'beginner',
        minutes: 4,
        terms: ['hash', 'sha-256'],
      },
      [
        p('A **hash function** takes any input, like a sentence or a whole file, and produces a fixed-length string of characters called a **hash**. Bitcoin uses a function called **SHA-256**, which always outputs 64 hexadecimal characters.'),
        p('Good hash functions have three properties that matter for blockchains:'),
        list(
          '**Deterministic:** the same input always gives the same hash.',
          '**Avalanche effect:** changing even one letter gives a completely different hash.',
          '**One-way:** you cannot work backwards from a hash to the original input, and you cannot practically find two inputs with the same hash.',
        ),
        example('One letter, totally different', 'The SHA-256 hash of "hello" starts with 2cf24dba… while the hash of "Hello" starts with 185f8db3…. A single capital letter changes everything.'),
        analogy('A hash is like a fingerprint for data. It is tiny compared with the person, it identifies them reliably, and you cannot rebuild the person from the fingerprint.'),
        info('Try it yourself in the Chain of Blocks simulation: edit a block and watch its hash change instantly.'),
        checkpoint(
          q('bc-l1-c', 'What happens to a SHA-256 hash if you change one character of the input?', ['Nothing changes', 'Only the last character changes', 'It becomes completely different', 'It gets longer'], 2, 'This is the avalanche effect: any change produces an unrecognisably different hash.'),
        ),
      ],
      ['A hash is a fixed-length fingerprint of data.', 'Tiny input changes produce completely different hashes.', 'Hashes cannot be reversed to reveal the input.'],
    ),
    lesson(
      B,
      'blocks-chained',
      {
        title: 'How blocks are chained together',
        summary: 'Why changing old records breaks the chain.',
        level: 'beginner',
        minutes: 5,
        terms: ['block', 'blockchain', 'hash', 'immutability'],
      },
      [
        p('A **block** is a batch of transactions plus a small header. The header includes the **hash of the previous block**. That single field is what turns separate blocks into a chain.'),
        diagram('chain', 'Each block stores the previous block\'s hash, linking them in order.'),
        p('Suppose someone edits a transaction in block 100. Block 100\'s hash changes. But block 101 stored the *old* hash of block 100, so the link no longer matches. To hide the edit, the attacker would have to redo block 101, 102, 103 and every block after it, faster than the whole honest network adds new ones.'),
        p('This is why people call blockchains **immutable**. Strictly, they are *tamper-evident and very expensive to change*. The older a block is, the more work it would take to rewrite it.'),
        example('Confirmations', 'Exchanges often wait for several "confirmations" (new blocks built on top of yours) before treating a Bitcoin deposit as final. Each extra block makes reversing it dramatically harder.'),
        analogy('Imagine a stack of glass plates, each engraved with a summary of the plate below it. Swapping a plate near the bottom means re-engraving every plate above it, while others keep adding new plates on top.'),
        checkpoint(
          q('bc-l2-c', 'What does each block header contain that links the chain?', ['The owner\'s name', 'The previous block\'s hash', 'The current price', 'A password'], 1, 'Storing the previous block\'s hash is what links blocks in order and makes edits detectable.'),
        ),
      ],
      ['Each block contains the hash of the previous block.', 'Editing an old block breaks every link after it.', 'Older blocks are harder to change, which is why confirmations matter.'],
    ),
    lesson(
      B,
      'consensus-and-uses',
      {
        title: 'Consensus and where blockchains fit',
        summary: 'How strangers agree, and when a blockchain is the wrong tool.',
        level: 'intermediate',
        minutes: 6,
        terms: ['consensus', 'proof-of-work', 'proof-of-stake', 'node', 'fork'],
      },
      [
        p('Thousands of nodes keep copies of the ledger. **Consensus** is the set of rules that lets them agree on one version of history, even if some participants are dishonest or offline.'),
        p('Two main approaches are used today:'),
        list(
          '**Proof of Work (PoW):** miners compete to solve a costly puzzle. The winner proposes the next block. Used by Bitcoin.',
          '**Proof of Stake (PoS):** validators lock up coins as collateral. They are chosen to propose blocks and lose part of their stake if they cheat. Used by Ethereum since September 2022.',
        ),
        diagram('pow-vs-pos', 'PoW spends energy to earn the right to add a block. PoS puts locked collateral at risk.'),
        p('Both make attacks expensive: an attacker would need most of the network\'s computing power (PoW) or a very large share of the staked coins (PoS).'),
        h('When is a blockchain useful?'),
        p('Blockchains are slow and costly compared with a normal database, because every node repeats the work. They make sense when several parties who do not fully trust each other need one shared record, and nobody should be in sole control. If one trusted organisation can simply run a database, a database is usually better.'),
        example('Supply-chain hype', 'Many companies announced "blockchain" supply-chain projects in 2017–2019. A lot were quietly shut down, partly because the data entering the chain still depended on trusting whoever typed it in.'),
        checkpoint(
          q('bc-l3-c', 'In Proof of Stake, what discourages validators from cheating?', ['They must solve puzzles', 'They can lose part of their locked stake', 'They pay a monthly fee', 'Their names are published'], 1, 'Validators put collateral at risk. Provable cheating can be punished by "slashing" part of the stake.'),
        ),
      ],
      ['Consensus lets independent nodes agree on one history.', 'PoW uses computing work; PoS uses staked collateral.', 'A blockchain is useful when parties need a shared record without a single controller.'],
    ),
  ],
  quiz: [
    q('bc-q1', 'Which hash function does Bitcoin use for mining?', ['MD5', 'SHA-256', 'AES', 'RSA'], 1, 'Bitcoin mining uses SHA-256 (applied twice).'),
    q('bc-q2', 'Why is it hard to change an old block?', ['It is password protected', 'Every later block would need to be redone', 'Blocks are stored on paper', 'Only governments can edit blocks'], 1, 'Changing a block changes its hash, breaking all later links that must then be recomputed.'),
    q('bc-q3', 'What is a "confirmation"?', ['An email from the network', 'A new block added on top of the block with your transaction', 'A bank approval', 'A password reset'], 1, 'Each block added after yours counts as one more confirmation.'),
    q('bc-q4', 'What is the job of consensus?', ['Set prices', 'Let nodes agree on one version of the ledger', 'Create user accounts', 'Encrypt messages'], 1, 'Consensus rules allow a decentralized network to agree on a single transaction history.'),
    q('bc-q5', 'Ethereum switched from Proof of Work to Proof of Stake in:', ['2015', '2018', '2022', '2024'], 2, 'The Merge happened on 15 September 2022.'),
    q('bc-q6', 'When is a normal database usually better than a blockchain?', ['When one trusted organisation controls the data', 'When many rivals share data', 'When no one should be in charge', 'Never'], 0, 'If a single trusted party can run it, a normal database is faster and cheaper.'),
  ],
};

const BT = 'bitcoin';
export const bitcoin: LearningPath = {
  id: BT,
  title: 'Bitcoin Fundamentals',
  tagline: 'The first cryptocurrency, explained clearly',
  description: 'The origin, rules and design of Bitcoin: fixed supply, halvings, transactions and why it matters as the first working decentralized money.',
  level: 'beginner',
  icon: 'bitcoin',
  color: '#F59E0B',
  lessons: [
    lesson(
      BT,
      'origins',
      {
        title: 'Origins: the white paper',
        summary: 'Satoshi Nakamoto, 2008, and a nine-page idea.',
        level: 'beginner',
        minutes: 4,
        terms: ['bitcoin', 'satoshi', 'genesis-block', 'white-paper'],
      },
      [
        p('On 31 October 2008, someone using the name **Satoshi Nakamoto** published a short paper titled *"Bitcoin: A Peer-to-Peer Electronic Cash System."* It described how people could pay each other online without a bank in the middle.'),
        p('The timing mattered. The 2008 financial crisis had shaken trust in banks. The genesis block, mined on 3 January 2009, contains a newspaper headline from that day about a bank bailout, widely read as a comment on the financial system.'),
        p('Satoshi stopped communicating publicly around 2011. Their real identity is still unknown. Bitcoin kept running because it never depended on its creator: the rules live in open-source software run by thousands of independent people.'),
        example('The pizza', 'On 22 May 2010, programmer Laszlo Hanyecz paid 10,000 BTC for two pizzas, one of the first known purchases of real goods with Bitcoin. The date is now celebrated as "Bitcoin Pizza Day".'),
        info('The smallest unit of bitcoin is one **satoshi**: 0.00000001 BTC. You never need to buy a "whole" bitcoin.'),
        checkpoint(
          q('btc-l1-c', 'What did the Bitcoin white paper describe?', ['A new bank', 'Peer-to-peer electronic cash without a trusted middleman', 'A stock exchange', 'A video game currency'], 1, 'The paper\'s title says it: a peer-to-peer electronic cash system.'),
        ),
      ],
      ['Bitcoin was described in a 2008 white paper by Satoshi Nakamoto.', 'The network launched in January 2009.', '1 BTC = 100,000,000 satoshis.'],
    ),
    lesson(
      BT,
      'supply-halving',
      {
        title: 'Fixed supply and halvings',
        summary: 'Why there will never be more than 21 million bitcoin.',
        level: 'beginner',
        minutes: 5,
        terms: ['halving', 'block-reward', 'max-supply', 'mining'],
      },
      [
        p('New bitcoin are created only as a **block reward** paid to the miner who adds a block. Bitcoin\'s rules cap total supply at just under **21 million** coins.'),
        p('To reach that cap gradually, the block reward is cut in half every **210,000 blocks**, roughly every four years. This event is called the **halving**.'),
        diagram('halving', 'The block reward halves about every four years, so new supply shrinks over time.'),
        list(
          '2009: 50 BTC per block',
          'November 2012: 25 BTC',
          'July 2016: 12.5 BTC',
          'May 2020: 6.25 BTC',
          'April 2024: 3.125 BTC',
        ),
        p('Halvings will continue until about the year 2140, when the reward becomes too small to divide further. After that, miners would be paid only by transaction fees.'),
        p('Blocks arrive on average every **10 minutes**. If miners join and blocks come faster, the network raises the puzzle difficulty every 2,016 blocks (about two weeks) to bring the pace back.'),
        example('The 2024 halving', 'On 20 April 2024, at block 840,000, the reward dropped from 6.25 to 3.125 BTC. Miners\' income per block halved overnight, and some less efficient mining machines stopped being profitable to run.'),
        warn('A predictable supply schedule does not make the price predictable. Price depends on demand, which nobody can schedule.'),
        checkpoint(
          q('btc-l2-c', 'How often does the Bitcoin halving occur?', ['Every year', 'Every 210,000 blocks, about four years', 'Every 21 million blocks', 'When the price drops'], 1, 'The reward halves every 210,000 blocks, which is roughly four years at 10 minutes per block.'),
        ),
      ],
      ['Bitcoin supply is capped at about 21 million.', 'The block reward halves every 210,000 blocks.', 'Difficulty adjusts every 2,016 blocks to keep ~10-minute blocks.'],
    ),
    lesson(
      BT,
      'transactions',
      {
        title: 'How a Bitcoin transaction works',
        summary: 'From tapping "send" to permanent record.',
        level: 'intermediate',
        minutes: 6,
        terms: ['transaction', 'mempool', 'utxo', 'transaction-fee', 'confirmation', 'lightning-network'],
      },
      [
        diagram('tx-lifecycle', 'Create → sign → broadcast → mempool → block → confirmations.'),
        list(
          '**Create:** your wallet builds a message: "send this amount to this address".',
          '**Sign:** it signs the message with your private key, proving you own the coins without revealing the key.',
          '**Broadcast:** the signed transaction is sent to nodes, which check the signature and that the coins are unspent.',
          '**Mempool:** valid transactions wait in a waiting area called the mempool.',
          '**Block:** a miner includes it in a block, usually favouring transactions that pay higher fees.',
          '**Confirmations:** each later block adds security. Many services treat 6 confirmations (about an hour) as final.',
        ),
        h('Coins as unspent outputs'),
        p('Bitcoin does not store account balances. It tracks **UTXOs** (unspent transaction outputs): chunks of bitcoin like individual banknotes. To pay 0.3 BTC with a 0.5 BTC "note", your wallet spends the whole 0.5, sends 0.3 to the receiver and 0.2 back to you as **change**, minus a small fee.'),
        example('Busy network, higher fees', 'When many people transact at once, block space is scarce and fees rise. In busy periods, low-fee transactions can wait hours. Layer-2 systems like the Lightning Network were built to make small payments faster and cheaper.'),
        checkpoint(
          q('btc-l3-c', 'Where does a valid transaction wait before being added to a block?', ['The wallet', 'The mempool', 'The bank', 'The halving pool'], 1, 'The mempool is where unconfirmed transactions wait for a miner to include them.'),
        ),
      ],
      ['Transactions are signed with a private key and verified by nodes.', 'Unconfirmed transactions wait in the mempool.', 'Bitcoin tracks unspent outputs (UTXOs), with change returned to you.'],
    ),
  ],
  quiz: [
    q('btc-q1', 'Who created Bitcoin?', ['Vitalik Buterin', 'A pseudonymous person or group called Satoshi Nakamoto', 'A US bank', 'The IMF'], 1, 'Bitcoin was created by Satoshi Nakamoto, whose identity is unknown.'),
    q('btc-q2', 'What is the maximum supply of bitcoin?', ['1 million', 'About 21 million', '100 million', 'Unlimited'], 1, 'Bitcoin\'s rules cap supply just under 21 million BTC.'),
    q('btc-q3', 'How many satoshis are in one bitcoin?', ['1,000', '1,000,000', '100,000,000', '21,000,000'], 2, 'One bitcoin equals 100 million satoshis.'),
    q('btc-q4', 'What was the block reward after the April 2024 halving?', ['50 BTC', '12.5 BTC', '6.25 BTC', '3.125 BTC'], 3, 'The 2024 halving cut the reward from 6.25 to 3.125 BTC.'),
    q('btc-q5', 'What is the average target time between Bitcoin blocks?', ['10 seconds', '1 minute', '10 minutes', '1 hour'], 2, 'Difficulty adjusts so that blocks arrive about every 10 minutes on average.'),
    q('btc-q6', 'You pay 0.3 BTC using a 0.5 BTC UTXO. What happens to the rest?', ['It is lost', 'It goes to the miner', 'It returns to you as change, minus the fee', 'It stays locked forever'], 2, 'The leftover becomes a new UTXO sent back to your own address, after the fee.'),
  ],
};
