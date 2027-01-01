#!/usr/bin/env bash
set -euo pipefail

# Lightweight systemd installer for a mailbox-tunnel exit node (ideal for 512MB / NAT VPS).
REPO="lucyna-aqu/mailbox-tunnel"
INSTALL_DIR="/usr/local/bin"
CONFIG_DIR="/etc/mailbox-tunnel"
SERVICE_FILE="/etc/systemd/system/mailbox-tunnel-node.service"

if [ "$(id -u)" -ne 0 ]; then
  echo "Please run as root (e.g. sudo bash install-node.sh)"
  exit 1
fi

ARCH="$(uname -m)"
case "$ARCH" in
  x86_64|amd64) BIN_NAME="mailbox-tunnel-linux-amd64" ;;
  aarch64|arm64) BIN_NAME="mailbox-tunnel-linux-arm64" ;;
  *) echo "Unsupported architecture: $ARCH"; exit 1 ;;
esac

echo "Downloading latest ${BIN_NAME} from GitHub Releases..."
URL="https://github.com/${REPO}/releases/latest/download/${BIN_NAME}"
curl -fL "$URL" -o "${INSTALL_DIR}/mailbox-tunnel"
chmod +x "${INSTALL_DIR}/mailbox-tunnel"

mkdir -p "$CONFIG_DIR"
chmod 700 "$CONFIG_DIR"

ENV_FILE="${CONFIG_DIR}/node.env"
if [ ! -f "$ENV_FILE" ]; then
  read -rp "Apps Script Web App URL (ending in /exec) or Deployment ID: " RAW_INPUT
  # Extract Deployment ID if the user pasted the full Google Apps Script URL
  if [[ "$RAW_INPUT" =~ /macros/([^/]+/)?s/([A-Za-z0-9_-]{20,})/(exec|dev) ]]; then
    if [ "${BASH_REMATCH[3]}" = "dev" ]; then
      echo "Error: Please use the /exec deployment URL, not the /dev test URL."
      exit 1
    fi
    DEPLOYMENT_ID="${BASH_REMATCH[2]}"
  else
    DEPLOYMENT_ID="$(echo "$RAW_INPUT" | tr -d '[:space:]')"
  fi

  if [ -z "$DEPLOYMENT_ID" ]; then
    echo "Error: Deployment ID cannot be empty."
    exit 1
  fi

  read -rsp "Apps Script AUTH_KEY (the exact value you set in Code.gs): " AUTH_KEY
  echo
  if [ -z "$AUTH_KEY" ]; then
    echo "Error: AUTH_KEY cannot be empty for a node."
    exit 1
  fi

  KEYGEN_OUT="$("${INSTALL_DIR}/mailbox-tunnel" -mode keygen)"
  NODE_KEY="$(echo "$KEYGEN_OUT" | awk '/node key/{print $NF}')"
  PUB_KEY="$(echo "$KEYGEN_OUT" | awk '/public key/{print $NF}')"

  cat > "$ENV_FILE" <<EOF
MAILBOX_DEPLOYMENT_ID=${DEPLOYMENT_ID}
MAILBOX_AUTH_KEY=${AUTH_KEY}
MAILBOX_NODE_KEY=${NODE_KEY}
STATUS_LISTEN=127.0.0.1:7860
EOF
  chmod 600 "$ENV_FILE"
  echo "Saved node configuration to ${ENV_FILE}"
else
  echo "Keeping existing ${ENV_FILE}"
  # shellcheck disable=SC1090
  source "$ENV_FILE"
fi

cat > "$SERVICE_FILE" <<EOF
[Unit]
Description=Mailbox Tunnel Exit Node
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
EnvironmentFile=${ENV_FILE}
ExecStart=${INSTALL_DIR}/mailbox-tunnel -mode node
Restart=always
RestartSec=5
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable --now mailbox-tunnel-node
sleep 2
echo ""
echo "=== Node Status & Shareable mtn:// String ==="
curl -s http://127.0.0.1:7860 || journalctl -u mailbox-tunnel-node -n 20 --no-pager
if [ -n "${PUB_KEY:-}" ]; then
  echo ""
  echo "Share this mtn:// string with your users:"
  echo "mtn://${DEPLOYMENT_ID}/${AUTH_KEY}#${PUB_KEY}"
fi
