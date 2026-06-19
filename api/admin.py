from django.contrib import admin
from .models import Producto, Curso, Libro

admin.site.register(Producto)
admin.site.register(Curso)
admin.site.register(Libro)