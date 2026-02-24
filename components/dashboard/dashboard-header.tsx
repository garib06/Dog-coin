'use client';

import { useAuth } from '@/lib/auth-context';
import { Coins, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DashboardHeaderProps {
  user: any;
  userData: any;
}

export default function DashboardHeader({ user, userData }: DashboardHeaderProps) {
  const { signOut } = useAuth();

  return (
    <header className="border-b bg-white">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

        <div className="flex items-center gap-3">
          <Coins className="w-7 h-7 text-orange-600" />

          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Dog Coin Wallet
            </h1>
            <p className="text-sm text-gray-500">
              {userData?.name || user?.email}
            </p>
          </div>
        </div>

        <Button variant="outline" onClick={signOut}>
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </Button>

      </div>
    </header>
  );
}