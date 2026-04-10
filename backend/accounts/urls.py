from django.urls import path
from .views import login_view, dashboard

urlpatterns = [
    path('login/', login_view),
    path('dashboard/', dashboard),
]