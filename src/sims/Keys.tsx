import { useState } from 'react';
import { Eye, EyeOff, KeyRound, ShieldCheck, ShieldX } from 'lucide-react';
import { sha256 } from '@/lib/sha256';
import { Button, Card, cx } from '@/components/ui';
import type { SimProps } from './types';

/**
 * Toy RSA with tiny textbook primes (p = 61, q = 53). Real blockchains use elliptic-curve
 * signatures (ECDSA / Schnorr) with 256-bit keys, but the idea is the same:
 * sign with the private key, verify with the public key.
 */
const N = 3233n;
const E = 17n; // public exponent
const D = 2753n; // private exponent

function modPow(base: bigint, exp: bigint, mod: bigint): bigint {
  let result = 1n;
  let b = base % mod;
  let e = exp;
  while (e > 0n) {
    if (e & 1n) result = (result * b) % mod;
    b = (b * b) % mod;
    e >>= 1n;
  }
  return result;
}

/** Message "fingerprint" reduced into the toy key's range. */
export const digest = (msg: string) => BigInt(parseInt(sha256(msg).slice(0, 8), 16)) % N;
export const sign = (msg: string) => modPow(digest(msg), D, N);
export const verify = (msg: string, sig: bigint) => modPow(sig, E, N) === digest(msg);

export default function Keys({ onExplored }: SimProps) {
  const [original, setOriginal] = useState('Alice pays Bob 5 coins');
  const [message, setMessage] = useState('Alice pays Bob 5 coins');
  const [signature, setSignature] = useState<bigint | null>(null);
  const [forged, setForged] = useState(false);
  const [checked, setChecked] = useState<boolean | null>(null);
  const [reveal, setReveal] = useState(false);
  const [sawFail, setSawFail] = useState(false);
  const [sawPass, setSawPass] = useState(false);

  const doSign = () => {
    setSignature(sign(message));
    setOriginal(message);
    setForged(false);
    setChecked(null);
  };
  const doVerify = () => {
    if (signature === null) return;
    const ok = verify(message, signature);
    setChecked(ok);
    const pass = sawPass || ok;
    const fail = sawFail || !ok;
    setSawPass(pass);
    setSawFail(fail);
    if (pass && fail) onExplored();
  };
  const tamper = () => {
    setMessage(original.replace(/\d+/, (n) => `${n}00`) === original ? `${original}!` : original.replace(/\d+/, (n) => `${n}00`));
    setChecked(null);
  };
  const forge = () => {
    // An attacker without the private key can only guess a signature.
    let guess = BigInt(Math.floor(Math.random() * 3232) + 1);
    while (verify(message, guess)) guess = (guess % 3232n) + 1n; // the 1-in-3233 lucky guess only exists because the toy key is tiny
    setSignature(guess);
    setForged(true);
    setChecked(null);
  };

  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        <Card className="border-warn p-3">
          <div className="flex items-center gap-1.5 text-sm font-bold text-warn">
            <KeyRound className="size-4" /> Private key
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="hash text-sm font-semibold">{reveal ? `d = ${D}` : 'd = ••••'}</span>
            <button type="button" onClick={() => setReveal((r) => !r)} aria-label={reveal ? 'Hide private key' : 'Show private key'} className="text-muted">
              {reveal ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
          <div className="mt-1 text-[0.7rem] text-muted">Only Alice knows this</div>
        </Card>
        <Card className="border-primary p-3">
          <div className="flex items-center gap-1.5 text-sm font-bold text-primary">
            <KeyRound className="size-4" /> Public key
          </div>
          <div className="hash mt-1 text-sm font-semibold">
            <div>n = {N.toString()}</div>
            <div>e = {E.toString()}</div>
          </div>
          <div className="mt-1 text-[0.7rem] text-muted">Everyone can see this</div>
        </Card>
      </div>

      <label className="mt-4 block text-xs font-semibold text-muted" htmlFor="msg">
        Message
      </label>
      <input
        id="msg"
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          setChecked(null);
        }}
        className="mt-1 h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm outline-none focus:border-primary"
      />
      <div className="mt-1 text-[0.7rem] text-muted">
        Fingerprint (hash reduced to the toy key size): <span className="hash">{digest(message).toString()}</span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <Button onClick={doSign}>1. Sign with private key</Button>
        <Button variant="secondary" disabled={signature === null} onClick={doVerify}>
          2. Verify with public key
        </Button>
      </div>

      {signature !== null && (
        <Card className="mt-3 p-3">
          <div className="text-xs font-semibold text-muted">{forged ? 'Guessed signature (attacker has no private key)' : `Signature for "${original}"`}</div>
          <div className="hash text-lg font-bold">{signature.toString()}</div>
        </Card>
      )}

      {checked !== null && (
        <div className={cx('animate-fade-up mt-3 flex gap-3 rounded-xl p-3', checked ? 'bg-good-soft' : 'bg-bad-soft')} role="status">
          {checked ? <ShieldCheck className="size-6 shrink-0 text-good" /> : <ShieldX className="size-6 shrink-0 text-bad" />}
          <div className="text-sm">
            <div className={cx('font-bold', checked ? 'text-good' : 'text-bad')}>{checked ? 'Valid signature' : 'Invalid signature'}</div>
            {checked
              ? 'The public key confirms this exact message was signed with the matching private key.'
              : forged
                ? 'Without the private key, a guessed signature fails. On a real network the transaction would be rejected.'
                : 'The message changed after signing, so its fingerprint no longer matches the signature. Nodes would reject it.'}
          </div>
        </div>
      )}

      <div className="mt-3 grid grid-cols-2 gap-2">
        <Button variant="secondary" disabled={signature === null} onClick={tamper}>
          Tamper with message
        </Button>
        <Button variant="secondary" onClick={forge}>
          Try to forge
        </Button>
      </div>
      <p className="mt-4 text-xs text-muted">
        This is toy RSA with tiny numbers so you can see the maths. Bitcoin and Ethereum use elliptic-curve signatures with 256-bit private keys, which are
        practically impossible to guess.
      </p>
    </div>
  );
}
