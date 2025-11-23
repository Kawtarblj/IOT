from .Utils import send_telegram
from .models import Dht11
from .serialzers import DHT11serialize
from rest_framework.decorators import api_view
from rest_framework import status, generics
from rest_framework.response import Response
from django.core.mail import send_mail
from django.conf import settings


@api_view(['GET'])
def Dlist(request):
    """
    /api/ : renvoie l'historique des mesures pour les graphes.
    Retourne une LISTE JSON, directement exploitable par Chart.js.
    """
    all_data = Dht11.objects.all().order_by('dt')
    data = DHT11serialize(all_data, many=True).data
    return Response(data, status=status.HTTP_200_OK)   # pas de {'data': ...}


@api_view(['GET'])
def latest(request):
    """
    /latest/ : renvoie la dernière mesure (temp + hum + dt)
    utilisée par le dashboard (cartes).
    """
    last = Dht11.objects.order_by('-dt').first()
    if last is None:
        return Response(
            {"detail": "Aucune mesure disponible"},
            status=status.HTTP_404_NOT_FOUND
        )

    serializer = DHT11serialize(last)
    return Response(serializer.data, status=status.HTTP_200_OK)


class Dhtviews(generics.CreateAPIView):
    """
    /api/post/ : endpoint pour que le capteur envoie ses données (POST).
    """
    queryset = Dht11.objects.all()
    serializer_class = DHT11serialize

    def perform_create(self, serializer):
        instance = serializer.save()
        temp = instance.temp

        if temp > 25:
            # Email
            try:
                send_mail(
                    subject="⚠️ Alerte Température élevée",
                    message=(
                        f"La température a atteint {temp:.1f} °C à {instance.dt}. "
                        f"je suis kaoutar belhaj et ma collegue ilham azerzar"
                    ),
                    from_email=settings.EMAIL_HOST_USER,
                    recipient_list=["elmouss@yahoo.com"],
                    fail_silently=True,
                )
                print("je suis kaoutar belhaj et ma collegue ilham azerzar")
            except Exception:
                pass

            # Telegram (si tu veux l'activer)
            # msg = f"⚠️ Alerte DHT11: {temp:.1f} °C (>25) à {instance.dt}"
            # send_telegram(msg)


def history():
    return None