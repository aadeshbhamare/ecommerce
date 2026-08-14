import re
import os
from collections import Counter

# Configuration
LOG_FILE = "security.log"
BRUTE_FORCE_THRESHOLD = 3

def analyze_logs():
    if not os.path.exists(LOG_FILE):
        print(f"Error: {LOG_FILE} not found.")
        return

    with open(LOG_FILE, "r") as f:
        logs = f.readlines()

    failed_logins = []
    sqli_attempts = []
    
    # regex patterns
    log_pattern = r"\[(?P<timestamp>.*?)\] \[(?P<level>.*?)\] (?P<message>.*?) from IP (?P<ip>.*)"
    
    for line in logs:
        match = re.search(log_pattern, line)
        if match:
            data = match.groupdict()
            
            # Detect Failed Logins
            if "FAIL" in data['level'] or "CAPTCHA" in data['message']:
                failed_logins.append(data['ip'])
            
            # Detect SQLi Alerts
            if "SQLi" in data['level'] or "SQLi" in data['message']:
                sqli_attempts.append(data)

    print("="*40)
    print(" SECURITY LOG ANALYSIS REPORT ")
    print("="*40)

    # Brute Force Detection
    ip_counts = Counter(failed_logins)
    print("\n[!] Brute Force Detection:")
    found_brute = False
    for ip, count in ip_counts.items():
        if count >= BRUTE_FORCE_THRESHOLD:
            print(f"  [ALERT] {ip} - {count} failed attempts detected!")
            found_brute = True
    if not found_brute:
        print("  ✅ No brute force patterns detected.")

    # SQL Injection Detection
    print("\n[!] SQL Injection Detection:")
    if sqli_attempts:
        for attempt in sqli_attempts:
            print(f"  [ALERT] SQLi attempt from {attempt['ip']} at {attempt['timestamp']}")
            print(f"     Details: {attempt['message']}")
    else:
        print("  ✅ No SQLi patterns detected.")

    print("\n" + "="*40)
    print(f" Total Logs Processed: {len(logs)}")
    print("="*40)

if __name__ == "__main__":
    analyze_logs()
