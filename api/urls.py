from rest_framework.routers import DefaultRouter
from .views import ProductoViewSet, CursoViewSet, LibroViewSet, UserViewSet

router = DefaultRouter()
router.register(r'usuarios', UserViewSet)
router.register(r'productos', ProductoViewSet)
router.register(r'cursos', CursoViewSet)
router.register(r'libros', LibroViewSet)

urlpatterns = router.urls