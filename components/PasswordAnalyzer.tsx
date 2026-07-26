"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    ShieldAlert,
    ShieldCheck,
    Eye,
    EyeOff,
    Loader2,
    Lock,
    Sparkles,
    AlertCircle,
    CheckCircle2,
} from "lucide-react";

import { useDebounce } from "@/hooks/useDebounce";
import { analyzePassword, type ExtendedZxcvbnResult } from "@/lib/zxcvbn";
import { checkPwnedPassword, type PwnedResult } from "@/lib/pwned";

// Utility maps for UI state styling
const SCORE_CONFIG = [
    { label: "Very Weak", color: "bg-rose-500", text: "text-rose-400" },
    { label: "Weak", color: "bg-rose-400", text: "text-rose-400" },
    { label: "Fair", color: "bg-amber-400", text: "text-amber-400" },
    { label: "Strong", color: "bg-emerald-400", text: "text-emerald-400" },
    { label: "Very Strong", color: "bg-cyan-400", text: "text-cyan-400" },
];

export function PasswordAnalyzer() {
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    // 1. Synchronous analysis (0ms delay) via zxcvbn
    const zxcvbnResult: ExtendedZxcvbnResult = analyzePassword(password);

    // 2. Debounced password for asynchronous k-Anonymity network calls
    const debouncedPassword = useDebounce(password, 400);

    // 3. Breach lookup state management
    const [pwnedResult, setPwnedResult] = useState<PwnedResult>({ pwned: false, count: 0 });
    const [isCheckingPwned, setIsCheckingPwned] = useState(false);

    // Trigger breach search when debounced password updates
    useEffect(() => {
        if (!debouncedPassword) {
            setPwnedResult({ pwned: false, count: 0 });
            setIsCheckingPwned(false);
            return;
        }

        let isMounted = true;
        setIsCheckingPwned(true);

        checkPwnedPassword(debouncedPassword).then((result) => {
            if (isMounted) {
                setPwnedResult(result);
                setIsCheckingPwned(false);
            }
        });

        return () => {
            isMounted = false;
        };
    }, [debouncedPassword]);

    const activeScoreConfig = SCORE_CONFIG[zxcvbnResult.score] || SCORE_CONFIG[0];

    return (
        <motion.div
            layout
            className="w-full max-w-lg mx-auto rounded-2xl bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-6 sm:p-8 shadow-2xl text-slate-100"
        >
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                    <Lock className="w-5 h-5" />
                </div>
                <div>
                    <h2 className="text-lg font-semibold tracking-wide">Password Intelligence</h2>
                    <p className="text-xs text-slate-400">Real-time entropy & $k$-Anonymity breach audit</p>
                </div>
            </div>

            {/* Input Field */}
            <div className="relative mb-6">
                <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter a password to analyze..."
                    className="w-full px-4 py-3.5 pr-12 bg-slate-950/60 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 text-base focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-mono"
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors p-1"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
            </div>

            {/* Animated Analysis Panel */}
            <AnimatePresence>
                {password && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="space-y-6 overflow-hidden"
                    >
                        {/* Strength Meter Bars */}
                        <div className="space-y-2">
                            <div className="flex justify-between items-center text-xs font-medium">
                                <span className="text-slate-400 uppercase tracking-wider">Strength Score</span>
                                <span className={`${activeScoreConfig.text} font-semibold`}>
                                    {activeScoreConfig.label} ({zxcvbnResult.score} / 4)
                                </span>
                            </div>

                            {/* Progress Bar Segments */}
                            <div className="grid grid-cols-4 gap-2">
                                {[0, 1, 2, 3].map((step) => (
                                    <div
                                        key={step}
                                        className="h-2 rounded-full bg-slate-800 overflow-hidden relative"
                                    >
                                        <motion.div
                                            className={`h-full ${activeScoreConfig.color}`}
                                            initial={{ width: "0%" }}
                                            animate={{
                                                width: zxcvbnResult.score > step ? "100%" : "0%",
                                            }}
                                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Crack Time Metric */}
                        <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/40 border border-slate-800/80 text-xs">
                            <span className="text-slate-400">Estimated Crack Time:</span>
                            <span className="font-mono font-semibold text-slate-200">
                                {zxcvbnResult.crackTimeDisplay}
                            </span>
                        </div>

                        {/* k-Anonymity Breach Status Indicator */}
                        <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-4">
                            <AnimatePresence mode="wait">
                                {isCheckingPwned ? (
                                    <motion.div
                                        key="checking"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="flex items-center gap-3 text-xs text-amber-400"
                                    >
                                        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                                        <span>Querying HIBP database using $k$-Anonymity...</span>
                                    </motion.div>
                                ) : pwnedResult.pwned ? (
                                    <motion.div
                                        key="pwned"
                                        initial={{ opacity: 0, y: 4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="flex items-start gap-3 text-xs text-rose-400"
                                    >
                                        <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
                                        <div>
                                            <p className="font-semibold text-sm">Compromised Password</p>
                                            <p className="text-slate-400 mt-0.5">
                                                Found in{" "}
                                                <strong className="text-rose-400 font-mono">
                                                    {pwnedResult.count.toLocaleString()}
                                                </strong>{" "}
                                                known data breaches. Avoid using this password.
                                            </p>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="safe"
                                        initial={{ opacity: 0, y: 4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="flex items-center gap-3 text-xs text-emerald-400"
                                    >
                                        <ShieldCheck className="w-5 h-5 shrink-0" />
                                        <div>
                                            <p className="font-semibold text-sm">No Breaches Found</p>
                                            <p className="text-slate-400 mt-0.5">
                                                Zero matches in public leak databases ($k$-Anonymity safe).
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* zxcvbn Dynamic Suggestions & Warnings */}
                        {(zxcvbnResult.warning || zxcvbnResult.suggestions.length > 0) && (
                            <div className="space-y-2 pt-2 border-t border-slate-800/60 text-xs">
                                {zxcvbnResult.warning && (
                                    <div className="flex items-start gap-2 text-amber-400">
                                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                                        <span>{zxcvbnResult.warning}</span>
                                    </div>
                                )}
                                {zxcvbnResult.suggestions.map((suggestion, idx) => (
                                    <div key={idx} className="flex items-start gap-2 text-slate-400">
                                        <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                                        <span>{suggestion}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}