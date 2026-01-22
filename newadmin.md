# 🚀 ShopNest Nexus: Professional Admin Engine (Django Unfold)

This document provides the complete technical implementation for the **ShopNest Nexus Command Center**. It uses **Django Unfold** for a professional Tailwind-based interface and connects directly to your Supabase PostgreSQL database.

---

## 🛠️ 1. Installation Protocol

Install the necessary modules to support the Nexus interface, analytical processing, and email transmission.

```bash
pip install django django-unfold psycopg2-binary dj-database-url python-dotenv
```

---

## ⚙️ 2. Nexus Configuration (`settings.py`)

Ensure `unfold` is at the absolute top of your `INSTALLED_APPS`.

```python
import os
import dj_database_url
from dotenv import load_dotenv

load_dotenv()

INSTALLED_APPS = [
    "unfold",  # Critical: Must be first
    "unfold.contrib.filters",
    "unfold.contrib.forms",
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "core", # Your app
]

# Database Link (Supabase)
DATABASES = {
    'default': dj_database_url.config(
        default=os.getenv('DATABASE_URL'),
        conn_max_age=600,
        ssl_require=True
    )
}

# Support Nexus: Email Outbound Protocol
EMAIL_BACKEND = 'django.core.mail.backends.smtp.EmailBackend'
EMAIL_HOST = 'smtp.gmail.com' # Use your SMTP provider
EMAIL_PORT = 587
EMAIL_USE_TLS = True
EMAIL_HOST_USER = os.getenv('EMAIL_USER')
EMAIL_HOST_PASSWORD = os.getenv('EMAIL_PASS')
```

---

## 📡 3. Logistical Data Modeling (`models.py`)

The `ContactMessage` model is designed to handle the "Signal" data and store the official response.

```python
from django.db import models

class ContactMessage(models.Model):
    name = models.CharField(max_length=255)
    email = models.EmailField()
    subject = models.CharField(max_length=255)
    message = models.TextField()
    status = models.CharField(max_length=20, default='pending')
    is_replied = models.BooleanField(default=False, verbose_name="Reply Transmitted")
    reply_content = models.TextField(null=True, blank=True, verbose_name="Official Response")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'contact_messages'
        verbose_name = "Support Signal"
        verbose_name_plural = "Support Nexus (Signals)"

    def __str__(self):
        return f"{self.subject} from {self.name}"

class Product(models.Model):
    # ... other fields ...
    is_trending = models.BooleanField(default=False)
    
    class Meta:
        db_table = 'products'
```

---

## 📊 4. Nexus Command Center (`admin.py`)

This implementation includes the **Dashboard Analytics** and the **Automatic Email Reply** logic.

```python
from django.contrib import admin
from django.core.mail import send_mail
from django.db.models import Sum
from unfold.admin import ModelAdmin
from unfold.views import UnfoldAdmin
from .models import Product, Order, ContactMessage, Profile

# --- 1. Analytical Dashboard ---
class ShopNestDashboard(UnfoldAdmin):
    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context["total_revenue"] = Order.objects.aggregate(Sum('total_amount'))['total_amount__sum'] or 0
        context["active_shipments"] = Order.objects.filter(status__in=['Pending', 'Confirmed', 'Shipped']).count()
        context["pending_signals"] = ContactMessage.objects.filter(is_replied=False).count()
        return context

# --- 2. Catalog Management ---
@admin.register(Product)
class ProductAdmin(ModelAdmin):
    list_display = ["name", "category", "price", "stock", "is_trending", "rating"]
    list_filter = ["category", "is_trending", "stock"]
    list_editable = ["price", "stock", "is_trending"] # Quick edit trending status
    search_fields = ["name"]

# --- 3. Support Nexus: Signal Hub (The "Reply" Implementation) ---
@admin.register(ContactMessage)
class ContactMessageAdmin(ModelAdmin):
    list_display = ["subject", "name", "email", "is_replied", "created_at"]
    list_filter = ["is_replied", "created_at"]
    readonly_fields = ["name", "email", "subject", "message", "created_at"]
    
    # Custom Fieldset for clean UI
    fieldsets = (
        ("Origin Signal", {
            "fields": ("name", "email", "subject", "message", "created_at")
        }),
        ("Nexus Response", {
            "fields": ("reply_content", "is_replied"),
            "description": "Enter your response below. Checking 'Reply Transmitted' and saving will automatically send the email."
        }),
    )

    def save_model(self, request, obj, form, change):
        """
        Logic: When the admin types a reply and checks 'is_replied',
        Django intercepts the save and transmits the email.
        """
        if obj.is_replied and obj.reply_content and 'reply_content' in form.changed_data:
            try:
                send_mail(
                    subject=f"RE: {obj.subject} - ShopNest Support",
                    message=f"Hello {obj.name},\n\n{obj.reply_content}\n\nBest regards,\nShopNest Support Nexus",
                    from_email=os.getenv('EMAIL_USER'),
                    recipient_list=[obj.email],
                    fail_silently=False,
                )
                obj.status = 'replied'
            except Exception as e:
                self.message_user(request, f"Email transmission failed: {str(e)}", level="error")
        
        super().save_model(request, obj, form, change)
```

---

## 🎨 5. Admin Interface Branding

Customize `urls.py` for professional visuals.

```python
from django.contrib import admin
from django.urls import path

admin.site.site_header = "ShopNest Nexus Command"
admin.site.site_title = "Admin Nexus"
admin.site.index_title = "Global Logistics Hub"

urlpatterns = [
    path('admin/', admin.site.urls),
]
```

---

## 🏁 6. Operational Usage

1.  **Dashboard**: Monitor revenue and unresolved customer signals.
2.  **Trending Control**: Go to Products and toggle the `is_trending` checkbox. Trending items immediately appear on the Home page.
3.  **Support Nexus**: 
    - Open a **Support Signal**.
    - Read the customer's message.
    - Type your response in **Official Response**.
    - Check **Reply Transmitted**.
    - Click **Save**.
    - **Result**: The system automatically sends an email to the customer's address and marks the query as resolved.
