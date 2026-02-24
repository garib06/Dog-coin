'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

export default function AdminTab() {

  const [amount, setAmount] = useState('')

  return (
    <div className="grid md:grid-cols-2 gap-6">

      <Card className="p-6 bg-white border rounded-2xl shadow-sm space-y-4">

        <h2 className="text-lg font-bold text-gray-900">
          Mint Coins
        </h2>

        <input
          className="border rounded-lg px-3 py-2 w-full"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <Button className="bg-green-600 hover:bg-green-700 text-white">
          Add Coins
        </Button>

      </Card>

      <Card className="p-6 bg-white border rounded-2xl shadow-sm space-y-4">

        <h2 className="text-lg font-bold text-gray-900">
          Burn Coins
        </h2>

        <input
          className="border rounded-lg px-3 py-2 w-full"
          placeholder="Amount"
        />

        <Button className="bg-red-600 hover:bg-red-700 text-white">
          Remove Coins
        </Button>

      </Card>

    </div>
  )
}