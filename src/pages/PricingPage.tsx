import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';
import { CheckCircle2, Zap, Star, ShieldCheck, Loader2, CreditCard, Globe, ChevronDown, AlertCircle, Mail } from 'lucide-react';
import { cn } from '../lib/utils';
import { loadStripe } from '@stripe/stripe-js';
import { doc, updateDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

const stripePromise = loadStripe((import.meta as any).env.VITE_STRIPE_PUBLISHABLE_KEY || '');

type Currency = 'USD' | 'INR' | 'GBP' | 'EUR';

const CURRENCY_CONFIG: Record<Currency, { symbol: string; label: string }> = {
  USD: { symbol: '$', label: 'USD' },
  INR: { symbol: '₹', label: 'INR' },
  GBP: { symbol: '£', label: 'GBP' },
  EUR: { symbol: '€', label: 'EUR' },
};

const PricingPage: React.FC = () => {
  const { user, profile } = useAuth();
  const [loading, setLoading] = useState<string | null>(null);
  const [currency, setCurrency] = useState<Currency>('USD');
  const [country, setCountry] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'razorpay'>('stripe');
  const [isAutoDetected, setIsAutoDetected] = useState(false);

  useEffect(() => {
    const detectLocation = async () => {
      try {
        // Try to detect via IP API
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        const detectedCountry = data.country_code; // e.g., "IN", "US"
        setCountry(detectedCountry);
        
        // If user hasn't manually set a currency, auto-set based on country
        if (!profile?.currency) {
          if (detectedCountry === 'IN') {
            setCurrency('INR');
            setPaymentMethod('razorpay');
          } else {
            setCurrency('USD');
            setPaymentMethod('stripe');
          }
          setIsAutoDetected(true);
        }
      } catch (error) {
        console.error("Location detection failed:", error);
        // Fallback to browser locale
        const locale = navigator.language;
        if (locale.includes('IN')) {
          setCurrency('INR');
          setPaymentMethod('razorpay');
        }
      }
    };

    if (profile?.currency) {
      setCurrency(profile.currency as Currency);
      setCountry(profile.country || '');
      setPaymentMethod(profile.currency === 'INR' ? 'razorpay' : 'stripe');
    } else {
      detectLocation();
    }
  }, [profile]);

  const handleCurrencyChange = async (newCurrency: Currency) => {
    setCurrency(newCurrency);
    setPaymentMethod(newCurrency === 'INR' ? 'razorpay' : 'stripe');
    setIsAutoDetected(false);
    
    if (user) {
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          currency: newCurrency,
          country: country // Save detected country too
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
      }
    }
  };

  const handlePaymentMethodChange = (method: 'stripe' | 'razorpay') => {
    setPaymentMethod(method);
    setIsAutoDetected(false);
    // If switching to Razorpay, force INR for India context
    if (method === 'razorpay') {
      setCurrency('INR');
    } else if (currency === 'INR') {
      // If switching to Stripe from INR, default to USD
      setCurrency('USD');
    }
  };

  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [configError, setConfigError] = useState<string | null>(null);
  const [emailLoading, setEmailLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSendPaymentOptions = async () => {
    if (!user) {
      window.location.href = '/login';
      return;
    }

    setEmailLoading(true);
    try {
      const response = await fetch('/api/send-payment-options', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: user.email,
          name: user.displayName,
        }),
      });

      if (response.ok) {
        setEmailSent(true);
        setTimeout(() => setEmailSent(false), 5000);
      } else {
        throw new Error("Failed to send email");
      }
    } catch (error) {
      console.error("Email error:", error);
      setPaymentError("Could not send payment options email. Please try again later.");
    } finally {
      setEmailLoading(false);
    }
  };

  useEffect(() => {
    // Check if configuration is missing
    const stripeKey = (import.meta as any).env.VITE_STRIPE_PUBLISHABLE_KEY;
    const razorpayKey = (import.meta as any).env.VITE_RAZORPAY_KEY_ID;
    
    if (paymentMethod === 'stripe' && !stripeKey) {
      setConfigError("Stripe is not configured. Please set VITE_STRIPE_PUBLISHABLE_KEY in your environment.");
    } else if (paymentMethod === 'razorpay' && !razorpayKey) {
      setConfigError("Razorpay is not configured. Please set VITE_RAZORPAY_KEY_ID in your environment.");
    } else {
      setConfigError(null);
    }
  }, [paymentMethod]);

  const handleSubscribe = async (priceId: string, planName: string) => {
    if (!user) {
      window.location.href = '/login';
      return;
    }

    setLoading(planName);
    setPaymentError(null);

    // Use selected payment method
    if (paymentMethod === 'razorpay') {
      try {
        const amount = planName === 'Pro' ? 199 : 499;
        const response = await fetch('/api/razorpay/create-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount,
            currency: 'INR',
            userId: user.uid,
            plan: planName,
          }),
        });

        const order = await response.json();

        const options = {
          key: (import.meta as any).env.VITE_RAZORPAY_KEY_ID,
          amount: order.amount,
          currency: order.currency,
          name: "HireMachie AI",
          description: `Upgrade to ${planName} Plan`,
          image: "https://picsum.photos/seed/hiremachie/200/200",
          order_id: order.id,
          handler: async function (response: any) {
            try {
              const verifyRes = await fetch('/api/razorpay/verify-payment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                  userId: user.uid,
                  plan: planName,
                }),
              });

              const verifyData = await verifyRes.json();
              if (verifyData.status === 'success') {
                window.location.href = '/dashboard?payment=success';
              } else {
                setPaymentError("Payment verification failed. Please contact support.");
              }
            } catch (error) {
              console.error("Verification error:", error);
              setPaymentError("An error occurred during payment verification.");
            }
          },
          prefill: {
            name: user.displayName || "",
            email: user.email || "",
          },
          notes: {
            userId: user.uid,
          },
          theme: {
            color: "#2563eb",
          },
        };

        const rzp = new (window as any).Razorpay(options);
        rzp.on('payment.failed', function (response: any) {
          console.error("Payment failed:", response.error);
          setPaymentError(`Payment failed: ${response.error.description}`);
        });
        rzp.open();
      } catch (error) {
        console.error("Razorpay error:", error);
        setPaymentError("Failed to initiate Razorpay payment.");
      } finally {
        setLoading(null);
      }
      return;
    }

    // Otherwise use Stripe
    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          priceId,
          userId: user.uid,
          email: user.email,
        }),
      });

      const session = await response.json();
      
      if (session.error) {
        throw new Error(session.error);
      }

      const stripe = await stripePromise;
      if (stripe) {
        const { error } = await (stripe as any).redirectToCheckout({ sessionId: session.id });
        if (error) throw error;
      } else {
        throw new Error("Stripe failed to initialize. Check your publishable key.");
      }
    } catch (error: any) {
      console.error("Stripe error:", error);
      setPaymentError(error.message || "Failed to initiate Stripe payment.");
    } finally {
      setLoading(null);
    }
  };

  const getPrice = (plan: 'pro' | 'premium') => {
    const prices = {
      pro: {
        USD: { val: '10', id: (import.meta as any).env.VITE_STRIPE_PRO_PRICE_ID },
        INR: { val: '199', id: (import.meta as any).env.VITE_STRIPE_PRO_PRICE_ID_INR },
        GBP: { val: '8', id: (import.meta as any).env.VITE_STRIPE_PRO_PRICE_ID_GBP },
        EUR: { val: '9', id: (import.meta as any).env.VITE_STRIPE_PRO_PRICE_ID_EUR },
      },
      premium: {
        USD: { val: '20', id: (import.meta as any).env.VITE_STRIPE_PREMIUM_PRICE_ID },
        INR: { val: '499', id: (import.meta as any).env.VITE_STRIPE_PREMIUM_PRICE_ID_INR },
        GBP: { val: '16', id: (import.meta as any).env.VITE_STRIPE_PREMIUM_PRICE_ID_GBP },
        EUR: { val: '18', id: (import.meta as any).env.VITE_STRIPE_PREMIUM_PRICE_ID_EUR },
      }
    };
    return prices[plan][currency];
  };

  const plans = [
    {
      name: "Free",
      price: "0",
      priceId: null,
      description: "Perfect for a quick resume check.",
      features: ["1 Resume Analysis", "Basic ATS Feedback", "Standard Templates"],
      cta: "Current Plan",
      popular: false
    },
    {
      name: "Pro",
      price: getPrice('pro').val,
      priceId: getPrice('pro').id,
      description: "For serious job seekers.",
      features: ["Unlimited Analysis", "AI Bullet Suggestions", "Keyword Optimization", "PDF Exports"],
      cta: "Upgrade to Pro",
      popular: true
    },
    {
      name: "Premium",
      price: getPrice('premium').val,
      priceId: getPrice('premium').id,
      description: "The ultimate career toolkit.",
      features: ["Everything in Pro", "Cover Letter Generator", "LinkedIn Optimization", "1-on-1 Review", "Interview Prep"],
      cta: "Go Premium",
      popular: false
    }
  ];

  return (
    <Layout>
      <div className="relative max-w-7xl mx-auto px-4 py-24 overflow-hidden">
        {/* AI Decorative Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="mesh-gradient absolute inset-0 opacity-30" />
          <div className="ai-glow absolute top-1/4 right-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px] animate-pulse" />
          <div className="ai-glow absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] animate-pulse delay-1000" />
        </div>

        <div className="text-center max-w-3xl mx-auto mb-24">
          <div className="flex flex-col items-center space-y-6">
            <div className="inline-flex items-center space-x-3 px-6 py-2.5 rounded-full bg-white/50 backdrop-blur-xl border border-blue-100 shadow-xl shadow-blue-500/5">
              <CreditCard className="w-4 h-4 text-blue-600" />
              <span className="text-blue-700 text-sm font-black uppercase tracking-[0.2em]">Transparent Pricing</span>
            </div>
            
            {/* Payment Method Switcher */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="relative group">
                <div className="flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-md border border-slate-200 rounded-2xl shadow-sm hover:border-blue-400 transition-all cursor-pointer">
                  <Globe className="w-4 h-4 text-slate-400" />
                  <span className="text-sm font-bold text-slate-700">{CURRENCY_CONFIG[currency].label} ({CURRENCY_CONFIG[currency].symbol})</span>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </div>
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-32 bg-white rounded-2xl shadow-2xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
                  {(Object.keys(CURRENCY_CONFIG) as Currency[]).map((cur) => (
                    <button
                      key={cur}
                      onClick={() => handleCurrencyChange(cur)}
                      className={cn(
                        "w-full px-4 py-3 text-sm font-bold text-left hover:bg-blue-50 transition-colors",
                        currency === cur ? "text-blue-600 bg-blue-50/50" : "text-slate-600"
                      )}
                    >
                      {cur} ({CURRENCY_CONFIG[cur].symbol})
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative group">
                <div className="flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-md border border-slate-200 rounded-2xl shadow-sm hover:border-blue-400 transition-all cursor-pointer">
                  {paymentMethod === 'razorpay' ? <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo.png" alt="UPI" className="h-3 object-contain" /> : <CreditCard className="w-4 h-4 text-slate-400" />}
                  <span className="text-sm font-bold text-slate-700">{paymentMethod === 'razorpay' ? 'Razorpay (UPI/Card)' : 'Stripe (Global Card)'}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </div>
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
                  <button
                    onClick={() => handlePaymentMethodChange('razorpay')}
                    className={cn(
                      "w-full px-4 py-3 text-sm font-bold text-left hover:bg-blue-50 transition-colors flex items-center justify-between",
                      paymentMethod === 'razorpay' ? "text-blue-600 bg-blue-50/50" : "text-slate-600"
                    )}
                  >
                    <span>Razorpay 🇮🇳</span>
                    {paymentMethod === 'razorpay' && <CheckCircle2 className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => handlePaymentMethodChange('stripe')}
                    className={cn(
                      "w-full px-4 py-3 text-sm font-bold text-left hover:bg-blue-50 transition-colors flex items-center justify-between",
                      paymentMethod === 'stripe' ? "text-blue-600 bg-blue-50/50" : "text-slate-600"
                    )}
                  >
                    <span>Stripe 🌍</span>
                    {paymentMethod === 'stripe' && <CheckCircle2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {isAutoDetected && (
              <p className="text-xs font-bold text-blue-500 uppercase tracking-widest animate-pulse">
                Auto-detected region: {country === 'IN' ? 'India 🇮🇳' : 'Global 🌍'}
              </p>
            )}

            {configError && (
              <div className="w-full max-w-md p-6 bg-amber-50 border border-amber-100 rounded-[2rem] flex flex-col items-center space-y-4 animate-in fade-in slide-in-from-top-4 shadow-sm">
                <div className="flex items-center space-x-2 text-amber-600">
                  <AlertCircle className="w-5 h-5" />
                  <span className="text-sm font-bold">{configError}</span>
                </div>
                <p className="text-xs text-amber-500 font-medium text-center leading-relaxed">
                  Payment buttons are disabled because the payment gateway is not configured. 
                  Would you like us to email you the payment options instead?
                </p>
                <button
                  onClick={handleSendPaymentOptions}
                  disabled={emailLoading || emailSent}
                  className={cn(
                    "px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all flex items-center space-x-2",
                    emailSent 
                      ? "bg-green-100 text-green-600" 
                      : "bg-amber-600 text-white hover:bg-amber-700 shadow-lg shadow-amber-200"
                  )}
                >
                  {emailLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : emailSent ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <Mail className="w-4 h-4" />
                  )}
                  <span>{emailSent ? 'Email Sent!' : 'Email Me Payment Options'}</span>
                </button>
              </div>
            )}

            {paymentError && (
              <div className="w-full max-w-md p-4 bg-red-50 border border-red-100 rounded-2xl flex flex-col items-center space-y-3 animate-in fade-in slide-in-from-top-4">
                <div className="flex items-center space-x-2 text-red-600">
                  <AlertCircle className="w-5 h-5" />
                  <span className="text-sm font-bold">{paymentError}</span>
                </div>
                <button 
                  onClick={() => setPaymentError(null)}
                  className="text-xs font-black text-red-500 uppercase tracking-widest hover:text-red-700 transition-colors"
                >
                  Dismiss & Try Again
                </button>
              </div>
            )}
            
            <div className="flex flex-wrap justify-center gap-4">
              {paymentMethod === 'razorpay' ? (
                <div className="px-4 py-1.5 bg-indigo-600 text-white text-[10px] font-black rounded-full uppercase tracking-[0.2em] shadow-lg shadow-indigo-200">
                  Recommended for India 🇮🇳
                </div>
              ) : (
                <div className="px-4 py-1.5 bg-blue-600 text-white text-[10px] font-black rounded-full uppercase tracking-[0.2em] shadow-lg shadow-blue-200">
                  Global Payments 🌍
                </div>
              )}
            </div>

            {paymentMethod === 'razorpay' && (
              <div className="flex flex-col items-center space-y-3">
                <div className="flex items-center space-x-4 opacity-70 grayscale hover:grayscale-0 transition-all">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo.png" alt="UPI" className="h-4 object-contain" referrerPolicy="no-referrer" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Google_Pay_Logo.svg/2560px-Google_Pay_Logo.svg.png" alt="GPay" className="h-3 object-contain" referrerPolicy="no-referrer" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/PhonePe_Logo.svg/1200px-PhonePe_Logo.svg.png" alt="PhonePe" className="h-4 object-contain" referrerPolicy="no-referrer" />
                </div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Fast & Secure UPI Payments 🇮🇳</p>
              </div>
            )}
          </div>

          <h1 className="text-6xl md:text-7xl font-black text-slate-900 tracking-tighter mt-12 mb-8 leading-tight">
            Invest in Your <span className="text-blue-600">Future</span>
          </h1>
          <p className="text-2xl text-slate-600 leading-relaxed font-medium">
            Land more interviews and get hired faster with <span className="text-slate-900 font-black">HireMachie AI</span>. 
            Choose the plan that fits your career goals.
          </p>

          {paymentMethod === 'razorpay' && (
            <div className="mt-12 p-8 bg-indigo-50/50 border border-indigo-100 rounded-[2.5rem] flex flex-col items-center space-y-6 max-w-2xl mx-auto shadow-sm">
              <div className="flex items-center space-x-6">
                <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo.png" alt="UPI" className="h-6 object-contain" referrerPolicy="no-referrer" />
                <div className="h-8 w-px bg-indigo-200" />
                <div className="flex items-center space-x-4">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Google_Pay_Logo.svg/2560px-Google_Pay_Logo.svg.png" alt="GPay" className="h-4 object-contain" referrerPolicy="no-referrer" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/PhonePe_Logo.svg/1200px-PhonePe_Logo.svg.png" alt="PhonePe" className="h-5 object-contain" referrerPolicy="no-referrer" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Paytm_Logo_%28standalone%29.svg/1200px-Paytm_Logo_%28standalone%29.svg.png" alt="Paytm" className="h-4 object-contain" referrerPolicy="no-referrer" />
                </div>
              </div>
              <p className="text-sm font-black text-indigo-600 uppercase tracking-[0.2em]">Fast & Secure UPI Payments for India 🇮🇳</p>
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {plans.map((plan, i) => {
            const isCurrentPlan = profile?.plan === plan.name.toLowerCase();
            return (
              <div
                key={i}
                className={cn(
                  "p-12 rounded-[3.5rem] border transition-all relative flex flex-col",
                  plan.popular 
                    ? "bg-white border-blue-600 shadow-[0_32px_64px_-12px_rgba(37,99,235,0.2)] scale-105 z-10" 
                    : "bg-white/50 border-slate-100 hover:border-slate-200 shadow-xl shadow-slate-200/50"
                )}
              >
                {plan.popular && (
                  <span className="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-2 bg-blue-600 text-white text-xs font-black rounded-full uppercase tracking-[0.2em] shadow-xl shadow-blue-200">
                    Most Popular
                  </span>
                )}
                
                <div className="mb-10">
                  <h3 className="text-2xl font-black text-slate-900">{plan.name}</h3>
                  <p className="text-slate-500 mt-3 text-base font-medium leading-relaxed">{plan.description}</p>
                  <div className="mt-8 flex items-baseline">
                    <span className="text-2xl font-black text-slate-400 mr-1">{CURRENCY_CONFIG[currency].symbol}</span>
                    <span className="text-6xl font-black text-slate-900 tracking-tighter">{plan.price}</span>
                    <span className="ml-2 text-slate-500 font-bold">/month</span>
                  </div>
                  {currency !== 'USD' && plan.priceId && (
                    <p className="mt-2 text-xs text-slate-400 font-bold italic">
                      ~ ${plan.name === 'Pro' ? '10' : '20'} USD
                    </p>
                  )}
                </div>

                <ul className="space-y-5 mb-12 flex-1">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start space-x-4 text-slate-600 font-medium">
                      <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4 text-blue-500" />
                      </div>
                      <span className="text-base">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => plan.priceId && handleSubscribe(plan.priceId, plan.name)}
                  disabled={isCurrentPlan || !!loading || (!plan.priceId && plan.name !== 'Free') || !!configError}
                  className={cn(
                    "w-full py-5 rounded-[2rem] font-black text-xl transition-all flex items-center justify-center space-x-3 active:scale-95",
                    isCurrentPlan
                      ? "bg-slate-100 text-slate-400 cursor-default"
                      : plan.popular
                        ? "bg-blue-600 text-white hover:bg-blue-700 shadow-2xl shadow-blue-200"
                        : "bg-white text-slate-900 border-2 border-slate-100 hover:bg-slate-50 shadow-xl shadow-slate-200/50",
                    configError && "opacity-50 grayscale cursor-not-allowed"
                  )}
                >
                  {loading === plan.name ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : isCurrentPlan ? (
                    <ShieldCheck className="w-6 h-6" />
                  ) : (
                    <Zap className="w-6 h-6" />
                  )}
                  <span>
                    {isCurrentPlan 
                      ? 'Current Plan' 
                      : configError 
                        ? 'Payment Disabled' 
                        : (paymentMethod === 'razorpay' ? 'Pay with UPI (Razorpay 🇮🇳)' : 'Pay with Card (Stripe 🌍)')}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Trust Badges */}
        <div className="mt-32 pt-16 border-t border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-12">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 bg-slate-50 rounded-[2rem] flex items-center justify-center shadow-sm">
              <Star className="w-8 h-8 text-slate-400" />
            </div>
            <span className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">4.9/5 Rating</span>
          </div>
          <div className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 bg-slate-50 rounded-[2rem] flex items-center justify-center shadow-sm">
              <Zap className="w-8 h-8 text-slate-400" />
            </div>
            <span className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Instant Results</span>
          </div>
          <div className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 bg-slate-50 rounded-[2rem] flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-8 h-8 text-slate-400" />
            </div>
            <span className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Secure Payments</span>
          </div>
          <div className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 bg-slate-50 rounded-[2rem] flex items-center justify-center shadow-sm">
              <CheckCircle2 className="w-8 h-8 text-slate-400" />
            </div>
            <span className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Cancel Anytime</span>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PricingPage;
