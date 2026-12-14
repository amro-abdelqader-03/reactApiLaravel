# E-commerce API

The API is served under `/api`. JSON responses use Laravel API Resources; paginated list responses include Laravel's `data`, `links`, and `meta` fields. Lists accept `?per_page=15` (1–100).

## Start

```sh
php artisan migrate --seed
php artisan storage:link
php artisan serve
```

Uploaded category and product images are stored on Laravel's `public` disk. Create the storage link once so the returned `image_url` can be opened by the React app.

## Endpoints

Each resource below supports `GET /{resource}`, `GET /{resource}/{id}`, `POST /{resource}`, `PUT|PATCH /{resource}/{id}`, and `DELETE /{resource}/{id}`:

- `/api/users`
- `/api/categories`
- `/api/products`
- `/api/orders`
- `/api/order-items`

The dashboard is `GET /api/dashboard`.

Create a user with `name`, `email`, and `password`. Create a category with `name`; create a product with `name`, `price`, and optional `category_id`, `stock`, and `description`. Categories and products accept an optional `image` file (JPEG, PNG, or WebP, up to 2 MB). Use `multipart/form-data` for uploads. When updating an image with Axios, send `POST` with `_method: 'PATCH'` and the `FormData` fields so PHP parses the uploaded file.

Create an order with `user_id` and an optional `status` (`pending`, `paid`, `shipped`, `completed`, or `cancelled`). Add lines through `/api/order-items` with `order_id`, `product_id`, and `quantity`. The API snapshots the current product price as `unit_price`; order totals are calculated from those line snapshots.

## Axios examples

```js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: { Accept: 'application/json' },
});

const { data } = await api.get('/products', { params: { per_page: 20 } });
const products = data.data;

const form = new FormData();
form.append('name', 'Desk lamp');
form.append('price', '34.99');
form.append('category_id', '1');
form.append('image', selectedFile);
const created = await api.post('/products', form);
```

Validation failures return HTTP 422 with a JSON `message` and field-level `errors`. Missing resources return 404. A product referenced by an order cannot be deleted and returns 409; deleting a user cascades through their orders, while deleting a category leaves its products uncategorized.

Product resources include `category`; order resources include `customer`, `items`, and a calculated `total`. Order items include product details, saved `unit_price`, quantity, and subtotal. The dashboard returns totals for users, categories, products, orders, revenue, and the five latest orders.
