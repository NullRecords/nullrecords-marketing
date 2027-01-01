"""Cookie-free, aggregate video referral counters. No visitor-level records."""
from datetime import datetime
from pathlib import Path
import re
import sqlite3
from zoneinfo import ZoneInfo
from flask import request, abort

def register(app, database=None):
    path=database or Path(__file__).resolve().parents[1]/'state'/'signal-visits.sqlite3'
    @app.post('/signal/arrival')
    def arrival():
        if request.headers.get('Origin') not in ('https://www.nullrecords.com','https://nullrecords.com'):
            abort(403)
        if not 0 < (request.content_length or 0) <= 80 or request.mimetype!='text/plain':
            abort(400)
        value=request.get_data(as_text=True)
        if not re.fullmatch(r'(?:[0-9a-f]{16}|20\d\d-\d\d-\d\d) (?:qr|link) (?:five|calendar|books|music|store|home|open|shop|paper|watch)',value):
            abort(400)
        if re.search(r'bot|spider|crawler|preview|headless',request.user_agent.string,re.I):
            return '',204
        day=datetime.now(ZoneInfo('America/Los_Angeles')).date().isoformat()
        conn=sqlite3.connect(path,timeout=1)
        try:
            with conn:
                conn.execute('CREATE TABLE IF NOT EXISTS visits(day TEXT, code TEXT, medium TEXT, target TEXT, n INTEGER, PRIMARY KEY(day,code,medium,target))')
                conn.execute('INSERT INTO visits VALUES(?,?,?,?,1) ON CONFLICT(day,code,medium,target) DO UPDATE SET n=n+1',(day,*value.split()))
        finally:
            conn.close()
        return '',204
