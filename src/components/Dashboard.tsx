import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Calendar, CreditCard, AlertCircle, CheckCircle2, Trash2, TrendingUp } from 'lucide-react';
import { PaymentDialog } from './PaymentDialog';
import { useState } from 'react';
import { motion } from 'motion/react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function Dashboard() {
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  
  // Mock data
  const currentMonth = 'Desember 2024';
  const monthlyFee = 25000;
  const paymentStatus = 'pending'; // 'paid' or 'pending'
  const nextPaymentDate = '20 Desember 2024';
  const unpaidMonths = 2;

  // Chart data
  const paymentTrend = [
    { month: 'Jul', amount: 25000 },
    { month: 'Agu', amount: 25000 },
    { month: 'Sep', amount: 25000 },
    { month: 'Okt', amount: 25000 },
    { month: 'Nov', amount: 25000 },
    { month: 'Des', amount: 0 },
  ];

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
      {/* Alert for unpaid dues */}
      {paymentStatus === 'pending' && (
        <motion.div variants={itemVariants}>
          <Alert variant="destructive" className="border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Anda memiliki {unpaidMonths} bulan iuran yang belum dibayar. Total: Rp {(monthlyFee * unpaidMonths).toLocaleString('id-ID')}
            </AlertDescription>
          </Alert>
        </motion.div>
      )}

      {/* Status Cards */}
      <motion.div className="grid gap-4 grid-cols-2" variants={itemVariants}>
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="col-span-2">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle>Status Iuran Bulan Ini</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            </CardHeader>
            <CardContent>
              <div className="mt-4">
                <p className="text-muted-foreground">{currentMonth}</p>
                {paymentStatus === 'paid' ? (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                    <Badge className="mt-2 bg-green-600">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Lunas
                    </Badge>
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ scale: 0 }} 
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <Badge variant="destructive" className="mt-2">
                      <AlertCircle className="w-3 h-3 mr-1" />
                      Belum Dibayar
                    </Badge>
                  </motion.div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle>Iuran Bulanan</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            </CardHeader>
            <CardContent>
              <div className="mt-4">
                <motion.p
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 100 }}
                >
                  Rp {monthlyFee.toLocaleString('id-ID')}
                </motion.p>
                <p className="text-muted-foreground mt-1">per bulan</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle>Jadwal</CardTitle>
              <Trash2 className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            </CardHeader>
            <CardContent>
              <div className="mt-4">
                <p>Senin & Kamis</p>
                <p className="text-muted-foreground mt-1">07.00 - 09.00</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Payment Trend Chart */}
      <motion.div variants={itemVariants}>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              Tren Pembayaran
            </CardTitle>
            <CardDescription>6 bulan terakhir</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={paymentTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  formatter={(value: number) => `Rp ${value.toLocaleString('id-ID')}`}
                />
                <Bar dataKey="amount" fill="#16a34a" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Payment Info */}
      <motion.div variants={itemVariants}>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle>Informasi Pembayaran</CardTitle>
            <CardDescription>Detail iuran sampah Anda</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <motion.div 
              className="flex justify-between items-center border-b pb-4"
              whileHover={{ x: 5 }}
            >
              <div>
                <p className="text-muted-foreground">Jatuh Tempo Pembayaran</p>
                <p className="mt-1">{nextPaymentDate}</p>
              </div>
              <Badge variant="outline">
                <Calendar className="w-3 h-3 mr-1" />
                {unpaidMonths} bulan
              </Badge>
            </motion.div>

            <motion.div 
              className="flex justify-between items-center border-b pb-4"
              whileHover={{ x: 5 }}
            >
              <div>
                <p className="text-muted-foreground">Total Tagihan</p>
                <motion.p 
                  className="mt-1"
                  initial={{ scale: 1 }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                >
                  Rp {(monthlyFee * unpaidMonths).toLocaleString('id-ID')}
                </motion.p>
              </div>
            </motion.div>

            <div className="space-y-2">
              <p className="text-muted-foreground">Metode Pembayaran:</p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-2">
                <li>Transfer Bank (BRI, BCA, Mandiri)</li>
                <li>Tunai ke RT/RW</li>
                <li>E-Wallet (GoPay, OVO, Dana)</li>
              </ul>
            </div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button 
                className="w-full bg-green-600 hover:bg-green-700" 
                size="lg"
                onClick={() => setShowPaymentDialog(true)}
              >
                Bayar Sekarang
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Stats */}
      <motion.div variants={itemVariants}>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle>Statistik Tahun Ini</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                className="text-center p-4 bg-green-50 rounded-lg cursor-pointer"
                whileHover={{ scale: 1.05, backgroundColor: "#dcfce7" }}
                whileTap={{ scale: 0.95 }}
              >
                <p className="text-muted-foreground">Total Dibayar</p>
                <motion.p 
                  className="mt-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  Rp {(monthlyFee * 10).toLocaleString('id-ID')}
                </motion.p>
              </motion.div>
              <motion.div 
                className="text-center p-4 bg-orange-50 rounded-lg cursor-pointer"
                whileHover={{ scale: 1.05, backgroundColor: "#ffedd5" }}
                whileTap={{ scale: 0.95 }}
              >
                <p className="text-muted-foreground">Belum Dibayar</p>
                <motion.p 
                  className="mt-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  Rp {(monthlyFee * unpaidMonths).toLocaleString('id-ID')}
                </motion.p>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <PaymentDialog 
        open={showPaymentDialog} 
        onOpenChange={setShowPaymentDialog}
        amount={monthlyFee * unpaidMonths}
        months={unpaidMonths}
      />
    </motion.div>
  );
}