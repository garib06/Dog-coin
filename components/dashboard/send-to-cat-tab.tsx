'use client';

import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { dogToCatByUid } from "@/lib/coinBridge";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

export default function SendToCatTab({ user, userData }: any) {

  const [catUid, setCatUid] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [lastTxInfo, setLastTxInfo] = useState<any>(null);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!catUid || !amount || Number(amount) <= 0) return;

    setError("");
    setLoading(true);

    try {
      const result = await dogToCatByUid(user.uid, catUid, Number(amount));

      setLastTxInfo({
        dogAmount: result.dogSpent || Number(amount),
        catAmount: result.catReceived || Number(amount) * 5,
        recipient: result.receiverName || catUid,
        txId: result.txnId || "pending..."
      });
      setShowSuccessDialog(true);
      setCatUid("");
      setAmount("");
    } catch (err: any) {
      setError(err.message || "Transfer failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto">

      <Card className="p-8 bg-white border rounded-3xl shadow-sm">

        <h2 className="text-2xl font-bold mb-6 text-gray-900">
          Send Dog Coins
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          {error && (
            <div className="flex items-center gap-3 bg-red-50 border border-red-100 text-red-600 rounded-xl p-4">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          <Input
            placeholder="Recipient UID"
            value={catUid}
            onChange={(e) => setCatUid(e.target.value)}
            disabled={loading}
          />

          <Input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={loading}
          />

          <Button disabled={loading} className="w-full h-12 bg-orange-600 hover:bg-orange-700 text-white font-bold disabled:opacity-50">
            {loading ? 'Processing...' : 'Send Coins'}
            {!loading && <ArrowRight className="ml-2 w-4 h-4" />}
          </Button>

        </form>

      </Card>

      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="sm:max-w-md bg-white rounded-3xl p-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-green-500 p-8 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 blur-3xl rounded-full -mr-16 -mt-16" />
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <DialogTitle className="text-2xl font-black text-white tracking-tight mb-2">Transfer Successful!</DialogTitle>
            <DialogDescription className="text-green-50 font-medium">
              Your assets have been securely bridged to the Cat Coin network.
            </DialogDescription>
          </div>

          {lastTxInfo && (
            <div className="p-8 space-y-6">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black tracking-widest text-gray-400 mb-1 uppercase">Bridged Asset</span>
                  <span className="text-xl font-black text-gray-900">{lastTxInfo.dogAmount.toLocaleString()} <span className="text-sm font-bold text-gray-400">DC</span></span>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-300" />
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-black tracking-widest text-gray-400 mb-1 uppercase">Received Asset</span>
                  <span className="text-xl font-black text-orange-600">{lastTxInfo.catAmount.toLocaleString()} <span className="text-sm font-bold text-orange-400">CC</span></span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Recipient</span>
                  <span className="text-sm font-black text-gray-900 bg-gray-100 px-3 py-1 rounded-lg">{lastTxInfo.recipient}</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Transaction ID</span>
                  <span className="text-xs font-mono font-bold text-gray-600 bg-gray-100 px-2 py-1 rounded-md">{lastTxInfo.txId.slice(0, 16)}...</span>
                </div>
                <div className="flex justify-between items-center pb-1">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Status</span>
                  <span className="text-[10px] font-black text-green-700 bg-green-100 px-3 py-1 rounded-full uppercase tracking-widest">COMPLETED</span>
                </div>
              </div>

              <DialogFooter className="sm:justify-center pt-2">
                <Button
                  type="button"
                  onClick={() => setShowSuccessDialog(false)}
                  className="w-full h-14 bg-gray-900 hover:bg-black text-white rounded-xl font-bold text-sm tracking-wide transition-all"
                >
                  DONE
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}