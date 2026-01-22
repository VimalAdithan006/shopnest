# 🛠️ ShopNest Nexus: Admin Control Panel Guide

This guide provides a detailed, step-by-step roadmap for a senior engineer to build and deploy a **Django-based Admin Backend**. This backend connects directly to your existing **Supabase (PostgreSQL)** database, providing a powerful, secure, and user-friendly interface to manage the ShopNest ecosystem.

---

## 🏗️ Architecture Overview

- **Database:** Supabase (PostgreSQL) — Single source of truth.
- **Backend Framework:** Django 5.x (Python).
- **Interface:** Django Suit / Jazzmin (Optional for enhanced UI).
- **Connection:** Direct PostgreSQL connection via `psycopg2`.

---

## 🚀 1. Environment Initialization

First, establish a isolated environment to manage dependencies.

```bash
# Initialize Virtual Environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install Core Dependencies
pip install django psycopg2-binary dj-database-url python-dotenv
```

Create the project structure:
```bash
django-admin startproject shopnest_admin .
python manage.py startapp core
```

---

## 🔑 2. Database Integration (Supabase)

Retrieve your connection string from **Supabase Dashboard > Project Settings > Database**. Use the **Transaction Connection String (Port 5432)**.

### Configure `shopnest_admin/settings.py`

```python
import dj_database_url
import os
from dotenv import load_dotenv

load_dotenv()

# Replace hardcoded strings with environment variables for security
DATABASES = {
    'default': dj_database_url.config(
        default=os.getenv('DATABASE_URL'),
        conn_max_age=600,
        ssl_require=True
    )
}

# Ensure core is registered
INSTALLED_APPS = [
    # ... django defaults
    'django.contrib.postgres', # Required for ArrayField/JSONField
    'core',
]
```

---

## 📊 3. Schema Modeling

In `core/models.py`, define models that map perfectly to your Supabase tables. Use `db_table` to ensure Django points to existing tables rather than creating new ones.

```python
from django.db import models
from django.contrib.postgres.fields import ArrayField
import uuid

class Category(models.Model):
    id = models.CharField(max_length=50, primary_key=True)
    name = models.CharField(max_length=100)
    image = models.URLField()

    class Meta:
        db_table = 'categories'
        verbose_name_plural = "1. Categories"

class Product(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField()
    price = models.DecimalField(max_digits=12, decimal_places=2)
    original_price = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, db_column='category')
    image = models.URLField(help_text="Primary display URL")
    images = ArrayField(models.URLField(), blank=True, default=list)
    specs = models.JSONField(default=dict, blank=True)
    delivery_info = models.TextField(blank=True)
    warranty_info = models.TextField(blank=True)
    offers = ArrayField(models.TextField(), blank=True, default=list)
    rating = models.FloatField(default=0.0)
    reviews = models.IntegerField(default=0)
    stock = models.IntegerField(default=0)

    class Meta:
        db_table = 'products'
        verbose_name_plural = "2. Products"

class Order(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4)
    user_id = models.UUIDField()
    total_amount = models.DecimalField(max_digits=12, decimal_places=2)
    status = models.CharField(max_length=20, choices=[
        ('Pending', 'Pending'), ('Confirmed', 'Confirmed'), 
        ('Shipped', 'Shipped'), ('Delivered', 'Delivered'), ('Cancelled', 'Cancelled')
    ])
    payment_method = models.CharField(max_length=20)
    delivery_address = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'orders'
        verbose_name_plural = "3. Orders"
```

---

## 🎨 4. Admin UI Customization

In `core/admin.py`, customize the interface to empower staff with search, filters, and bulk actions.

```python
from django.contrib import admin
from .models import Category, Product, Order

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'price', 'stock', 'rating')
    list_filter = ('category', 'stock')
    search_fields = ('name', 'description')
    list_editable = ('price', 'stock') # Edit inventory directly from the list!

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ('id', 'total_amount', 'status', 'created_at')
    list_filter = ('status', 'payment_method')
    date_hierarchy = 'created_at'
    actions = ['mark_as_shipped']

    def mark_as_shipped(self, request, queryset):
        queryset.update(status='Shipped')
    mark_as_shipped.short_description = "🚀 Transition selected orders to Shipped"
```

---

## ⚡ 5. Deployment & Sync

Since the database exists, use "faking" to synchronize Django's migration history without modifying the Supabase tables.

```bash
# Create migration files
python manage.py makemigrations core

# Fake the migration (since tables already exist in Supabase)
python manage.py migrate core --fake-initial

# Create the Super Administrator
python manage.py createsuperuser

# Start the Engine
python manage.py runserver
```

---

## 🛡️ 6. Advanced Senior Engineer Tips

1.  **Image Uploads:** Instead of raw URLs, use `django-storages` with an S3 or Cloudinary backend to upload images directly to Supabase Storage.
2.  **Performance:** Add `select_related` in `get_queryset` for the OrderAdmin to avoid N+1 queries when displaying products.
3.  **Security:** Always set `DEBUG=False` in production and use a dedicated `SECRET_KEY`.
4.  **Audit Logs:** Install `django-simple-history` to track every change made by admins to product prices or order statuses.

### Accessing the Nexus
Visit `http://127.0.0.1:8000/admin` to begin managing your Indian E-commerce empire.
