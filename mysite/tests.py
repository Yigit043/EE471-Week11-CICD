from django.test import TestCase
from django.urls import reverse


class HelloAPITests(TestCase):
    def test_hello_with_name(self):
        response = self.client.get(reverse("hello"), {"name": "Ali"})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"message": "Hello, Ali!"})

    def test_hello_without_name(self):
        response = self.client.get(reverse("hello"))
        self.assertEqual(response.status_code, 400)
        self.assertEqual(response.json(), {"error": "The name parameter is required."})

    def test_hello_with_blank_name(self):
        response = self.client.get(reverse("hello"), {"name": "   "})
        self.assertEqual(response.status_code, 400)
        self.assertEqual(response.json(), {"error": "The name parameter is required."})
