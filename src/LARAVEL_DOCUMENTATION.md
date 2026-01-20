# 📚 Dokumentasi Laravel 11 Backend API - Sistem Iuran Sampah Desa

## 📋 Daftar Isi
1. [Instalasi & Setup](#instalasi--setup)
2. [Struktur Database](#struktur-database)
3. [Models & Relationships](#models--relationships)
4. [Controllers](#controllers)
5. [Routes](#routes)
6. [Authentication](#authentication)
7. [Validation Requests](#validation-requests)
8. [API Resources](#api-resources)
9. [Seeders](#seeders)
10. [Testing API](#testing-api)

---

## 🚀 Instalasi & Setup

### 1. Install Laravel 11
```bash
composer create-project laravel/laravel iuran-sampah-backend
cd iuran-sampah-backend
```

### 2. Konfigurasi Database (.env)
```env
APP_NAME="Iuran Sampah Desa"
APP_ENV=local
APP_KEY=base64:YOUR_KEY_HERE
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=iuran_sampah_db
DB_USERNAME=root
DB_PASSWORD=

# JWT Secret (untuk authentication)
JWT_SECRET=YOUR_JWT_SECRET_HERE

# CORS Settings
FRONTEND_URL=http://localhost:3000
```

### 3. Install Dependencies
```bash
# Install Laravel Sanctum untuk API Authentication
composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"

# Install untuk CORS
composer require fruitcake/laravel-cors
```

### 4. Setup Sanctum
Di `config/sanctum.php`:
```php
'stateful' => explode(',', env('SANCTUM_STATEFUL_DOMAINS', sprintf(
    '%s%s',
    'localhost,localhost:3000,127.0.0.1,127.0.0.1:8000,::1',
    env('APP_URL') ? ','.parse_url(env('APP_URL'), PHP_URL_HOST) : ''
))),
```

---

## 🗄️ Struktur Database

### Migration Files

#### 1. Users Table (Default Laravel + Custom Fields)
```bash
php artisan make:migration add_custom_fields_to_users_table --table=users
```

**File**: `database/migrations/xxxx_add_custom_fields_to_users_table.php`
```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('phone')->nullable()->after('email');
            $table->string('nkk')->nullable()->after('phone'); // Nomor Kartu Keluarga
            $table->text('address')->nullable()->after('nkk');
            $table->string('rt', 10)->nullable()->after('address');
            $table->string('rw', 10)->nullable()->after('rt');
            $table->enum('role', ['user', 'admin'])->default('user')->after('rw');
            $table->boolean('is_active')->default(true)->after('role');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['phone', 'nkk', 'address', 'rt', 'rw', 'role', 'is_active']);
        });
    }
};
```

#### 2. Payments Table
```bash
php artisan make:migration create_payments_table
```

**File**: `database/migrations/xxxx_create_payments_table.php`
```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('payment_code')->unique(); // Kode unik pembayaran
            $table->integer('amount'); // Jumlah pembayaran
            $table->integer('months_paid')->default(1); // Jumlah bulan dibayar
            $table->string('month'); // Bulan pembayaran (format: "Januari 2024")
            $table->integer('year'); // Tahun pembayaran
            $table->enum('payment_method', ['bank', 'ewallet', 'cash'])->default('cash');
            $table->enum('status', ['pending', 'paid', 'failed'])->default('pending');
            $table->timestamp('paid_at')->nullable();
            $table->text('notes')->nullable();
            $table->string('proof_image')->nullable(); // Bukti transfer
            $table->foreignId('verified_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('verified_at')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};
```

#### 3. Payment Settings Table
```bash
php artisan make:migration create_payment_settings_table
```

**File**: `database/migrations/xxxx_create_payment_settings_table.php`
```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payment_settings', function (Blueprint $table) {
            $table->id();
            $table->integer('monthly_fee')->default(25000); // Iuran bulanan
            $table->string('bank_name')->nullable();
            $table->string('bank_account_number')->nullable();
            $table->string('bank_account_name')->nullable();
            $table->json('collection_days')->nullable(); // ["Senin", "Kamis"]
            $table->string('collection_time')->nullable(); // "07:00-09:00"
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payment_settings');
    }
};
```

#### 4. Notifications Table
```bash
php artisan make:migration create_notifications_table
```

**File**: `database/migrations/xxxx_create_notifications_table.php`
```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('notifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('title');
            $table->text('message');
            $table->enum('type', ['payment', 'reminder', 'info', 'warning'])->default('info');
            $table->boolean('is_read')->default(false);
            $table->timestamp('read_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('notifications');
    }
};
```

### Jalankan Migrations
```bash
php artisan migrate
```

---

## 🏗️ Models & Relationships

### 1. User Model
**File**: `app/Models/User.php`
```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'phone',
        'nkk',
        'address',
        'rt',
        'rw',
        'role',
        'is_active',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
        'is_active' => 'boolean',
    ];

    // Relationships
    public function payments()
    {
        return $this->hasMany(Payment::class);
    }

    public function notifications()
    {
        return $this->hasMany(Notification::class);
    }

    public function verifiedPayments()
    {
        return $this->hasMany(Payment::class, 'verified_by');
    }

    // Scopes
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeUsers($query)
    {
        return $query->where('role', 'user');
    }

    public function scopeAdmins($query)
    {
        return $query->where('role', 'admin');
    }

    // Helpers
    public function isAdmin()
    {
        return $this->role === 'admin';
    }

    public function getTotalPaidAttribute()
    {
        return $this->payments()
            ->where('status', 'paid')
            ->sum('amount');
    }

    public function getUnpaidMonthsAttribute()
    {
        return $this->payments()
            ->where('status', 'pending')
            ->count();
    }
}
```

### 2. Payment Model
**File**: `app/Models/Payment.php`
```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Payment extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'user_id',
        'payment_code',
        'amount',
        'months_paid',
        'month',
        'year',
        'payment_method',
        'status',
        'paid_at',
        'notes',
        'proof_image',
        'verified_by',
        'verified_at',
    ];

    protected $casts = [
        'paid_at' => 'datetime',
        'verified_at' => 'datetime',
    ];

    // Relationships
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function verifier()
    {
        return $this->belongsTo(User::class, 'verified_by');
    }

    // Scopes
    public function scopePaid($query)
    {
        return $query->where('status', 'paid');
    }

    public function scopePending($query)
    {
        return $query->where('status', 'pending');
    }

    public function scopeThisMonth($query)
    {
        return $query->whereMonth('created_at', now()->month)
                     ->whereYear('created_at', now()->year);
    }

    public function scopeThisYear($query)
    {
        return $query->whereYear('created_at', now()->year);
    }

    // Auto-generate payment code
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($payment) {
            if (empty($payment->payment_code)) {
                $payment->payment_code = 'PAY-' . strtoupper(uniqid());
            }
        });
    }
}
```

### 3. PaymentSetting Model
**File**: `app/Models/PaymentSetting.php`
```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PaymentSetting extends Model
{
    use HasFactory;

    protected $fillable = [
        'monthly_fee',
        'bank_name',
        'bank_account_number',
        'bank_account_name',
        'collection_days',
        'collection_time',
    ];

    protected $casts = [
        'collection_days' => 'array',
    ];

    // Get singleton setting
    public static function getSetting()
    {
        return self::firstOrCreate([], [
            'monthly_fee' => 25000,
            'collection_days' => ['Senin', 'Kamis'],
            'collection_time' => '07:00-09:00',
        ]);
    }
}
```

### 4. Notification Model
**File**: `app/Models/Notification.php`
```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Notification extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title',
        'message',
        'type',
        'is_read',
        'read_at',
    ];

    protected $casts = [
        'is_read' => 'boolean',
        'read_at' => 'datetime',
    ];

    // Relationships
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Scopes
    public function scopeUnread($query)
    {
        return $query->where('is_read', false);
    }

    public function scopeRead($query)
    {
        return $query->where('is_read', true);
    }
}
```

---

## 🎮 Controllers

### 1. AuthController
```bash
php artisan make:controller Api/AuthController
```

**File**: `app/Http/Controllers/Api/AuthController.php`
```php
<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * Register new user
     */
    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:6|confirmed',
            'phone' => 'nullable|string|max:20',
            'nkk' => 'nullable|string|max:50',
            'address' => 'nullable|string',
            'rt' => 'nullable|string|max:10',
            'rw' => 'nullable|string|max:10',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'phone' => $request->phone,
            'nkk' => $request->nkk,
            'address' => $request->address,
            'rt' => $request->rt,
            'rw' => $request->rw,
            'role' => 'user',
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Registrasi berhasil',
            'data' => [
                'user' => $user,
                'token' => $token,
            ],
        ], 201);
    }

    /**
     * Login user
     */
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Email atau password salah.'],
            ]);
        }

        if (!$user->is_active) {
            throw ValidationException::withMessages([
                'email' => ['Akun Anda tidak aktif.'],
            ]);
        }

        // Delete old tokens
        $user->tokens()->delete();

        // Create new token
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Login berhasil',
            'data' => [
                'user' => $user,
                'token' => $token,
                'role' => $user->role,
            ],
        ]);
    }

    /**
     * Logout user
     */
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'Logout berhasil',
        ]);
    }

    /**
     * Get authenticated user
     */
    public function me(Request $request)
    {
        return response()->json([
            'success' => true,
            'data' => $request->user(),
        ]);
    }
}
```

### 2. PaymentController
```bash
php artisan make:controller Api/PaymentController
```

**File**: `app/Http/Controllers/Api/PaymentController.php`
```php
<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use App\Models\PaymentSetting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PaymentController extends Controller
{
    /**
     * Get user payments history
     */
    public function index(Request $request)
    {
        $payments = $request->user()
            ->payments()
            ->orderBy('created_at', 'desc')
            ->paginate(15);

        return response()->json([
            'success' => true,
            'data' => $payments,
        ]);
    }

    /**
     * Get payment statistics
     */
    public function statistics(Request $request)
    {
        $user = $request->user();
        $currentYear = now()->year;

        $stats = [
            'total_paid' => $user->payments()->paid()->sum('amount'),
            'total_months_paid' => $user->payments()->paid()->count(),
            'unpaid_months' => $user->payments()->pending()->count(),
            'this_year_paid' => $user->payments()->paid()->thisYear()->sum('amount'),
            'last_payment' => $user->payments()->paid()->latest('paid_at')->first(),
        ];

        return response()->json([
            'success' => true,
            'data' => $stats,
        ]);
    }

    /**
     * Create new payment
     */
    public function store(Request $request)
    {
        $request->validate([
            'months_paid' => 'required|integer|min:1|max:12',
            'payment_method' => 'required|in:bank,ewallet,cash',
            'proof_image' => 'nullable|image|max:2048', // Max 2MB
            'notes' => 'nullable|string',
        ]);

        $setting = PaymentSetting::getSetting();
        $amount = $setting->monthly_fee * $request->months_paid;

        $payment = new Payment([
            'user_id' => $request->user()->id,
            'amount' => $amount,
            'months_paid' => $request->months_paid,
            'month' => now()->format('F Y'),
            'year' => now()->year,
            'payment_method' => $request->payment_method,
            'status' => 'pending',
            'notes' => $request->notes,
        ]);

        // Handle proof image upload
        if ($request->hasFile('proof_image')) {
            $path = $request->file('proof_image')->store('payments', 'public');
            $payment->proof_image = $path;
        }

        $payment->save();

        return response()->json([
            'success' => true,
            'message' => 'Pembayaran berhasil dibuat. Menunggu verifikasi admin.',
            'data' => $payment,
        ], 201);
    }

    /**
     * Get payment detail
     */
    public function show(Payment $payment)
    {
        // Check authorization
        if ($payment->user_id !== auth()->id() && !auth()->user()->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        $payment->load(['user', 'verifier']);

        return response()->json([
            'success' => true,
            'data' => $payment,
        ]);
    }

    /**
     * Cancel payment (only pending)
     */
    public function cancel(Payment $payment)
    {
        if ($payment->user_id !== auth()->id()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        if ($payment->status !== 'pending') {
            return response()->json([
                'success' => false,
                'message' => 'Hanya pembayaran pending yang bisa dibatalkan',
            ], 400);
        }

        $payment->update(['status' => 'failed']);

        return response()->json([
            'success' => true,
            'message' => 'Pembayaran berhasil dibatalkan',
        ]);
    }
}
```

### 3. AdminController
```bash
php artisan make:controller Api/AdminController
```

**File**: `app/Http/Controllers/Api/AdminController.php`
```php
<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    /**
     * Get dashboard statistics
     */
    public function dashboard()
    {
        $stats = [
            'total_households' => User::users()->active()->count(),
            'paid_this_month' => Payment::paid()->thisMonth()->distinct('user_id')->count('user_id'),
            'unpaid_this_month' => User::users()->active()->count() - Payment::paid()->thisMonth()->distinct('user_id')->count('user_id'),
            'total_revenue_month' => Payment::paid()->thisMonth()->sum('amount'),
            'total_revenue_year' => Payment::paid()->thisYear()->sum('amount'),
            'pending_payments' => Payment::pending()->count(),
        ];

        $collectionRate = $stats['total_households'] > 0 
            ? round(($stats['paid_this_month'] / $stats['total_households']) * 100, 2)
            : 0;

        $stats['collection_rate'] = $collectionRate;

        return response()->json([
            'success' => true,
            'data' => $stats,
        ]);
    }

    /**
     * Get monthly revenue trend (6 months)
     */
    public function revenueTrend()
    {
        $data = [];
        
        for ($i = 5; $i >= 0; $i--) {
            $date = now()->subMonths($i);
            $revenue = Payment::paid()
                ->whereMonth('paid_at', $date->month)
                ->whereYear('paid_at', $date->year)
                ->sum('amount');
            
            $data[] = [
                'month' => $date->format('M'),
                'revenue' => $revenue,
            ];
        }

        return response()->json([
            'success' => true,
            'data' => $data,
        ]);
    }

    /**
     * Get all payments (admin)
     */
    public function payments(Request $request)
    {
        $query = Payment::with('user')
            ->orderBy('created_at', 'desc');

        // Filter by status
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // Search by user name
        if ($request->has('search')) {
            $query->whereHas('user', function ($q) use ($request) {
                $q->where('name', 'like', '%' . $request->search . '%');
            });
        }

        $payments = $query->paginate(20);

        return response()->json([
            'success' => true,
            'data' => $payments,
        ]);
    }

    /**
     * Verify payment
     */
    public function verifyPayment(Request $request, Payment $payment)
    {
        $request->validate([
            'status' => 'required|in:paid,failed',
            'notes' => 'nullable|string',
        ]);

        $payment->update([
            'status' => $request->status,
            'verified_by' => auth()->id(),
            'verified_at' => now(),
            'paid_at' => $request->status === 'paid' ? now() : null,
            'notes' => $request->notes ?? $payment->notes,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Pembayaran berhasil diverifikasi',
            'data' => $payment,
        ]);
    }

    /**
     * Get users list
     */
    public function users(Request $request)
    {
        $query = User::users()->with('payments');

        if ($request->has('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('name', 'like', '%' . $request->search . '%')
                  ->orWhere('email', 'like', '%' . $request->search . '%')
                  ->orWhere('rt', 'like', '%' . $request->search . '%')
                  ->orWhere('rw', 'like', '%' . $request->search . '%');
            });
        }

        $users = $query->paginate(20);

        return response()->json([
            'success' => true,
            'data' => $users,
        ]);
    }

    /**
     * Get unpaid users
     */
    public function unpaidUsers()
    {
        $users = User::users()
            ->active()
            ->whereDoesntHave('payments', function ($query) {
                $query->paid()->thisMonth();
            })
            ->withCount(['payments as unpaid_months' => function ($query) {
                $query->pending();
            }])
            ->get();

        return response()->json([
            'success' => true,
            'data' => $users,
        ]);
    }
}
```

### 4. ProfileController
```bash
php artisan make:controller Api/ProfileController
```

**File**: `app/Http/Controllers/Api/ProfileController.php`
```php
<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class ProfileController extends Controller
{
    /**
     * Update profile
     */
    public function update(Request $request)
    {
        $user = $request->user();

        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $user->id,
            'phone' => 'nullable|string|max:20',
            'nkk' => 'nullable|string|max:50',
            'address' => 'nullable|string',
            'rt' => 'nullable|string|max:10',
            'rw' => 'nullable|string|max:10',
        ]);

        $user->update($request->only([
            'name', 'email', 'phone', 'nkk', 'address', 'rt', 'rw'
        ]));

        return response()->json([
            'success' => true,
            'message' => 'Profil berhasil diperbarui',
            'data' => $user,
        ]);
    }

    /**
     * Change password
     */
    public function changePassword(Request $request)
    {
        $request->validate([
            'current_password' => 'required',
            'password' => 'required|string|min:6|confirmed',
        ]);

        $user = $request->user();

        if (!Hash::check($request->current_password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Password saat ini salah',
            ], 400);
        }

        $user->update([
            'password' => Hash::make($request->password),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Password berhasil diubah',
        ]);
    }
}
```

---

## 🛣️ Routes

**File**: `routes/api.php`
```php
<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\ProfileController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Public routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // Profile
    Route::put('/profile', [ProfileController::class, 'update']);
    Route::put('/profile/password', [ProfileController::class, 'changePassword']);

    // Payments (User)
    Route::prefix('payments')->group(function () {
        Route::get('/', [PaymentController::class, 'index']);
        Route::post('/', [PaymentController::class, 'store']);
        Route::get('/statistics', [PaymentController::class, 'statistics']);
        Route::get('/{payment}', [PaymentController::class, 'show']);
        Route::post('/{payment}/cancel', [PaymentController::class, 'cancel']);
    });

    // Admin routes
    Route::middleware('admin')->prefix('admin')->group(function () {
        Route::get('/dashboard', [AdminController::class, 'dashboard']);
        Route::get('/revenue-trend', [AdminController::class, 'revenueTrend']);
        Route::get('/payments', [AdminController::class, 'payments']);
        Route::post('/payments/{payment}/verify', [AdminController::class, 'verifyPayment']);
        Route::get('/users', [AdminController::class, 'users']);
        Route::get('/unpaid-users', [AdminController::class, 'unpaidUsers']);
    });
});
```

---

## 🔒 Middleware

### Admin Middleware
```bash
php artisan make:middleware AdminMiddleware
```

**File**: `app/Http/Middleware/AdminMiddleware.php`
```php
<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        if (!$request->user() || $request->user()->role !== 'admin') {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized. Admin access only.',
            ], 403);
        }

        return $next($request);
    }
}
```

**Register middleware di** `bootstrap/app.php`:
```php
<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->alias([
            'admin' => \App\Http\Middleware\AdminMiddleware::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();
```

---

## 📦 Seeders

### DatabaseSeeder
**File**: `database/seeders/DatabaseSeeder.php`
```php
<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Payment;
use App\Models\PaymentSetting;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create Payment Settings
        PaymentSetting::create([
            'monthly_fee' => 25000,
            'bank_name' => 'Bank BRI',
            'bank_account_number' => '1234567890',
            'bank_account_name' => 'Kas Desa Pacul',
            'collection_days' => ['Senin', 'Kamis'],
            'collection_time' => '07:00-09:00',
        ]);

        // Create Admin User
        $admin = User::create([
            'name' => 'Admin Desa',
            'email' => 'admin@desa.com',
            'password' => Hash::make('password'),
            'phone' => '081234567890',
            'role' => 'admin',
            'is_active' => true,
        ]);

        // Create Regular Users
        $users = [
            [
                'name' => 'Budi Santoso',
                'email' => 'budi@email.com',
                'phone' => '081234567891',
                'nkk' => '3273010101234567',
                'address' => 'Jl. Merdeka No. 123',
                'rt' => '001',
                'rw' => '005',
            ],
            [
                'name' => 'Siti Aminah',
                'email' => 'siti@email.com',
                'phone' => '081234567892',
                'nkk' => '3273010101234568',
                'address' => 'Jl. Kemerdekaan No. 45',
                'rt' => '002',
                'rw' => '005',
            ],
            [
                'name' => 'Ahmad Yani',
                'email' => 'ahmad@email.com',
                'phone' => '081234567893',
                'nkk' => '3273010101234569',
                'address' => 'Jl. Pahlawan No. 78',
                'rt' => '003',
                'rw' => '005',
            ],
        ];

        foreach ($users as $userData) {
            $user = User::create([
                ...$userData,
                'password' => Hash::make('password'),
                'role' => 'user',
                'is_active' => true,
            ]);

            // Create payment history for each user
            $months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November'];
            
            foreach ($months as $index => $month) {
                Payment::create([
                    'user_id' => $user->id,
                    'amount' => 25000,
                    'months_paid' => 1,
                    'month' => $month . ' 2024',
                    'year' => 2024,
                    'payment_method' => collect(['bank', 'ewallet', 'cash'])->random(),
                    'status' => 'paid',
                    'paid_at' => now()->subMonths(11 - $index),
                    'verified_by' => $admin->id,
                    'verified_at' => now()->subMonths(11 - $index),
                ]);
            }

            // Create pending payment for current month
            Payment::create([
                'user_id' => $user->id,
                'amount' => 25000,
                'months_paid' => 1,
                'month' => 'Desember 2024',
                'year' => 2024,
                'payment_method' => 'bank',
                'status' => 'pending',
            ]);
        }
    }
}
```

### Run Seeders
```bash
php artisan db:seed
```

---

## 🔧 CORS Configuration

**File**: `config/cors.php`
```php
<?php

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    'allowed_methods' => ['*'],
    'allowed_origins' => [
        'http://localhost:3000',
        'http://127.0.0.1:3000',
        env('FRONTEND_URL', 'http://localhost:3000'),
    ],
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => true,
];
```

---

## 🧪 Testing API

### Menggunakan Postman/Thunder Client

#### 1. Register
```http
POST http://localhost:8000/api/register
Content-Type: application/json

{
    "name": "Test User",
    "email": "test@email.com",
    "password": "password",
    "password_confirmation": "password",
    "phone": "081234567890",
    "nkk": "3273010101234567",
    "address": "Jl. Test No. 123",
    "rt": "001",
    "rw": "005"
}
```

#### 2. Login
```http
POST http://localhost:8000/api/login
Content-Type: application/json

{
    "email": "budi@email.com",
    "password": "password"
}
```

Response:
```json
{
    "success": true,
    "message": "Login berhasil",
    "data": {
        "user": {...},
        "token": "1|xxxxxxxxxxxxxxxxxxxxx",
        "role": "user"
    }
}
```

#### 3. Get User Profile
```http
GET http://localhost:8000/api/me
Authorization: Bearer {token}
```

#### 4. Get Payment History
```http
GET http://localhost:8000/api/payments
Authorization: Bearer {token}
```

#### 5. Create Payment
```http
POST http://localhost:8000/api/payments
Authorization: Bearer {token}
Content-Type: application/json

{
    "months_paid": 2,
    "payment_method": "bank",
    "notes": "Transfer via BRI"
}
```

#### 6. Admin Dashboard (Admin Only)
```http
GET http://localhost:8000/api/admin/dashboard
Authorization: Bearer {admin_token}
```

#### 7. Verify Payment (Admin Only)
```http
POST http://localhost:8000/api/admin/payments/{payment_id}/verify
Authorization: Bearer {admin_token}
Content-Type: application/json

{
    "status": "paid",
    "notes": "Pembayaran verified"
}
```

---

## 🚀 Jalankan Server

```bash
# Development server
php artisan serve

# Atau dengan custom port
php artisan serve --port=8000

# Queue worker (jika ada jobs)
php artisan queue:work

# Schedule runner (untuk cron jobs)
php artisan schedule:work
```

---

## 📱 Integrasi dengan React Frontend

### Axios Setup di React
**File**: `src/lib/axios.js`
```javascript
import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000/api',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    withCredentials: true,
});

// Add token to requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Handle response errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;
```

### API Service Example
**File**: `src/services/authService.js`
```javascript
import api from '../lib/axios';

export const authService = {
    async login(email, password) {
        const response = await api.post('/login', { email, password });
        if (response.data.success) {
            localStorage.setItem('token', response.data.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.data.user));
        }
        return response.data;
    },

    async register(userData) {
        const response = await api.post('/register', userData);
        if (response.data.success) {
            localStorage.setItem('token', response.data.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.data.user));
        }
        return response.data;
    },

    async logout() {
        await api.post('/logout');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },

    async getProfile() {
        const response = await api.get('/me');
        return response.data;
    },
};
```

---

## 📊 Database Schema Diagram

```
┌─────────────────┐
│     users       │
├─────────────────┤
│ id (PK)         │
│ name            │
│ email (unique)  │
│ password        │
│ phone           │
│ nkk             │
│ address         │
│ rt              │
│ rw              │
│ role            │
│ is_active       │
│ created_at      │
│ updated_at      │
└────────┬────────┘
         │
         │ 1:N
         │
┌────────▼────────────────┐
│     payments            │
├─────────────────────────┤
│ id (PK)                 │
│ user_id (FK)            │
│ payment_code (unique)   │
│ amount                  │
│ months_paid             │
│ month                   │
│ year                    │
│ payment_method          │
│ status                  │
│ paid_at                 │
│ notes                   │
│ proof_image             │
│ verified_by (FK)        │
│ verified_at             │
│ created_at              │
│ updated_at              │
│ deleted_at              │
└─────────────────────────┘

┌──────────────────────┐
│  payment_settings    │
├──────────────────────┤
│ id (PK)              │
│ monthly_fee          │
│ bank_name            │
│ bank_account_number  │
│ bank_account_name    │
│ collection_days      │
│ collection_time      │
│ created_at           │
│ updated_at           │
└──────────────────────┘

┌──────────────────┐
│  notifications   │
├──────────────────┤
│ id (PK)          │
│ user_id (FK)     │
│ title            │
│ message          │
│ type             │
│ is_read          │
│ read_at          │
│ created_at       │
│ updated_at       │
└──────────────────┘
```

---

## 🔐 Security Best Practices

1. **Environment Variables**: Jangan commit file `.env` ke repository
2. **API Rate Limiting**: Tambahkan rate limiting di routes
3. **Input Validation**: Selalu validate input dari user
4. **SQL Injection**: Gunakan Eloquent ORM untuk prevent SQL injection
5. **XSS Protection**: Laravel secara default protect dari XSS
6. **CSRF Protection**: Sudah included di Sanctum
7. **Password Hashing**: Selalu gunakan `Hash::make()`

---

## 📚 Resources & Documentation

- [Laravel 11 Documentation](https://laravel.com/docs/11.x)
- [Laravel Sanctum](https://laravel.com/docs/11.x/sanctum)
- [Laravel Eloquent ORM](https://laravel.com/docs/11.x/eloquent)
- [Laravel Validation](https://laravel.com/docs/11.x/validation)
- [Laravel API Resources](https://laravel.com/docs/11.x/eloquent-resources)

---

## 💡 Tips Deployment

### Production Setup
```bash
# Optimize
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan optimize

# Set permissions
chmod -R 755 storage bootstrap/cache
```

### Environment Variables (Production)
```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://yourdomain.com

DB_CONNECTION=mysql
DB_HOST=your_production_host
DB_PORT=3306
DB_DATABASE=your_production_db
DB_USERNAME=your_production_user
DB_PASSWORD=your_production_password
```

---

## 📞 Support

Jika ada pertanyaan atau issues:
1. Periksa error logs di `storage/logs/laravel.log`
2. Jalankan `php artisan optimize:clear` untuk clear cache
3. Pastikan database connection sudah benar di `.env`

---

**Dokumentasi ini siap untuk diimplementasikan!** 🎉

Semua kode sudah lengkap dan siap pakai untuk Laravel 11. Anda tinggal copy-paste sesuai struktur file yang disebutkan.
