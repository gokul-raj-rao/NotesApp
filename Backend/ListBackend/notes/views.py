from django.shortcuts import render
from .models import Note
from .serializers import NoteSerializer
from rest_framework import viewsets

# Create your views here.
class NoteViewSet(viewsets.ModelViewSet):
    queryset=Note.objects.all().order_by('-created_at')
    serializer_class=NoteSerializer
    