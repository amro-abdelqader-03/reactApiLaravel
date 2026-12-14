<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DashboardResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'total_users' => $this->resource['total_users'],
            'total_categories' => $this->resource['total_categories'],
            'total_products' => $this->resource['total_products'],
            'total_orders' => $this->resource['total_orders'],
            'total_revenue' => $this->resource['total_revenue'],
            'latest_orders' => OrderResource::collection($this->resource['latest_orders']),
        ];
    }
}
