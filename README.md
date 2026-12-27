# LaundryOS

## How to run

1. Double-click **[start.bat](start.bat)**. Keep the window open during the presentation.
2. The browser opens at [http://localhost:8000](http://localhost:8000), or [http://localhost:8001](http://localhost:8001) if 8000 is busy or blocked.

Press **Ctrl+C** in the launcher window to stop. Requires Python 3.10+ with pip. Internet is only needed for missing packages.

**Terminal fallback** (from the project folder):

```sh
py -3 launch.py
```

## Demo logins

| Login | Username or order code | Password or mobile |
| --- | --- | --- |
| Owner | owner | owner123 |
| Staff | staff | staff123 |
| Customer Tracking | LOS-1001 | 09170000000 |

**Staff:** Save a load to print its QR claim stub. Estimates start at three hours. Use Release for ready loads; unpaid orders require Cash or GCash. Payments are records only. SMS alerts are simulated and visible to the owner.

**Owner:** Reset Demo replaces all orders, inventory, messages and the delay banner, but keeps accounts. SQLite data lives in `backend/laundry.sqlite3` and survives restarts. Browser-only prototype data is not imported.

**Presentation demo only:** Anyone with the link can use the displayed credentials, see orders and reset the demo. Use fictional data only. Sessions expire after eight hours. Without a persistent `SECRET_KEY` or legacy `LAUNDRYOS_SECRET`, restarting the server also ends sessions.

## Deploy to Render

1. Push this project to GitHub. In the [Render dashboard](https://dashboard.render.com/), select **New → Blueprint** and connect the repository.
2. Choose `main` and review [render.yaml](render.yaml). It creates one free Python web service and generates `SECRET_KEY`. Click **Deploy Blueprint**.
3. Once the service is live, open its assigned HTTPS URL. Open it a couple of minutes before presenting.

[Free web services](https://render.com/docs/free) sleep when idle. SQLite changes can disappear on spin-down, restart or redeploy. LaundryOS automatically seeds a fresh database; the local database is never uploaded.
