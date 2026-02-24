'use client';

import React, { useState } from 'react';
import { dogToCatByUid } from '@/lib/coinBridge';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { AlertCircle, CheckCircle, ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';

interface TransferButtonProps {
  currentBalance?: number;
  onSuccess?: () => void;
}

export default function TransferButton({ currentBalance = 10, onSuccess }: TransferButtonProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleTransfer = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user?.uid) {
      setError('User not authenticated');
      return;
    }

    const transferAmount = parseFloat(amount);

    if (!amount || transferAmount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (transferAmount > currentBalance) {
      setError(`Insufficient balance. You have ${currentBalance} Dog Coin`);
      return;
    }

    setError('');
    setSuccess(false);
    setLoading(true);

    try {
      const result = await dogToCatByUid(user.uid, "", transferAmount);
      console.log('Transfer success:', result);

      toast({
        title: 'Success!',
        description: `Converted ${transferAmount} Dog → ${transferAmount * 5} Cat Coin`,
      });

      setSuccess(true);
      setAmount('');

      if (onSuccess) {
        onSuccess();
      }
    } catch (e: any) {
      const errorMessage = e.message || 'Transfer failed';
      setError(errorMessage);

      toast({
        title: 'Transfer Failed',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleTransfer} className="space-y-4">
      <div>
        <label className="text-sm font-medium">Amount (Dog Coin)</label>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={loading}
            step="0.1"
            min="0"
            max={currentBalance}
            className="flex-1"
          />
          <Button
            type="submit"
            disabled={loading || !amount}
            className="bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            {loading ? 'Converting...' : (
              <>
                <ArrowRight className="w-4 h-4 mr-2" />
                Convert
              </>
            )}
          </Button>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Balance: {currentBalance} Dog Coin | Rate: 1 Dog = 5 Cat
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg p-3">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {success && (
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg p-3">
          <CheckCircle className="w-4 h-4 text-green-600 shrink-0" />
          <p className="text-sm text-green-700">Conversion successful!</p>
        </div>
      )}
    </form>
  );
}
