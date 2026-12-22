"use client";

import Link from "next/link";

import { useEffect, useState } from "react";

type PaymentMethod = "bank" | "card" | "ussd";
type PaymentView = "select" | "bank" | "ussd" | "confirming" | "funded";

const PROJECT_TITLE = "Household water use survey";
const ENUMERATOR_PAY = 100_000;
const SERVICE_FEE = 10_000;
const CARD_FEE = 1_750;

function formatNaira(amount: number) {
  return `N${amount.toLocaleString("en-NG")}`;
}

function Icon({ children, size = 18 }: { children: React.ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard?.writeText(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  return (
    <button type="button" onClick={copy} className="h-8 rounded-lg border border-[#000080] px-3 text-xs font-bold text-[#000080]">
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function PaymentSummary({ card = false }: { card?: boolean }) {
  const total = ENUMERATOR_PAY + SERVICE_FEE + (card ? CARD_FEE : 0);
  return (
    <aside className="flex flex-col gap-4">
      <div className="rounded-xl border border-[#dfe3e8] bg-white p-5">
        <h2 className="m-0 text-base font-extrabold text-[#242424]">Payment summary</h2>
        <div className="mt-3 flex flex-col gap-3 text-xs leading-4 text-[#575757]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div>Enumerator pay</div>
              <div className="mt-1 text-[11px]">5 enumerators × ₦20,000 each</div>
            </div>
            <strong className="text-[#242424]">{formatNaira(ENUMERATOR_PAY)}</strong>
          </div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <div>Service fee (10%)</div>
              <div className="mt-1 text-[11px]">Covers ID checks, matching, support, and payments</div>
            </div>
            <strong className="text-[#242424]">{formatNaira(SERVICE_FEE)}</strong>
          </div>
          {card ? (
            <div className="flex items-start justify-between gap-4">
              <div>
                <div>Payment processing</div>
                <div className="mt-1 text-[11px]">Card fee at 1.5% + ₦100</div>
              </div>
              <strong className="text-[#242424]">{formatNaira(CARD_FEE)}</strong>
            </div>
          ) : (
            <div className="flex items-start justify-between gap-4">
              <div>
                <div>Payment processing</div>
                <div className="mt-1 text-[11px]">Free via bank transfer</div>
              </div>
              <strong className="text-[#242424]">N0</strong>
            </div>
          )}
          <div className="mt-1 flex items-center justify-between border-t border-[#e7e7ef] pt-4">
            <strong className="text-sm text-[#242424]">Total</strong>
            <strong className="text-[22px] text-[#242424]">₦{total.toLocaleString("en-NG")}</strong>
          </div>
        </div>
      </div>
      <label className="flex items-start gap-2 text-xs leading-4 text-[#575757]">
        <input type="checkbox" defaultChecked className="mt-0.5 size-4 accent-[#000080]" />
        <span>I agree to the funding cancellation and refund terms.</span>
      </label>
    </aside>
  );
}

function MethodChoice({
  method,
  selected,
  onChange,
}: {
  method: PaymentMethod;
  selected: boolean;
  onChange: (method: PaymentMethod) => void;
}) {
  const content = {
    bank: {
      title: "Bank transfer",
      detail: "Pay from any Nigerian bank app. No card fee.",
      badge: "Best for large amounts",
      icon: (
        <path d="M4 10h16M6 10v7m4-7v7m4-7v7m4-7v7M3 21h18M12 3l8 5H4l8-5Z" />
      ),
    },
    card: {
      title: "Card",
      detail: "Visa, Mastercard, or Verve. 1.5% + ₦100 fee applies.",
      badge: "",
      icon: <path d="M3 5h18v14H3V5Zm0 4h18M7 15h4" />,
    },
    ussd: {
      title: "USSD",
      detail: "Dial a bank code from your phone. Bank charges may apply.",
      badge: "",
      icon: <path d="M7 2h10v20H7V2Zm3 3h4m-4 14h4" />,
    },
  }[method];

  return (
    <button
      type="button"
      onClick={() => onChange(method)}
      className={`flex min-h-[68px] w-full items-center gap-3 rounded-xl border px-4 text-left ${
        selected ? "border-[#000080] ring-1 ring-[#000080] bg-[#fafaff]" : "border-[#dfe3e8] bg-white"
      }`}
    >
      <span className={`grid size-5 place-items-center rounded-full border ${selected ? "border-[#000080] bg-[#000080]" : "border-[#b7b7b7]"}`}>
        {selected ? <span className="size-2 rounded-full bg-white" /> : null}
      </span>
      <span className={`grid size-8 place-items-center rounded-full ${selected ? "text-[#000080]" : "text-[#575757]"}`}>
        <Icon size={20}>{content.icon}</Icon>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold text-[#242424]">{content.title}</span>
        <span className="mt-0.5 block text-[11px] text-[#575757]">{content.detail}</span>
      </span>
      {content.badge ? <span className="rounded-md bg-[#dff4e8] px-2 py-1 text-[10px] font-bold text-[#1b6a40]">{content.badge}</span> : null}
    </button>
  );
}

export function FundProjectScreen({ id, email }: { id: string; email: string }) {
  const [method, setMethod] = useState<PaymentMethod>("bank");
  const [view, setView] = useState<PaymentView>("select");
  const [cardModal, setCardModal] = useState(false);
  const [cardFailed, setCardFailed] = useState(false);
  const [cardAttempted, setCardAttempted] = useState(false);
  const [seconds, setSeconds] = useState(10 * 60 + 41);

  useEffect(() => {
    if (view !== "bank" || seconds <= 0) return;
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [view, seconds]);

  useEffect(() => {
    if (view !== "confirming") return;
    const timer = window.setTimeout(() => setView("funded"), 2600);
    return () => window.clearTimeout(timer);
  }, [view]);

  const backToProject = `/researcher/projects/${id}/applicants`;
  const countdown = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  function pay() {
    if (method === "bank") setView("bank");
    if (method === "ussd") setView("ussd");
    if (method === "card") setCardModal(true);
  }

  if (view === "confirming") {
    return (
      <div className="mx-auto mt-16 grid min-h-[330px] w-full max-w-[620px] place-items-center rounded-xl border border-[#dfe3e8] bg-white px-6 text-center">
        <div>
          <span className="mx-auto block size-14 rounded-full border-[6px] border-[#e3e4ee] border-t-[#000080] animate-spin" />
          <h1 className="mt-6 text-xl font-extrabold text-[#242424]">Confirming your payment</h1>
          <p className="mx-auto mt-3 max-w-[430px] text-sm leading-5 text-[#575757]">
            Paystack is confirming your payment. This usually takes a few seconds. Please don&apos;t pay again. Your project will show as funded once it&apos;s confirmed.
          </p>
          <p className="mt-5 text-xs text-[#575757]">{PROJECT_TITLE} <strong className="text-[#000080]">₦{(110000 + (method === "card" ? 1750 : 0)).toLocaleString("en-NG")}</strong></p>
        </div>
      </div>
    );
  }

  if (view === "funded") {
    return (
      <main className="mx-auto w-full max-w-[1040px] pb-16">
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-[#dfe3e8] bg-[#e3f5eb] px-5 py-4">
          <span className="grid size-8 place-items-center rounded-full bg-[#2f9d63] text-white">
            <Icon size={18}><path d="m5 12 4 4L19 6" /></Icon>
          </span>
          <div>
            <strong className="block text-sm text-[#242424]">Payment received. Your project is funded.</strong>
            <span className="mt-0.5 block text-xs text-[#575757]">We&apos;ve notified your 5 enumerators. Fieldwork starts on 24 Nov.</span>
          </div>
        </div>
        <Link href="/researcher/projects" className="inline-flex items-center gap-1 text-xs font-bold text-[#000080]">
          <Icon size={14}><path d="M16 10H4M8 5l-4 5 4 5" /></Icon>
          Back to project
        </Link>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <h1 className="m-0 text-[clamp(24px,6vw,32px)] leading-tight font-extrabold text-[#000080]">{PROJECT_TITLE}</h1>
          <span className="rounded-md bg-[#dff4e8] px-2 py-1 text-[11px] font-bold text-[#1b6a40]">Funded</span>
        </div>
        <p className="mt-1 text-sm text-[#575757]">Kano · Nassarawa and Tarauni LGAs · 24 to 28 Nov</p>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="rounded-xl border border-[#dfe3e8] p-5">
            <h2 className="m-0 text-base font-extrabold">What happens next</h2>
            <dl className="mt-4 grid grid-cols-[minmax(90px,110px)_minmax(0,1fr)] gap-x-3 gap-y-3 text-xs leading-4">
              <dt className="font-bold text-[#000080]">Now</dt><dd className="m-0 text-[#575757]">Add or finish your questionnaire so your team can practise.</dd>
              <dt className="font-bold text-[#000080]">When fieldwork starts</dt><dd className="m-0 text-[#575757]">Responses appear here as they come in, with GPS and photos.</dd>
              <dt className="font-bold text-[#000080]">When fieldwork ends</dt><dd className="m-0 text-[#575757]">Review and approve each enumerator&apos;s work.</dd>
              <dt className="font-bold text-[#000080]">After approval</dt><dd className="m-0 text-[#575757]">Each enumerator is paid directly to their bank account.</dd>
            </dl>
          </div>
          <aside className="rounded-xl border border-[#dfe3e8] p-5">
            <div className="flex items-center justify-between">
              <h2 className="m-0 text-base font-extrabold">Receipt</h2>
              <span className="text-xs text-[#575757]">EC-2026-00142</span>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div className="flex justify-between"><span className="text-[#575757]">Paid on:</span><strong>21 Nov 2026, 10:42</strong></div>
              <div className="flex justify-between"><span className="text-[#575757]">Payment method:</span><strong>{method === "card" ? "Card" : method === "ussd" ? "USSD" : "Bank transfer"}</strong></div>
              <div className="flex justify-between"><span className="text-[#575757]">Enumerator pay:</span><strong>{formatNaira(ENUMERATOR_PAY)}</strong></div>
              <div className="flex justify-between"><span className="text-[#575757]">Service fee:</span><strong>{formatNaira(SERVICE_FEE)}</strong></div>
              <div className="flex justify-between"><span className="text-[#575757]">Processing fee:</span><strong>{method === "card" ? formatNaira(CARD_FEE) : "N0"}</strong></div>
              <div className="mt-3 flex justify-between border-t border-[#e7e7ef] pt-4 text-base"><strong>Total paid:</strong><strong>₦{(110000 + (method === "card" ? 1750 : 0)).toLocaleString("en-NG")}</strong></div>
            </div>
            <button type="button" onClick={() => window.print()} className="mt-5 h-10 w-full rounded-lg border-2 border-[#000080] text-xs font-bold text-[#000080]">Download PDF receipt</button>
          </aside>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button type="button" className="h-10 rounded-lg bg-[#000080] px-5 text-xs font-bold text-white">Add questionnaire</button>
          <button type="button" className="h-10 rounded-lg border-2 border-[#000080] px-5 text-xs font-bold text-[#000080]">Message your team</button>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-[1040px] pb-16">
      <Link href={backToProject} className="inline-flex items-center gap-1 text-xs font-bold text-[#000080]">
        <Icon size={14}><path d="M16 10H4M8 5l-4 5 4 5" /></Icon>
        Back to project
      </Link>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <h1 className="m-0 text-[clamp(24px,6vw,32px)] leading-tight font-extrabold text-[#000080]">Fund your project</h1>
        {view === "bank" || view === "ussd" ? <span className="rounded-md bg-[#fff0b7] px-2 py-1 text-[11px] font-bold text-[#704e00]">Waiting for your payment</span> : <span className="rounded-md bg-[#eef0ff] px-2 py-1 text-[11px] font-bold text-[#000080]">Team selected</span>}
      </div>
      <p className="mt-1 text-sm text-[#575757]">{PROJECT_TITLE} · Kano · 24 to 28 Nov</p>

      {cardFailed && view === "select" ? (
        <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#f2caca] bg-[#fff3f3] px-4 py-3 text-xs text-[#575757]">
          <span className="grid size-5 place-items-center rounded-full bg-[#d32f2f] font-bold text-white">!</span>
          <span><strong className="text-[#242424]">Your card payment didn&apos;t go through.</strong><br />Your bank declined the payment, so no money was taken. Try again, use another card, or pay via bank transfer.</span>
        </div>
      ) : null}

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,620px)_320px]">
        {view === "select" ? (
          <section className="rounded-xl border border-[#dfe3e8] bg-white p-5">
            {cardFailed ? (
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#dfe3e8] p-3 text-xs">
                <span><strong>Team accepted.</strong><br /><span className="text-[#575757]">5 of 5 accepted</span></span>
                <span className="text-[11px] font-bold text-[#1b6a40]">5 of 5 accepted</span>
              </div>
            ) : null}
            <h2 className="m-0 text-base font-extrabold text-[#242424]">{cardFailed ? "How do you want to pay?" : "How do you want to pay?"}</h2>
            <div className="mt-4 flex flex-col gap-3">
              <MethodChoice method="bank" selected={method === "bank"} onChange={setMethod} />
              <MethodChoice method="card" selected={method === "card"} onChange={setMethod} />
              <MethodChoice method="ussd" selected={method === "ussd"} onChange={setMethod} />
            </div>
            <div className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-[#f5f6f8] px-4 py-3 text-xs text-[#575757]">
              <Icon size={14}><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></Icon>
              Payments are processed securely by Paystack. EnumConnect never sees or stores your card details.
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              {cardFailed ? (
                <>
                  <button type="button" onClick={() => setCardModal(true)} className="h-10 rounded-lg bg-[#000080] px-5 text-xs font-bold text-white">Try card again</button>
                  <button type="button" onClick={() => { setMethod("bank"); setView("bank"); }} className="h-10 rounded-lg border-2 border-[#000080] px-5 text-xs font-bold text-[#000080]">Pay via bank transfer</button>
                </>
              ) : (
                <button type="button" onClick={pay} className="h-10 rounded-lg bg-[#000080] px-5 text-xs font-bold text-white">
                  {method === "card" ? `Pay ₦${(111750).toLocaleString("en-NG")}` : "Continue"}
                </button>
              )}
            </div>
            <p className="mt-4 text-xs text-[#575757]">Need an invoice for your department? <button type="button" onClick={() => window.print()} className="font-bold text-[#000080] underline">Download invoice (PDF)</button></p>
          </section>
        ) : view === "bank" ? (
          <section className="rounded-xl border border-[#dfe3e8] bg-white p-5">
            <h2 className="m-0 text-base font-extrabold">Transfer exactly ₦110,000 to this account</h2>
            <p className="mt-2 text-xs text-[#575757]">This account is only for this project. Use it once from any Nigerian bank app.</p>
            <div className="mt-4 rounded-lg bg-[#f5f6f8] p-4">
              <div className="flex items-end justify-between"><span className="text-[11px] text-[#575757]">Bank</span><strong className="text-sm">Wema Bank</strong></div>
              <div className="mt-4 flex items-end justify-between"><span className="text-[11px] text-[#575757]">Account number</span></div>
              <div className="mt-1 flex items-center justify-between"><strong className="text-[24px] text-[#000080]">9876 543 210</strong><CopyButton value="9876543210" /></div>
              <div className="mt-4 flex items-end justify-between"><span className="text-[11px] text-[#575757]">Account name</span><CopyButton value="EnumConnect / Household water survey" /></div>
              <p className="mt-1 text-xs font-bold">EnumConnect / Household water survey</p>
              <div className="mt-4 flex items-end justify-between"><span className="text-[11px] text-[#575757]">Amount</span></div>
              <strong className="mt-1 block text-[24px] text-[#000080]">₦110,000</strong>
            </div>
            <p className="mt-5 text-xs text-[#575757]">This account expires in <strong className="text-[#c62828]">{countdown}</strong></p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => setView("confirming")} className="h-10 rounded-lg bg-[#000080] px-5 text-xs font-bold text-white">I&apos;ve sent the money</button>
              <button type="button" onClick={() => setView("select")} className="h-10 rounded-lg border-2 border-[#000080] px-5 text-xs font-bold text-[#000080]">Pay another way</button>
            </div>
            <p className="mt-5 text-xs text-[#575757]">Paystack confirms your transfer automatically, usually within a few minutes. We&apos;ll email your receipt.</p>
          </section>
        ) : (
          <section className="rounded-xl border border-[#dfe3e8] bg-white p-5">
            <h2 className="m-0 text-base font-extrabold">Dial this code to pay ₦110,000</h2>
            <p className="mt-2 text-xs text-[#575757]">Dial it from the phone number linked to your bank account. The code is only for this project.</p>
            <div className="mt-4 rounded-lg bg-[#f5f6f8] p-4">
              <div className="flex justify-between"><span className="text-[11px] text-[#575757]">Your bank</span><button type="button" onClick={() => setView("select")} className="h-8 rounded-lg border border-[#000080] px-3 text-xs font-bold text-[#000080]">Change</button></div>
              <strong className="mt-1 block text-sm">GTBank</strong>
              <div className="mt-4 flex items-center justify-between"><span className="text-[11px] text-[#575757]">Code to dial</span><CopyButton value="*737*000*4821#" /></div>
              <strong className="mt-1 block text-[24px] text-[#000080]">*737*000*4821#</strong>
              <div className="mt-4 flex items-center justify-between"><span className="text-[11px] text-[#575757]">Amount</span><CopyButton value="110000" /></div>
              <strong className="mt-1 block text-[24px] text-[#000080]">₦110,000</strong>
            </div>
            <p className="mt-5 text-xs text-[#575757]">This code expires in <strong className="text-[#c62828]">{countdown}</strong></p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => setView("confirming")} className="h-10 rounded-lg bg-[#000080] px-5 text-xs font-bold text-white">I&apos;ve sent the money</button>
              <button type="button" onClick={() => setView("select")} className="h-10 rounded-lg border-2 border-[#000080] px-5 text-xs font-bold text-[#000080]">Pay another way</button>
            </div>
            <p className="mt-5 text-xs text-[#575757]">Your bank will ask for your PIN to confirm. Paystack confirms the payment automatically.</p>
          </section>
        )}
        <PaymentSummary card={method === "card"} />
      </div>

      {cardModal ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#00003d]/45 p-4" onClick={() => setCardModal(false)}>
          <div role="dialog" aria-modal="true" aria-labelledby="card-title" onClick={(event) => event.stopPropagation()} className="w-full max-w-[340px] rounded-xl bg-white p-5 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="m-0 text-[11px] text-[#575757]">{email || "Email unavailable"}</p>
                <h2 id="card-title" className="m-0 mt-1 text-base font-extrabold">Pay NGN 111,750</h2>
              </div>
              <button type="button" aria-label="Close" onClick={() => setCardModal(false)} className="text-xl text-[#575757]">×</button>
            </div>
            <form onSubmit={(event) => {
              event.preventDefault();
              setCardModal(false);
              if (!cardAttempted) {
                setCardAttempted(true);
                setCardFailed(true);
                setView("select");
              } else {
                setCardFailed(false);
                setView("confirming");
              }
            }} className="mt-5">
              <label className="block text-xs font-bold">Enter your card details to pay</label>
              <label className="mt-3 block text-xs font-bold">Card number
                <input aria-label="Card number" required placeholder="0000 0000 0000 0000" className="mt-1 h-10 w-full rounded-lg border border-[#cfd4dc] px-3 text-sm" />
              </label>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <label className="text-xs font-bold">Expiry
                  <input aria-label="Expiry" required placeholder="MM / YY" className="mt-1 h-10 w-full rounded-lg border border-[#cfd4dc] px-3 text-sm" />
                </label>
                <label className="text-xs font-bold">CVV
                  <input aria-label="CVV" required placeholder="123" className="mt-1 h-10 w-full rounded-lg border border-[#cfd4dc] px-3 text-sm" />
                </label>
              </div>
              <button type="submit" className="mt-4 h-10 w-full rounded-lg bg-[#000080] text-xs font-bold text-white">Pay NGN 111,750</button>
              <p className="mt-3 text-center text-[10px] text-[#575757]">🔒 Secured by Paystack</p>
            </form>
          </div>
        </div>
      ) : null}
    </main>
  );
}
