from django.urls import path
from . views import TodoApiView, TodoDetailApiView

urlpatterns = [
    path('todo/', TodoApiView.as_view(), name='Todo-lists'),   
    path('todo/<int:pk>/', TodoDetailApiView.as_view(), name='todo-detail'),
]
