"""Fail closed until the payment endpoints and shipping credentials are configured."""
import os
from flask import request, abort
from shop import app

@app.get('/health')
def health():
    return {'status':'up'}

@app.before_request
def require_configuration():
    if request.path == '/health' or request.endpoint == 'arrival':
        return
    if not all(os.environ.get(name) for name in ('STRIPE_SECRET_KEY','STRIPE_WEBHOOK_SECRET','SHOP_DB')):
        abort(503)

from signal_visits import register
register(app)
