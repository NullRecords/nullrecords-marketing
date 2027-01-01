import sqlite3
import tempfile
import unittest
from flask import Flask
from signal_visits import register

class ReferralTests(unittest.TestCase):
    def test_aggregate(self):
        with tempfile.TemporaryDirectory() as tmp:
            db=tmp+'/counts'
            app=Flask(__name__)
            register(app,db)
            client=app.test_client()
            def post(data,origin='https://www.nullrecords.com'):
                return client.post('/signal/arrival',data=data,content_type='text/plain;charset=UTF-8',headers={'Origin':origin}).status_code
            self.assertEqual(post('bad'),400)
            self.assertEqual(post('2026-12-28 qr five','https://other.example'),403)
            for _ in range(2):self.assertEqual(post('2026-12-28 qr five'),204)
            self.assertEqual(post('abcdabcdabcdabcd link books'),204)
            with sqlite3.connect(db) as c:
                self.assertEqual(c.execute('SELECT target,n FROM visits ORDER BY target').fetchall(),[('books',1),('five',2)])
