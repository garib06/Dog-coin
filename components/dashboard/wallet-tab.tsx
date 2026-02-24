'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Lock, TrendingUp } from 'lucide-react'
import { WalletCard } from './wallet-card'
import { TransactionList } from './transaction-list'

interface WalletTabProps {
  user: any
  loading: boolean
  userData: any
}

export default function WalletTab({ user, loading, userData }: WalletTabProps) {
  const [lockedBalance, setLockedBalance] = useState(0)

  useEffect(() => {
    if (userData?.wallet?.transactions) {
      const locked = userData.wallet.transactions
        .filter((t: any) => t.status === 'pending' && t.type === 'send')
        .reduce((sum: number, t: any) => sum + t.amount, 0)
      setLockedBalance(locked)
    }
  }, [userData?.wallet?.transactions])

  if (loading) {
    return <div className="text-center py-10">Loading...</div>
  }

  const totalBalance = userData?.wallet?.balance || 0
  const availableBalance = totalBalance - lockedBalance
  const transactions = userData?.wallet?.transactions || []

  return (
    <div className="space-y-8">

      <WalletCard
        address={user?.email || ''}
        userId={user?.uid}
        balance={totalBalance}
      />

      <div className="grid md:grid-cols-2 gap-6">

        <Card className="bg-white border border-gray-100 rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-900">
              <TrendingUp className="w-5 h-5 text-green-600" />
              Available Balance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">
              {availableBalance.toLocaleString()} 🐕
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white border border-gray-100 rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-900">
              <Lock className="w-5 h-5 text-orange-600" />
              Locked Balance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">
              {lockedBalance.toLocaleString()} 🐕
            </p>
          </CardContent>
        </Card>

      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Recent Transactions
        </h3>

        <TransactionList transactions={transactions} />
      </div>
    </div>
  )
}