'use client'

import { Card } from '@/components/ui/card'
import { TransactionList } from './transaction-list'

export default function TransactionsTab({ userData }: any) {
  const transactions = userData?.wallet?.transactions || []

  return (
    <div className="space-y-6">

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

        <Stat title="Total" value={transactions.length} />
        <Stat title="Completed" value={transactions.filter((t: any) => t.status === 'completed').length} />
        <Stat title="Pending" value={transactions.filter((t: any) => t.status === 'pending').length} />
        <Stat title="Failed" value={transactions.filter((t: any) => t.status === 'failed').length} />

      </div>

      <TransactionList transactions={transactions} />

    </div>
  )
}

function Stat({ title, value }: any) {
  return (
    <Card className="p-5 bg-white border rounded-2xl shadow-sm">
      <p className="text-xs text-gray-500 uppercase font-semibold">
        {title}
      </p>
      <p className="text-2xl font-bold text-gray-900">
        {value}
      </p>
    </Card>
  )
}