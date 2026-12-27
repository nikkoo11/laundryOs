import os
import secrets
import time

import bcrypt
import jwt
from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

SECRET = os.environ.get("SECRET_KEY") or os.environ.get("LAUNDRYOS_SECRET") or secrets.token_hex(32)
bearer = HTTPBearer(auto_error=False)


def hash_password(password):
    return bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()


def verify(password, hashed):
    raw = password.encode()
    return len(raw) <= 72 and bcrypt.checkpw(raw, hashed.encode())


def session(role, subject, name):
    claims = {"role": role, "sub": subject, "exp": int(time.time()) + 28800}
    return {"token": jwt.encode(claims, SECRET, algorithm="HS256"),
            "role": role, "full_name": name}


def require(role):
    def check(credentials: HTTPAuthorizationCredentials | None = Depends(bearer)):
        if not credentials:
            raise HTTPException(401, "Please log in.")
        try:
            claims = jwt.decode(credentials.credentials, SECRET, algorithms=["HS256"],
                                options={"require": ["sub", "role", "exp"]})
        except jwt.InvalidTokenError:
            raise HTTPException(401, "Session expired. Please log in again.")
        if claims["role"] != role:
            raise HTTPException(403, "Access denied.")
        return claims["sub"]
    return Depends(check)
