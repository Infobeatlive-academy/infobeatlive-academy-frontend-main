'use client';
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, DollarSign, IndianRupee,  
Loader2, AlertCircle } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { paymentApi, CreateCheckoutInput } from '../../utils/account/payment'; 
import { userStorage } from '../dashboard/settings/InvalidateCache';
import Cookies from "js-cookie";

export interface PricingTier {
  id: string;
  name: string;
  type: string; 
  popular?: boolean;
  priceMonthly: number;
  priceAnnual: number;
  description: string;
  features: string[];
  ctaText: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: 'Academic Basic',
    type: 'Basic',
    priceMonthly: 10,
    priceAnnual: 90,
    description: 'Designed for individual students seeking structured academic discipline with single-program enrollment.',
    features: [
      'Access to 10 hours  of lectures',
      'Limited Access to academic programs',
      'Limited Access to specialized courses',
      'Limited Access to research centers',
      'Limited Access to academic library',
      'Limited Access to consultation programs',
    ],
    ctaText: 'Start Academic Basic',
  },
  {
    id: 'pro-student',
    name: 'Academic Plus',
    type: 'Plus',
    popular: true,
    priceMonthly: 20,//USD
    priceAnnual: 180,//USD
    description: 'Our core institutional tier offering full interactive voice lectures, proctored exams, and automatic level promotion.',
    features: [
      'Access to 30 hours  of lectures',
      'Limited Access to academic programs',
      'Limited Access to specialized courses',
      'Limited Access to research centers',
      'Limited Access to academic library',
      'Limited Access to consultation programs',
    ],
    ctaText: 'Unlock Academic Plus Pass',
  },
  {
    id: 'parent-mentor',
    name: 'Academic Pro / Research ',
    type: 'Pro',
    priceMonthly: 49,//USD
    priceAnnual: 441,//USD
    description: 'Tailored for advanced researchers, and candidates requiring tailored country curriculum frameworks.',
    features: [
      'Unlimited hours  of lectures and tutorials',
      'Unlimited access to academic programs',
      'Unlimited access to specialized courses',
      'Unlimited access to research centers',
      'Unlimited access to academic library',
      'Unlimited access to consultation programs',
    ],
    ctaText: 'Get Academic Pro Suite',
  },
];

interface PricingSectionProps {
  userEmail?: string;
  userId?: string;
}

export const PricingSection: React.FC<PricingSectionProps> = () => {
  const { theme } = useTheme();
  const [billingCycle, setBillingCycle] = useState<'Monthly' | 'Yearly'>('Monthly');
  const [loadingTierId, setLoadingTierId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [userData, setUserData] = useState<any>(null);
  const isDark = theme === 'dark';
  const userId = Cookies.get("userId") as any;

  useEffect(() => {
    if (!userId) return;

    // Access the stored details instantly from localStorage
    const cachedDetails = userStorage.getUserData(userId);
    if (cachedDetails) {
      setUserData(cachedDetails);
    }
  }, []);

  const handleCheckout = async (tier: PricingTier) => {
    // Handle Free Tier locally
    if (tier.priceMonthly === 0 && tier.priceAnnual === 0) {
      window.location.href = '/dashboard/main';
      return;
    }

    setLoadingTierId(tier.id);
    setErrorMessage(null);

    const price = billingCycle === 'Yearly' ? tier.priceAnnual : tier.priceMonthly;

    const payload: CreateCheckoutInput = {
      email: userData.email,
      userId: userId,
      amount: price,
      type: tier.type,
      billingCycle: billingCycle === 'Yearly' ? 'Yearly' : 'Monthly',
    };

    try {
      let response;

      if (tier.type === 'Basic') {
        response =
          billingCycle === 'Yearly'
            ? await paymentApi.createBasicYearlyCheckout(payload)
            : await paymentApi.createBasicMonthlyCheckout(payload);
      } else if (tier.type === 'Plus') {
        response =
          billingCycle === 'Yearly'
            ? await paymentApi.createPlusYearlyCheckout(payload)
            : await paymentApi.createPlusMonthlyCheckout(payload);
      } else if (tier.type === 'Pro') {
        response =
          billingCycle === 'Yearly'
            ? await paymentApi.createProYearlyCheckout(payload)
            : await paymentApi.createProMonthlyCheckout(payload);
      } else {
        throw new Error('Invalid tier selection.');
      }

      if (response && response.checkoutUrl) {
        userStorage.clearUserData(userId);
        window.location.href = response.checkoutUrl;
      } else {
        throw new Error('Checkout session URL was not returned.');
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'An error occurred initializing checkout.';
      setErrorMessage(msg);
      console.error('Checkout error:', err);
    } finally {
      setLoadingTierId(null);
    }
  };

  return (
    <section
      id="pricing"
      className={`py-6 relative transition-colors duration-200 ${
        isDark ? '' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span
            className={`text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full border ${
              isDark
                ? 'text-emerald-400 bg-emerald-950/80 border-emerald-700'
                : 'text-emerald-700 bg-emerald-100 border-emerald-300'
            }`}
          >
            Simple And Transparent Pricing
          </span>
          <h2
            className={`text-xl sm:text-3xl font-extrabold tracking-tight mt-3 ${
              isDark ? 'text-white' : 'text-zinc-900'
            }`}
          >
            Invest in Your Future with Full Clarity
          </h2>
          <p
            className={`text-sm sm:text-base mt-3 ${
              isDark ? 'text-zinc-400' : 'text-zinc-600'
            }`}
          >
            Invest in rigorous academic progress without hidden fees. All tiers include proctored assessments and complete syllabus access.
          </p>

          {/* Billing Cycle Toggle */}
          <div
            className={`mt-6 inline-flex items-center gap-3 p-1 rounded-xl border ${
              isDark
                ? 'bg-zinc-900 border-zinc-700'
                : 'bg-zinc-200/80 border-zinc-300'
            }`}
          >
            <button
              onClick={() => setBillingCycle('Monthly')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                billingCycle === 'Monthly'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : isDark
                  ? 'text-zinc-400 hover:text-white'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('Yearly')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                billingCycle === 'Yearly'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : isDark
                  ? 'text-zinc-400 hover:text-white'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              <span>Yearly</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded border ${
                  isDark
                    ? 'bg-emerald-950 text-emerald-300 border-emerald-700'
                    : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                }`}
              >
                Save 25%
              </span>
            </button>
          </div>
        </div>

        {/* Global Error Banner */}
        {errorMessage && (
          <div className="max-w-6xl mx-auto mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 flex items-center gap-3 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span className="flex-1">{errorMessage}</span>
            <button
              onClick={() => setErrorMessage(null)}
              className="text-xs font-bold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-8">
          {PRICING_TIERS.map((tier) => {
            const displayPrice =
              billingCycle === 'Yearly' ? tier.priceAnnual : tier.priceMonthly;
            const isLoading = loadingTierId === tier.id;

            return (
              <motion.div
                key={tier.id}
                whileHover={{ y: -4 }}
                className={`border rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative transition-all duration-200 ${
                  tier.popular
                    ? isDark
                      ? 'bg-zinc-900 border-emerald-500 shadow-xl shadow-emerald-500/10'
                      : 'bg-white border-emerald-500 shadow-xl shadow-emerald-500/15'
                    : isDark
                    ? 'bg-zinc-900 border-zinc-700'
                    : 'bg-white border-zinc-300'
                }`}
              >
                {tier.popular && (
                  <div className="absolute top-1 left-28 border border-emerald-600
                   -tranzinc-x-1/2 bg-linier-to-r from-emerald-600 to-violet-600
                    text-emerald-600 text-[10px] font-bold uppercase tracking-wider px-3 
                    py-1 rounded-full shadow-md flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>Most Popular</span>
                  </div>
                )}

                <div>
                  <h3
                    className={`text-xl font-bold ${
                      isDark ? 'text-white' : 'text-zinc-900'
                    }`}
                  >
                    {tier.name}
                  </h3>
                  <p
                    className={`text-xs mt-2 min-h-[36px] ${
                      isDark ? 'text-zinc-400' : 'text-zinc-600'
                    }`}
                  >
                    {tier.description}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span
                      className={`text-3xl sm:text-4xl font-black flex items-center ${
                        isDark ? 'text-white' : 'text-zinc-900'
                      }`}
                    >
                      <DollarSign
                        className={`w-6 h-6 ${
                          isDark ? 'text-zinc-400' : 'text-zinc-500'
                        }`}
                      />
                      {displayPrice}
                    </span>
                    <span
                      className={`text-xs ${
                        isDark ? 'text-zinc-400' : 'text-zinc-500'
                      }`}
                    >
                      {tier.priceMonthly === 0
                        ? ''
                        : billingCycle === 'Yearly'
                        ? '/Yearly'
                        : '/Monthly'}
                    </span>
                  </div>

                  <ul
                    className={`mt-8 space-y-3 pt-6 border-t ${
                      isDark ? 'border-zinc-700' : 'border-zinc-300'
                    }`}
                  >
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className={`text-xs flex items-start gap-2.5 ${
                          isDark ? 'text-zinc-300' : 'text-zinc-700'
                        }`}
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isDark ? 'text-emerald-400' : 'text-emerald-600'
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    onClick={() => handleCheckout(tier)}
                    disabled={isLoading || loadingTierId !== null}
                    className={`w-full py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                      tier.popular
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/30'
                        : isDark
                        ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200'
                        : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border border-zinc-300'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Processing...</span>
                      </>
                    ) : (
                      <span>{tier.ctaText}</span>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

