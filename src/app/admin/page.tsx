import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, FileText, Settings, DollarSign } from 'lucide-react';
import Link from 'next/link'; // Added Link import

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold text-fairgo-neon mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-fairgo-dark-background border-fairgo-blue/20 shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-2xl font-medium text-fairgo-blue">Total Users</CardTitle>
            <Users className="h-6 w-6 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-fairgo-neon">2,350</div>
            <p className="text-xs text-gray-500">+20.1% from last month</p>
          </CardContent>
        </Card>

        <Card className="bg-fairgo-dark-background border-fairgo-blue/20 shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-2xl font-medium text-fairgo-blue">New Applications</CardTitle>
            <FileText className="h-6 w-6 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-fairgo-neon">12</div>
            <p className="text-xs text-gray-500">+3 since last week</p>
          </CardContent>
        </Card>

        <Card className="bg-fairgo-dark-background border-fairgo-blue/20 shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-2xl font-medium text-fairgo-blue">Revenue</CardTitle>
            <DollarSign className="h-6 w-6 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-fairgo-neon">Rs. 45,231</div>
            <p className="text-xs text-gray-500">+15.5% from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-10">
        <h2 className="text-3xl font-bold text-fairgo-blue mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="bg-fairgo-dark-background border-fairgo-blue/20 shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]">
            <CardHeader>
              <CardTitle className="text-xl font-medium text-fairgo-neon">Manage Applications</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400">Review and process partnership applications.</p>
              <Link href="/admin/applications" className="text-fairgo-blue hover:text-fairgo-neon mt-2 inline-block">
                Go to Applications &rarr;
              </Link>
            </CardContent>
          </Card>
          <Card className="bg-fairgo-dark-background border-fairgo-blue/20 shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]">
            <CardHeader>
              <CardTitle className="text-xl font-medium text-fairgo-neon">Edit Site Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400">Update logo, name, menus, and other site elements.</p>
              <Link href="/admin/settings" className="text-fairgo-blue hover:text-fairgo-neon mt-2 inline-block">
                Go to Settings &rarr;
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}