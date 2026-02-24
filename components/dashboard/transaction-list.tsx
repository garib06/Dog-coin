'use client'

import { ArrowDownLeft, ArrowUpRight } from 'lucide-react'
import { Card } from '@/components/ui/card'

export function TransactionList({ transactions }: any) {
  if (!transactions.length) {
    return (
      <Card className="p-10 text-center bg-white border">
        No transactions yet
      </Card>
    )
  }

  return (
    <Card className="bg-white border rounded-2xl divide-y">

      {transactions.map((tx: any) => {
        const isReceived = tx.type === 'receive' || (tx.type !== 'send' && tx.toCatUid === tx.to);

        return (
          <div key={tx.id} className="p-5 flex justify-between items-center hover:bg-gray-50">

            <div className="flex items-center gap-4">
              <div className="p-2 bg-gray-100 rounded-lg">
                {tx.type === 'send'
                  ? <ArrowUpRight className="text-red-600" />
                  : <ArrowDownLeft className="text-green-600" />
                }
              </div>

              <div>
                <div className="flex flex-col mb-1 gap-1">
                  <div className="flex gap-2 items-center">
                    <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-sm uppercase tracking-widest">
                      ID: {tx.id.slice(0, 16)}
                    </span>
                    {tx.direction && (
                      <span className="text-[9px] font-black text-indigo-500 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full uppercase tracking-widest">
                        {tx.direction}
                      </span>
                    )}
                  </div>
                  <p className="font-semibold text-gray-900">
                    {tx.description}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 font-medium">
                    {tx.type === 'send' ? 'To: ' : 'From: '}
                    <span className="font-bold text-gray-800 ml-1">
                      {tx.type === 'send' ? (tx.toName || 'Unknown User') : (tx.fromName || 'Unknown User')}
                    </span>
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono hidden sm:inline-block">
                    {tx.type === 'send' ? tx.to : tx.from}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(tx.timestamp).toLocaleString()}
                </p>
              </div>
            </div>

            <p className={`font-bold ${tx.type === 'send' ? 'text-red-600' : 'text-green-600'}`}>
              {tx.type === 'send' ? '-' : '+'}{tx.amount}
            </p>

          </div>
        )
      })}

    </Card>
  )
}