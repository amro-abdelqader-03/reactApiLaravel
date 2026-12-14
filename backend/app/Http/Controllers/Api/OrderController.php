<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\OrderResource;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class OrderController extends Controller
{
    private const STATUSES = ['pending', 'paid', 'shipped', 'completed', 'cancelled'];

    public function index(Request $request)
    {
        $orders = Order::query()->with(['user', 'orderItems.product.category'])->latest()
            ->paginate(min(max((int) $request->query('per_page', 15), 1), 100));

        return OrderResource::collection($orders);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'user_id' => ['required', 'exists:users,id'],
            'status' => ['sometimes', Rule::in(self::STATUSES)],
        ]);

        $order = Order::create($data)->load(['user', 'orderItems.product.category']);

        return (new OrderResource($order))->response()->setStatusCode(201);
    }

    public function show(Order $order): OrderResource
    {
        return new OrderResource($order->load(['user', 'orderItems.product.category']));
    }

    public function update(Request $request, Order $order): OrderResource
    {
        $data = $request->validate([
            'user_id' => ['sometimes', 'required', 'exists:users,id'],
            'status' => ['sometimes', 'required', Rule::in(self::STATUSES)],
        ]);

        $order->update($data);

        return new OrderResource($order->refresh()->load(['user', 'orderItems.product.category']));
    }

    public function destroy(Order $order)
    {
        $order->delete();

        return response()->json(null, 204);
    }
}
