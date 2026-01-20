import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle2, XCircle, Calendar, Download, Filter } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { useState } from 'react';
import { toast } from 'sonner';

export function PaymentHistory() {
  const [filterStatus, setFilterStatus] = useState<'all' | 'paid' | 'unpaid'>('all');
  
  // Mock payment history data
  const payments = [
    { id: 1, month: 'November 2024', amount: 25000, status: 'paid', date: '18 Nov 2024', method: 'Transfer Bank' },
    { id: 2, month: 'Oktober 2024', amount: 25000, status: 'paid', date: '15 Okt 2024', method: 'E-Wallet' },
    { id: 3, month: 'September 2024', amount: 25000, status: 'paid', date: '20 Sep 2024', method: 'Tunai' },
    { id: 4, month: 'Agustus 2024', amount: 25000, status: 'paid', date: '17 Agu 2024', method: 'Transfer Bank' },
    { id: 5, month: 'Juli 2024', amount: 25000, status: 'paid', date: '19 Jul 2024', method: 'E-Wallet' },
    { id: 6, month: 'Juni 2024', amount: 25000, status: 'paid', date: '16 Jun 2024', method: 'Tunai' },
    { id: 7, month: 'Mei 2024', amount: 25000, status: 'paid', date: '20 Mei 2024', method: 'Transfer Bank' },
    { id: 8, month: 'April 2024', amount: 25000, status: 'paid', date: '18 Apr 2024', method: 'E-Wallet' },
    { id: 9, month: 'Maret 2024', amount: 25000, status: 'paid', date: '15 Mar 2024', method: 'Tunai' },
    { id: 10, month: 'Februari 2024', amount: 25000, status: 'paid', date: '19 Feb 2024', method: 'Transfer Bank' },
    { id: 11, month: 'Januari 2024', amount: 25000, status: 'paid', date: '17 Jan 2024', method: 'E-Wallet' },
    { id: 12, month: 'Desember 2023', amount: 25000, status: 'unpaid', date: '-', method: '-' },
  ];

  const filteredPayments = filterStatus === 'all' 
    ? payments 
    : payments.filter(p => p.status === filterStatus);

  const paidCount = payments.filter(p => p.status === 'paid').length;
  const totalPaid = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);

  const handleDownload = () => {
    toast.success('Riwayat pembayaran berhasil diunduh!');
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
      className="space-y-5"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Summary Cards */}
      <motion.div className="grid gap-4 grid-cols-3" variants={itemVariants}>
        <motion.div whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
          <Card className="cursor-pointer hover:shadow-lg transition-all">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs">Total</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0" />
            </CardHeader>
            <CardContent>
              <div className="mt-3">
                <motion.p
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 100 }}
                  className="text-sm"
                >
                  Rp {(totalPaid / 1000).toFixed(0)}k
                </motion.p>
                <p className="text-muted-foreground mt-1 text-xs">{payments.length} bulan</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
          <Card className="cursor-pointer hover:shadow-lg transition-all">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs">Lunas</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            </CardHeader>
            <CardContent>
              <div className="mt-3">
                <motion.p
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 100, delay: 0.1 }}
                  className="text-sm"
                >
                  {paidCount} bulan
                </motion.p>
                <p className="text-muted-foreground mt-1 text-xs">2024</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
          <Card className="cursor-pointer hover:shadow-lg transition-all">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs">Belum</CardTitle>
              <XCircle className="h-4 w-4 text-red-600 flex-shrink-0" />
            </CardHeader>
            <CardContent>
              <div className="mt-3">
                <motion.p
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
                  className="text-sm"
                >
                  {payments.length - paidCount} bulan
                </motion.p>
                <p className="text-muted-foreground mt-1 text-xs">Tunggak</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Filter and Download */}
      <motion.div 
        className="flex gap-2 flex-wrap items-center"
        variants={itemVariants}
      >
        <div className="flex gap-2 flex-1">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant={filterStatus === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterStatus('all')}
              className={filterStatus === 'all' ? 'bg-green-600 hover:bg-green-700' : ''}
            >
              Semua
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant={filterStatus === 'paid' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterStatus('paid')}
              className={filterStatus === 'paid' ? 'bg-green-600 hover:bg-green-700' : ''}
            >
              Lunas
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant={filterStatus === 'unpaid' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterStatus('unpaid')}
              className={filterStatus === 'unpaid' ? 'bg-green-600 hover:bg-green-700' : ''}
            >
              Belum
            </Button>
          </motion.div>
        </div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button variant="outline" size="sm" onClick={handleDownload}>
            <Download className="w-4 h-4" />
          </Button>
        </motion.div>
      </motion.div>

      {/* Payment History List */}
      <motion.div variants={itemVariants}>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle>Riwayat Pembayaran</CardTitle>
            <CardDescription>Daftar lengkap pembayaran iuran sampah</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredPayments.map((payment, index) => (
                <motion.div
                  key={payment.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ x: 5, backgroundColor: "#f8fafc" }}
                  className="flex items-center justify-between border-b pb-4 last:border-0 rounded-lg p-2 cursor-pointer"
                >
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <motion.div 
                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        payment.status === 'paid' ? 'bg-green-100' : 'bg-red-100'
                      }`}
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.3 }}
                    >
                      {payment.status === 'paid' ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600" />
                      )}
                    </motion.div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate">{payment.month}</p>
                      <p className="text-muted-foreground mt-1">{payment.date}</p>
                      {payment.method !== '-' && (
                        <p className="text-muted-foreground mt-1 truncate">{payment.method}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0 ml-2">
                    <p>Rp {payment.amount.toLocaleString('id-ID')}</p>
                    {payment.status === 'paid' ? (
                      <Badge className="mt-2 bg-green-600 text-xs">Lunas</Badge>
                    ) : (
                      <Badge variant="destructive" className="mt-2 text-xs">Belum</Badge>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}