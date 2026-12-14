<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\DashboardResource;
use App\Models\Category;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\User;

class DashboardController extends Controller
{
    public function __invoke(): DashboardResource
    {
        $revenue = OrderItem::query()
            ->selectRaw('COALESCE(SUM(quantity * unit_price), 0) as total')
            ->value('total');

        $latestOrders = Order::query()
            ->with(['user', 'orderItems.product.category'])
            ->latest()
            ->limit(5)
            ->get();

        return new DashboardResource([
            'total_users' => User::query()->count(),
            'total_categories' => Category::query()->count(),
            'total_products' => Product::query()->count(),
            'total_orders' => Order::query()->count(),
            'total_revenue' => round((float) $revenue, 2),
            'latest_orders' => $latestOrders,
        ]);
    }
}
