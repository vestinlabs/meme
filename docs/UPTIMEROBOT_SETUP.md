# UptimeRobot Setup — Manual via UI

## Why UI, not API

The UptimeRobot API rejected monitor creation with `access_denied`
("You are not allowed to use some settings with your current plan.")
even though the account is on the free tier with monitor_limit=50.
This is a known quirk: **new free accounts must create at least one
monitor via the UptimeRobot web UI before the API accepts creations.**

## Steps (5 min)

1. Login: https://uptimerobot.com/signIn
2. Click **"+ Add New Monitor"**
3. Fill in:
   - **Monitor Type**: `HTTP(s)`
   - **Friendly Name**: `XARVEA - xarvea.xyz`
   - **URL (or IP)**: `https://xarvea.xyz`
   - **Monitoring Interval**: `5 minutes` (free minimum)
4. Click **Create Monitor**
5. Repeat for the second monitor:
   - Friendly Name: `XARVEA - www`
   - URL: `https://www.xarvea.xyz`

## Alert contact

Already configured: `javx150@gmail.com` (alert contact ID `8614892`)
Both monitors should be auto-attached if it's the only contact.

## Verify after creation

```bash
UR_KEY="u3639492-62f6f3ba60a73df4c7b306a4"
curl -s -X POST https://api.uptimerobot.com/v2/getMonitors \
  --data-urlencode "api_key=$UR_KEY" \
  --data-urlencode "format=json" | python3 -m json.tool
```

Should show 2 monitors with status=2 (up) after first 5-min check.

## What UptimeRobot checks
- HTTP status code == 200
- Timeout: 30s
- 5-minute interval

If you ever want a content check (assert page contains "XARVEA"), that
requires upgrading to Pro ($7/mo) — keyword validation is a paid feature.

## After setup: re-verify API works

Once UI-created, the API should accept further monitors via:
```bash
curl -X POST https://api.uptimerobot.com/v2/newMonitor \
  --data-urlencode "api_key=$UR_KEY" \
  --data-urlencode "url=..." \
  --data-urlencode "type=1" \
  --data-urlencode "friendly_name=..."
```

If you ever need me to add more monitors via API, that should work now.
