import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Avatar, AvatarFallback } from './ui/avatar';
import { User, Home, MapPin, Phone, Mail, Edit, Save, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

export function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  
  // Mock user data
  const [userData, setUserData] = useState({
    name: 'Budi Santoso',
    nkk: '3273010101234567',
    address: 'Jl. Merdeka No. 123',
    rt: '001',
    rw: '005',
    phone: '081234567890',
    email: 'budi.santoso@email.com',
  });

  const handleSave = () => {
    setIsEditing(false);
    toast.success('Profil berhasil diperbarui!');
  };

  const handleCancel = () => {
    setIsEditing(false);
    toast.info('Perubahan dibatalkan');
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
      {/* Profile Header */}
      <motion.div variants={itemVariants}>
        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Avatar className="w-20 h-20 cursor-pointer">
                  <AvatarFallback className="bg-gradient-to-br from-green-600 to-green-700 text-white">
                    <User className="w-10 h-10" />
                  </AvatarFallback>
                </Avatar>
              </motion.div>
              <div className="flex-1 min-w-0">
                <motion.h2
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="truncate"
                >
                  {userData.name}
                </motion.h2>
                <motion.p 
                  className="text-muted-foreground mt-1"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  RT {userData.rt} / RW {userData.rw}
                </motion.p>
              </div>
              <AnimatePresence mode="wait">
                {!isEditing ? (
                  <motion.div
                    key="edit"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-shrink-0"
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsEditing(true)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="cancel"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex gap-2 flex-shrink-0"
                  >
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCancel}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Personal Information */}
      <motion.div variants={itemVariants}>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle>Informasi Pribadi</CardTitle>
            <CardDescription>Data kepala keluarga dan alamat</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <motion.div 
              className="space-y-2"
              whileHover={{ x: isEditing ? 0 : 5 }}
            >
              <Label htmlFor="name">Nama Lengkap</Label>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <Input
                  id="name"
                  value={userData.name}
                  disabled={!isEditing}
                  onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                  className={isEditing ? 'border-green-300 focus:border-green-500' : ''}
                />
              </div>
            </motion.div>

            <motion.div 
              className="space-y-2"
              whileHover={{ x: isEditing ? 0 : 5 }}
            >
              <Label htmlFor="nkk">Nomor Kartu Keluarga</Label>
              <div className="flex items-center gap-2">
                <Home className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <Input
                  id="nkk"
                  value={userData.nkk}
                  disabled={!isEditing}
                  onChange={(e) => setUserData({ ...userData, nkk: e.target.value })}
                  className={isEditing ? 'border-green-300 focus:border-green-500' : ''}
                />
              </div>
            </motion.div>

            <motion.div 
              className="space-y-2"
              whileHover={{ x: isEditing ? 0 : 5 }}
            >
              <Label htmlFor="address">Alamat</Label>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <Input
                  id="address"
                  value={userData.address}
                  disabled={!isEditing}
                  onChange={(e) => setUserData({ ...userData, address: e.target.value })}
                  className={isEditing ? 'border-green-300 focus:border-green-500' : ''}
                />
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                className="space-y-2"
                whileHover={{ x: isEditing ? 0 : 5 }}
              >
                <Label htmlFor="rt">RT</Label>
                <Input
                  id="rt"
                  value={userData.rt}
                  disabled={!isEditing}
                  onChange={(e) => setUserData({ ...userData, rt: e.target.value })}
                  className={isEditing ? 'border-green-300 focus:border-green-500' : ''}
                />
              </motion.div>
              <motion.div 
                className="space-y-2"
                whileHover={{ x: isEditing ? 0 : 5 }}
              >
                <Label htmlFor="rw">RW</Label>
                <Input
                  id="rw"
                  value={userData.rw}
                  disabled={!isEditing}
                  onChange={(e) => setUserData({ ...userData, rw: e.target.value })}
                  className={isEditing ? 'border-green-300 focus:border-green-500' : ''}
                />
              </motion.div>
            </div>

            <AnimatePresence>
              {isEditing && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button onClick={handleSave} className="w-full bg-green-600 hover:bg-green-700">
                    <Save className="w-4 h-4 mr-2" />
                    Simpan Perubahan
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>

      {/* Contact Information */}
      <motion.div variants={itemVariants}>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle>Informasi Kontak</CardTitle>
            <CardDescription>Nomor telepon dan email</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <motion.div 
              className="space-y-2"
              whileHover={{ x: isEditing ? 0 : 5 }}
            >
              <Label htmlFor="phone">Nomor Telepon</Label>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <Input
                  id="phone"
                  value={userData.phone}
                  disabled={!isEditing}
                  onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
                  className={isEditing ? 'border-green-300 focus:border-green-500' : ''}
                />
              </div>
            </motion.div>

            <motion.div 
              className="space-y-2"
              whileHover={{ x: isEditing ? 0 : 5 }}
            >
              <Label htmlFor="email">Email</Label>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <Input
                  id="email"
                  type="email"
                  value={userData.email}
                  disabled={!isEditing}
                  onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                  className={isEditing ? 'border-green-300 focus:border-green-500' : ''}
                />
              </div>
            </motion.div>

            <AnimatePresence>
              {isEditing && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button onClick={handleSave} className="w-full bg-green-600 hover:bg-green-700">
                    <Save className="w-4 h-4 mr-2" />
                    Simpan Perubahan
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>

      {/* Service Information */}
      <motion.div variants={itemVariants}>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle>Informasi Layanan</CardTitle>
            <CardDescription>Detail layanan pengangkutan sampah</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <motion.div 
                className="flex justify-between py-2 border-b"
                whileHover={{ x: 5, backgroundColor: "#f8fafc" }}
              >
                <span className="text-muted-foreground">Iuran Bulanan</span>
                <span>Rp 25.000</span>
              </motion.div>
              <motion.div 
                className="flex justify-between py-2 border-b"
                whileHover={{ x: 5, backgroundColor: "#f8fafc" }}
              >
                <span className="text-muted-foreground">Jadwal Pengangkutan</span>
                <span>Senin & Kamis</span>
              </motion.div>
              <motion.div 
                className="flex justify-between py-2 border-b"
                whileHover={{ x: 5, backgroundColor: "#f8fafc" }}
              >
                <span className="text-muted-foreground">Jam Pengangkutan</span>
                <span>07.00 - 09.00</span>
              </motion.div>
              <motion.div 
                className="flex justify-between py-2"
                whileHover={{ x: 5, backgroundColor: "#f8fafc" }}
              >
                <span className="text-muted-foreground">Status Layanan</span>
                <motion.span 
                  className="text-green-600"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Aktif
                </motion.span>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}