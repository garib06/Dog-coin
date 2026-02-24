'use client';

import { useAuth } from '@/lib/auth-context';
import { ProtectedRoute } from '@/components/protected-route';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import WalletTab from '@/components/dashboard/wallet-tab';
import SendToCatTab from '@/components/dashboard/send-to-cat-tab';
import TransactionsTab from '@/components/dashboard/transactions-tab';
import AdminTab from '@/components/dashboard/admin-tab';
import DashboardHeader from '@/components/dashboard/dashboard-header';
import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface WalletInfo {
  balance: number;
  totalSent: number;
  totalReceived: number;
  transactions: Array<{
    id: string;
    type: 'send' | 'receive';
    amount: number;
    to?: string;
    from?: string;
    timestamp: number;
    status: 'pending' | 'completed' | 'failed';
    description: string;
  }>;
}

interface UserData {
  name: string;
  email: string;
  isAdmin: boolean;
  createdAt: any;
  isFrozen: boolean;
  wallet?: WalletInfo;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const unsubscribe = onSnapshot(
      doc(db, 'users', user.uid),
      (doc) => {
        if (doc.exists()) {
          setUserData(doc.data() as UserData);
        }
        setLoading(false);
      },
      (err) => {
        console.error('Failed to fetch user data:', err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">

        <DashboardHeader user={user} userData={userData} />

        <div className="max-w-7xl mx-auto px-4 py-10">

          <Tabs defaultValue="wallet" className="w-full">

            {/* Tabs */}
            <TabsList className="bg-white p-1 rounded-2xl shadow-sm border border-gray-100 mb-8 inline-flex">

              <TabsTrigger
                value="wallet"
                className="px-6 py-3 rounded-xl font-semibold
                data-[state=active]:bg-gray-900
                data-[state=active]:text-white
                data-[state=active]:shadow-lg
                transition-all"
              >
                Wallet
              </TabsTrigger>

              <TabsTrigger
                value="send"
                className="px-6 py-3 rounded-xl font-semibold
                data-[state=active]:bg-gray-900
                data-[state=active]:text-white
                data-[state=active]:shadow-lg
                transition-all"
              >
                Send
              </TabsTrigger>

              <TabsTrigger
                value="transactions"
                className="px-6 py-3 rounded-xl font-semibold
                data-[state=active]:bg-gray-900
                data-[state=active]:text-white
                data-[state=active]:shadow-lg
                transition-all"
              >
                Activity
              </TabsTrigger>

              {userData?.isAdmin && (
                <TabsTrigger
                  value="admin"
                  className="px-6 py-3 rounded-xl font-semibold
                  data-[state=active]:bg-gray-900
                  data-[state=active]:text-white
                  data-[state=active]:shadow-lg
                  transition-all"
                >
                  Admin
                </TabsTrigger>
              )}

            </TabsList>

            {/* Wallet */}
            <TabsContent value="wallet" className="mt-0">
              <WalletTab
                user={user}
                loading={loading}
                userData={userData}
              />
            </TabsContent>

            {/* Send */}
            <TabsContent value="send" className="mt-0">
              <SendToCatTab
                user={user}
                balance={userData?.wallet?.balance || 0}
                userData={userData}
              />
            </TabsContent>

            {/* Transactions */}
            <TabsContent value="transactions" className="mt-0">
              <TransactionsTab
                user={user}
                userData={userData}
              />
            </TabsContent>

            {/* Admin */}
            {userData?.isAdmin && (
              <TabsContent value="admin" className="mt-0">
                <AdminTab />
              </TabsContent>
            )}

          </Tabs>
        </div>
      </div>
    </ProtectedRoute>
  );
}