import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Users, DollarSign, CheckCircle2, AlertTriangle, Search, Download, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

export function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data for admin dashboard
  const stats = {
    totalHouseholds: 245,
    paidThisMonth: 198,
    unpaidThisMonth: 47,
    totalRevenue: 4950000,
    collectionRate: 80.8,
  };

  const pieData = [
    { name: 'Sudah Bayar', value: stats.paidThisMonth, color: '#16a34a' },
    { name: 'Belum Bayar', value: stats.unpaidThisMonth, color: '#ea580c' },
  ];

  const monthlyRevenue = [
    { month: 'Jul', revenue: 5800000 },
    { month: 'Agu', revenue: 5950000 },
    { month: 'Sep', revenue: 6100000 },
    { month: 'Okt', revenue: 5700000 },
    { month: 'Nov', revenue: 6050000 },
    { month: 'Des', revenue: 4950000 },
  ];

  const recentPayments = [
    { id: 1, name: 'Budi Santoso', rt: '001', rw: '005', amount: 50000, date: '7 Des 2024', status: 'paid' },
    { id: 2, name: 'Siti Aminah', rt: '002', rw: '005', amount: 25000, date: '7 Des 2024', status: 'paid' },
    { id: 3, name: 'Ahmad Yani', rt: '003', rw: '005', amount: 75000, date: '6 Des 2024', status: 'paid' },
    { id: 4, name: 'Dewi Lestari', rt: '001', rw: '006', amount: 25000, date: '6 Des 2024', status: 'paid' },
    { id: 5, name: 'Eko Prasetyo', rt: '002', rw: '006', amount: 50000, date: '5 Des 2024', status: 'paid' },
  ];

  const unpaidList = [
    { id: 1, name: 'Joko Widodo', rt: '004', rw: '007', months: 3, total: 75000 },
    { id: 2, name: 'Sri Mulyani', rt: '001', rw: '007', months: 2, total: 50000 },
    { id: 3, name: 'Bambang Susilo', rt: '003', rw: '008', months: 1, total: 25000 },
    { id: 4, name: 'Rini Soemarno', rt: '002', rw: '008', months: 2, total: 50000 },
    { id: 5, name: 'Luhut Panjaitan', rt: '004', rw: '008', months: 1, total: 25000 },
  ];

  const handleDownload = () => {
    toast.success('Laporan berhasil diekspor!');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <motion.div 
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div 
        className="flex justify-between items-center"
        variants={itemVariants}
      >
        <div>
          <motion.h2
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            Dashboard Admin
          </motion.h2>
          <motion.p 
            className="text-muted-foreground mt-1"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            Kelola iuran sampah desa
          </motion.p>
        </div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button className="bg-green-600 hover:bg-green-700" onClick={handleDownload}>
            <Download className="w-4 h-4 mr-2" />
            Ekspor Laporan
          </Button>
        </motion.div>
      </motion.div>

      {/* Statistics Cards */}
      <motion.div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4" variants={itemVariants}>
        <motion.div whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
          <Card className="cursor-pointer hover:shadow-lg transition-all">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle>Total KK</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="mt-4">
                <motion.p
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 100 }}
                >
                  {stats.totalHouseholds} KK
                </motion.p>
                <p className="text-muted-foreground mt-1">Terdaftar</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
          <Card className="cursor-pointer hover:shadow-lg transition-all">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle>Sudah Bayar</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="mt-4">
                <motion.p
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 100, delay: 0.1 }}
                >
                  {stats.paidThisMonth} KK
                </motion.p>
                <p className="text-muted-foreground mt-1">Bulan ini</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
          <Card className="cursor-pointer hover:shadow-lg transition-all">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle>Belum Bayar</CardTitle>
              <AlertTriangle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="mt-4">
                <motion.p
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
                >
                  {stats.unpaidThisMonth} KK
                </motion.p>
                <p className="text-muted-foreground mt-1">Menunggak</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
          <Card className="cursor-pointer hover:shadow-lg transition-all">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle>Pendapatan</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="mt-4">
                <motion.p
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 100, delay: 0.3 }}
                >
                  Rp {stats.totalRevenue.toLocaleString('id-ID')}
                </motion.p>
                <p className="text-muted-foreground mt-1">Bulan ini</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Charts */}
      <div className="grid gap-6 md:grid-cols-2">
        <motion.div variants={itemVariants}>
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>Status Pembayaran</CardTitle>
              <CardDescription>Distribusi pembayaran bulan ini</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                Pendapatan Bulanan
              </CardTitle>
              <CardDescription>6 bulan terakhir</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={monthlyRevenue}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value: number) => `Rp ${value.toLocaleString('id-ID')}`} />
                  <Bar dataKey="revenue" fill="#16a34a" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Collection Rate */}
      <motion.div variants={itemVariants}>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle>Tingkat Penagihan</CardTitle>
            <CardDescription>Persentase pembayaran bulan ini</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Progress</span>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {stats.collectionRate}%
                </motion.span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden">
                <motion.div
                  className="bg-green-600 h-4 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${stats.collectionRate}%` }}
                  transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Payments */}
        <motion.div variants={itemVariants}>
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>Pembayaran Terbaru</CardTitle>
              <CardDescription>5 pembayaran terakhir</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentPayments.map((payment, index) => (
                  <motion.div 
                    key={payment.id} 
                    className="flex items-center justify-between border-b pb-3 last:border-0 rounded-lg p-2 cursor-pointer"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5, backgroundColor: "#f0fdf4" }}
                  >
                    <div>
                      <p>{payment.name}</p>
                      <p className="text-muted-foreground mt-1">
                        RT {payment.rt}/RW {payment.rw}
                      </p>
                      <p className="text-muted-foreground">{payment.date}</p>
                    </div>
                    <div className="text-right">
                      <p>Rp {payment.amount.toLocaleString('id-ID')}</p>
                      <Badge className="mt-1 bg-green-600">Lunas</Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Unpaid List */}
        <motion.div variants={itemVariants}>
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>Daftar Tunggakan</CardTitle>
              <CardDescription>Warga yang belum membayar</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Cari nama atau RT/RW..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
                {unpaidList.map((item, index) => (
                  <motion.div 
                    key={item.id} 
                    className="flex items-center justify-between border-b pb-3 last:border-0 rounded-lg p-2 cursor-pointer"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5, backgroundColor: "#fef2f2" }}
                  >
                    <div>
                      <p>{item.name}</p>
                      <p className="text-muted-foreground mt-1">
                        RT {item.rt}/RW {item.rw}
                      </p>
                      <p className="text-muted-foreground">{item.months} bulan</p>
                    </div>
                    <div className="text-right">
                      <p>Rp {item.total.toLocaleString('id-ID')}</p>
                      <Badge variant="destructive" className="mt-1">Tunggakan</Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}