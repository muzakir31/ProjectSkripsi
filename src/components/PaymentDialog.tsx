import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Card, CardContent } from './ui/card';
import { Building2, Wallet, CreditCard, CheckCircle2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

interface PaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  amount: number;
  months: number;
}

export function PaymentDialog({ open, onOpenChange, amount, months }: PaymentDialogProps) {
  const [paymentMethod, setPaymentMethod] = useState('bank');
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);
    toast.loading('Memproses pembayaran...', { id: 'payment' });
    
    // Mock payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
      toast.success('Pembayaran berhasil!', { id: 'payment' });
    }, 2000);
  };

  const resetDialog = () => {
    setPaymentSuccess(false);
    setPaymentMethod('bank');
    setIsProcessing(false);
    onOpenChange(false);
  };

  if (paymentSuccess) {
    return (
      <Dialog open={open} onOpenChange={resetDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-center">Pembayaran Berhasil!</DialogTitle>
          </DialogHeader>
          <motion.div 
            className="flex flex-col items-center py-6 space-y-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div 
              className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ 
                type: "spring",
                stiffness: 200,
                delay: 0.2
              }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4 }}
              >
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </motion.div>
            </motion.div>
            <motion.p 
              className="text-center text-muted-foreground"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              Pembayaran Anda sebesar Rp {amount.toLocaleString('id-ID')} telah diterima
            </motion.p>
            <motion.div
              className="w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <Button onClick={resetDialog} className="w-full">
                Selesai
              </Button>
            </motion.div>
          </motion.div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Bayar Iuran Sampah</DialogTitle>
          <DialogDescription>
            Pilih metode pembayaran untuk melanjutkan
          </DialogDescription>
        </DialogHeader>

        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {/* Payment Summary */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="bg-slate-50">
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Jumlah Bulan</span>
                    <motion.span
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      {months} bulan
                    </motion.span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Tagihan</span>
                    <motion.span
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      Rp {amount.toLocaleString('id-ID')}
                    </motion.span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Payment Methods */}
          <div className="space-y-4">
            <Label>Metode Pembayaran</Label>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <motion.div
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <div className={`flex items-center space-x-3 border rounded-lg p-4 cursor-pointer transition-all ${
                  paymentMethod === 'bank' ? 'bg-blue-50 border-blue-300' : 'hover:bg-slate-50'
                }`}>
                  <RadioGroupItem value="bank" id="bank" />
                  <Label htmlFor="bank" className="flex items-center gap-3 cursor-pointer flex-1">
                    <Building2 className="w-5 h-5 text-blue-600" />
                    <div>
                      <p>Transfer Bank</p>
                      <p className="text-muted-foreground">BRI, BCA, Mandiri</p>
                    </div>
                  </Label>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <div className={`flex items-center space-x-3 border rounded-lg p-4 cursor-pointer transition-all ${
                  paymentMethod === 'ewallet' ? 'bg-purple-50 border-purple-300' : 'hover:bg-slate-50'
                }`}>
                  <RadioGroupItem value="ewallet" id="ewallet" />
                  <Label htmlFor="ewallet" className="flex items-center gap-3 cursor-pointer flex-1">
                    <Wallet className="w-5 h-5 text-purple-600" />
                    <div>
                      <p>E-Wallet</p>
                      <p className="text-muted-foreground">GoPay, OVO, Dana</p>
                    </div>
                  </Label>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className={`flex items-center space-x-3 border rounded-lg p-4 cursor-pointer transition-all ${
                  paymentMethod === 'cash' ? 'bg-green-50 border-green-300' : 'hover:bg-slate-50'
                }`}>
                  <RadioGroupItem value="cash" id="cash" />
                  <Label htmlFor="cash" className="flex items-center gap-3 cursor-pointer flex-1">
                    <CreditCard className="w-5 h-5 text-green-600" />
                    <div>
                      <p>Tunai</p>
                      <p className="text-muted-foreground">Bayar ke RT/RW</p>
                    </div>
                  </Label>
                </div>
              </motion.div>
            </RadioGroup>
          </div>

          {/* Action Buttons */}
          <motion.div 
            className="flex gap-2"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Button 
              variant="outline" 
              onClick={() => onOpenChange(false)} 
              className="flex-1"
              disabled={isProcessing}
            >
              Batal
            </Button>
            <Button 
              onClick={handlePayment} 
              className="flex-1 bg-green-600 hover:bg-green-700"
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Memproses...
                </>
              ) : (
                'Lanjutkan'
              )}
            </Button>
          </motion.div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}