# VPS Deployment Notes

## Server
- IP: `3.108.44.208`
- OS: Ubuntu 24.04.4 LTS (AWS EC2)
- SSH: `ssh -i /home/cryptobloxq/Downloads/aws2.pem ubuntu@3.108.44.208`
- Sudo: `ubuntu` user, `NOPASSWD:ALL` via cloud-init
- Domain: `xarvea.xyz` (Cloudflare-managed DNS)

## Services running
| Service | Port | Manager |
|---|---|---|
| Next.js (xarvea-web) | 127.0.0.1:3000 | PM2 (`xarvea-web` in `/tmp/xarvea-ecosystem.cjs`) |
| nginx | 80 + 443 | systemd |
| certbot timer | n/a | systemd timer (auto-renews every 90d) |
| ufw | n/a | active (22/80/443 only) |
| swap | n/a | 2 GB file at `/swapfile`, swappiness=10 |
| pm2-logrotate | n/a | auto-rotates PM2 logs (max 10MB, keep 30, gzip, daily) |

## File layout on VPS
```
/var/www/xarvea/                  # git clone root
  apps/web/                       # Next.js app
  apps/web/.next/                 # build output
  packages/shared/                # shared token constants

/usr/local/bin/xarvea-start.sh    # shell wrapper, called by PM2
/etc/nginx/sites-enabled/xarvea   # nginx vhost (HTTPS via certbot)
/etc/letsencrypt/live/xarvea.xyz/ # LE cert
/var/log/xarvea/                  # app logs (PM2 output)
/home/ubuntu/.pm2/                # PM2 state + dump.pm2
```

## Cloudflare DNS
| Type | Name | Content | Proxy |
|---|---|---|---|
| A | @ | 3.108.44.208 | **off** (needed for LE HTTP-01) |
| A | www | 3.108.44.208 | **off** |
| A | api | 3.108.44.208 | on (orange cloud) |
| A | abc | 43.159.58.156 | on |

**Proxy OFF on @ and www** because Let's Encrypt HTTP-01 challenge can't pass through Cloudflare proxy. If proxy is desired later, switch cert to DNS-01 challenge with Cloudflare DNS plugin.

## Common ops

```bash
# Deploy new commit
ssh -i /home/cryptobloxq/Downloads/aws2.pem ubuntu@3.108.44.208 \
  'cd /var/www/xarvea && git pull && cd apps/web && pnpm build && pm2 restart xarvea-web'

# Check app logs
ssh ... 'pm2 logs xarvea-web --lines 100'

# Check nginx
ssh ... 'sudo nginx -t && sudo systemctl reload nginx'

# Renew cert manually
ssh ... 'sudo certbot renew --dry-run'
```

## Known constraints
- 1.9 GB RAM + 2 GB swap — single Next.js instance, swappiness=10
- No logrotate wired yet (PM2 logs grow unbounded)
- No monitoring (e.g. uptime check via external cron)

## Swap details
- File: `/swapfile` (2 GB, 600 perms)
- Persisted in `/etc/fstab` (survives reboot)
- Swappiness tuned to 10 via `/etc/sysctl.d/99-swappiness.conf` (prefer RAM, swap only under pressure)

## Log rotation (pm2-logrotate)
- Module: pm2-logrotate 3.0.0
- Trigger: rotate when log exceeds 10MB, OR daily at 00:00 UTC, whichever comes first
- Retention: 30 archives, gzipped (`out.log.1.gz`, `out.log.2.gz`, ...)
- Date format: `YYYY-MM-DD`
- Worker check interval: 30s
- Storage: PM2 internal `/home/ubuntu/.pm2/logs/`
- Inspect: `pm2 conf pm2-logrotate` to view all settings
- Adjust: `pm2 set pm2-logrotate:max_size 20M` (or any other key)

## UptimeRobot monitor
- API key: `u3639492-62f6f3ba60a73df4c7b306a4` (account `vestinlabs`, email `javx150@gmail.com`)
- Setup status: ⚠️ UptimeRobot API rejects new-account monitor creation with `access_denied`. Created via UI instead — see `docs/UPTIMEROBOT_SETUP.md`
- 2 monitors expected:
  - `XARVEA - xarvea.xyz` → `https://xarvea.xyz`
  - `XARVEA - www` → `https://www.xarvea.xyz`
- Interval: 5 min (free tier)
- Alert: email `javx150@gmail.com`

## TODO before scaling
1. ~~Add swap file (e.g. 2 GB)~~ ✅ done
2. ~~PM2 logrotate~~ ✅ done (note: PM2 was failing to fork bash scripts, switched app management to systemd `xarvea-web.service`)
3. ~~Add uptime monitor~~ ⚠️ UptimeRobot ready, manual UI setup needed
4. Setup GitHub Action for auto-deploy on push to main
5. Consider Cloudflare proxy on @ / www with DNS-01 certbot for DDoS protection
