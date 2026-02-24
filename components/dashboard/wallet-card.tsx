'use client'

import { Eye, EyeOff, Wallet, Copy, Check } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface WalletCardProps {
  address: string
  userId?: string
  balance: number
  showBalance?: boolean
}

export function WalletCard({
  address,
  userId,
  balance,
  showBalance = true,
}: WalletCardProps) {
  const [reveal, setReveal] = useState(showBalance)

  const displayAddress = `${address.slice(0, 6)}...${address.slice(-4)}`
  const displayId = userId ? `${userId.slice(0, 8)}...` : 'Unknown'

  return (
    <Card className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm">

      <div className="flex items-center justify-between mb-8">

        <div className="flex items-center gap-4">
          <div className="p-3 bg-gray-50 rounded-2xl border">
            <Wallet className="w-6 h-6 text-gray-700" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Primary Wallet
            </h2>
            <p className="text-sm text-gray-500">
              Dog Coin Network
            </p>
          </div>
        </div>

        <div className="text-right">
          <div className="flex items-center justify-end gap-2 mb-1">
            <p className="text-sm text-gray-500">Balance</p>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setReveal(!reveal)}
            >
              {reveal ? <Eye size={16} /> : <EyeOff size={16} />}
            </Button>
          </div>

          <p className="text-3xl font-black text-gray-900">
            {reveal ? `${balance.toLocaleString()} 🐕` : '••••••'}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 pt-6 border-t">

        <InfoBox label="User ID" value={displayId} rawValue={userId} />
        <InfoBox label="Wallet Address" value={displayAddress} rawValue={address} />

      </div>
    </Card>
  )
}

function InfoBox({ label, value, rawValue }: any) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    if (!rawValue) return
    navigator.clipboard.writeText(rawValue)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="p-4 bg-gray-50 rounded-xl border flex items-center justify-between">
      <div>
        <p className="text-xs text-gray-500 uppercase font-semibold">
          {label}
        </p>
        <p className="font-mono text-sm text-gray-700">{value}</p>
      </div>
      {rawValue && (
        <Button variant="ghost" size="icon" onClick={handleCopy} className="h-8 w-8 shrink-0 hover:bg-gray-200">
          {copied ? <Check size={14} className="text-green-600" /> : <Copy size={14} className="text-gray-500" />}
        </Button>
      )}
    </div>
  )
}