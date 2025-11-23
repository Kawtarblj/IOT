from django.urls import path
from . import views, api

urlpatterns = [
    # Dashboard
    path("", views.dashboard, name="dashboard"),
    path("test/", views.test, name="test"),

    # Graphiques
    path("graph_temp/", views.graph_temp, name="graph_temp"),
    path("graph_hum/", views.graph_hum, name="graph_hum"),

    # API : liste complète + dernière valeur + historique
    path("api/", api.Dlist, name="api_list"),
    path("latest/", api.latest, name="latest"),
    path("history/", api.history, name="history"),

    # API POST depuis le capteur
    path("api/post/", api.Dhtviews.as_view(), name="api_post"),
]
