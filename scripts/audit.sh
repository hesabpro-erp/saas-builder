#!/usr/bin/env bash
cd "$(dirname "$0")/.."
B=http://localhost:3000
fail=0
chk(){ code=$(curl -s -o /dev/null -w '%{http_code}' -b "$2" "$B$3"); if [ "$code" = "$1" ]; then echo "ok   $4 -> $code"; else echo "FAIL $4 -> $code (want $1)"; fail=1; fi; }
post(){ code=$(curl -s -o /dev/null -w '%{http_code}' -b "$1" -X POST -d "$3" "$B$2"); if [ "$code" = "302" ]; then echo "ok   POST $2 -> $code"; else echo "FAIL POST $2 -> $code (want 302)"; fail=1; fi; }
A=/tmp/sb-a.txt; G=/tmp/sb-g.txt; C=/tmp/sb-c.txt
curl -s -c $A -o /dev/null "$B/login/demo/admin"
curl -s -c $G -o /dev/null "$B/login/demo/agent"
curl -s -c $C -o /dev/null "$B/login/demo/client"
chk 200 /dev/null "/" "anon /"
chk 200 /dev/null "/login" "anon /login"
chk 200 /dev/null "/api/health" "anon /api/health"
chk 302 /dev/null "/app" "anon /app"
chk 302 /dev/null "/m/agent" "anon /m/agent"
chk 302 /dev/null "/m/client" "anon /m/client"
for p in /app /app/marketing /app/tenants /app/rbac /app/billing /app/usage /app/flags /app/branding /app/apikeys /app/notifications /app/logs /app/docs /app/admin; do chk 200 $A "$p" "admin $p"; done
chk 200 $A "/app/tenants?status=%D8%AA%D8%AC%D8%B1%D9%8A%D8%A8%D9%8A&plan=%D9%86%D9%85%D9%88" "admin tenants filter"
chk 200 $A "/app/billing?status=%D9%85%D8%AF%D9%81%D9%88%D8%B9%D8%A9" "admin billing filter"
chk 200 $G "/m/agent" "agent /m/agent"
chk 200 $C "/m/client" "client /m/client"
chk 302 $G "/app" "agent /app"
chk 302 $C "/app" "client /app"
chk 302 $A "/m/agent" "admin /m/agent"
chk 302 $A "/m/client" "admin /m/client"
post $A "/app/admin" 'brand_name=بنيان&support_phone=0100&support_email=s@bunyan.app&trial_days=14&billing_day=1'
post $A "/app/branding" 'brand_name=بنيان&support_email=s@bunyan.app&support_phone=0100&billing_day=1'
post $G "/m/agent/step" 'status=جاهز'
post $C "/m/client/upgrade" 'plan=مؤسسي'
chk 200 $A "/app?msg=x" "admin flash"
chk 404 $A "/app/nope" "admin 404"
echo "---"; [ $fail -eq 0 ] && echo "ALL GREEN" || echo "FAILURES PRESENT"
