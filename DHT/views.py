from django.http import HttpResponse
from django.shortcuts import render   # indispensable pour retourner un template

# Test simple
def test(request):
    return HttpResponse("je suis kaoutar Belhaj")

# Vue du Dashboard
def dashboard(request):
    return render(request, "dashboard.html")
def graph_hum(request):
    return render(request, "graph_hum.html")
def graph_temp(request):
    return render(request, "graph_temp.html")
