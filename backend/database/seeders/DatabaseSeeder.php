<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $users = User::factory(12)->create();
        $categories = Category::factory(6)->create();

        $products = Product::factory(30)
            ->state(fn (): array => ['category_id' => $categories->random()->id])
            ->create();

        foreach ($users as $user) {
            foreach (range(1, fake()->numberBetween(1, 3)) as $_) {
                $order = Order::factory()->for($user)->create();
                $items = $products->random(fake()->numberBetween(1, 4));

                foreach ($items as $product) {
                    OrderItem::factory()->for($order)->for($product)->create([
                        'unit_price' => $product->price,
                    ]);
                }
            }
        }
    }
}
