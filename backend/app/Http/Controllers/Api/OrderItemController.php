<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\OrderItemResource;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\Request;

class OrderItemController extends Controller
{
    public function index(Request $request)
    {
        $items = OrderItem::query()->with(['order.user', 'product.category'])->latest()
            ->paginate(min(max((int) $request->query('per_page', 15), 1), 100));

        return OrderItemResource::collection($items);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'order_id' => ['required', 'exists:orders,id'],
            'product_id' => ['required', 'exists:products,id'],
            'quantity' => ['required', 'integer', 'min:1'],
        ]);

        $data['unit_price'] = Product::query()->findOrFail($data['product_id'])->price;
        $item = OrderItem::create($data)->load(['order.user', 'product.category']);

        return (new OrderItemResource($item))->response()->setStatusCode(201);
    }

    public function show(OrderItem $orderItem): OrderItemResource
    {
        return new OrderItemResource($orderItem->load(['order.user', 'product.category']));
    }

    public function update(Request $request, OrderItem $orderItem): OrderItemResource
    {
        $data = $request->validate([
            'order_id' => ['sometimes', 'required', 'exists:orders,id'],
            'product_id' => ['sometimes', 'required', 'exists:products,id'],
            'quantity' => ['sometimes', 'required', 'integer', 'min:1'],
        ]);

        if (isset($data['product_id']) && (int) $data['product_id'] !== (int) $orderItem->product_id) {
            $data['unit_price'] = Product::query()->findOrFail($data['product_id'])->price;
        }

        $orderItem->update($data);

        return new OrderItemResource($orderItem->refresh()->load(['order.user', 'product.category']));
    }

    public function destroy(OrderItem $orderItem)
    {
        $orderItem->delete();

        return response()->json(null, 204);
    }
}
