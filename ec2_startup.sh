#!/bin/bash
set -e
exec > >(tee /var/log/user-data.log|logger -t user-data -s 2>/dev/console) 2>&1

echo "=== Starting YourBaazar EC2 Setup ==="

# 1. Update system & install dependencies
apt-get update -y
apt-get install -y git curl docker.io docker-compose

systemctl start docker
systemctl enable docker
usermod -aG docker ubuntu

# 2. Git clone repository directly (NO ZIP)
mkdir -p /home/ubuntu/app
cd /home/ubuntu/app
if [ ! -d "yourbaazar_v2" ]; then
  git clone https://github.com/RishabhTyagii/yourbaazar_v2.git
fi

cd yourbaazar_v2

# 3. Build & launch Docker containers (MySQL + Redis + FastAPI)
docker-compose up -d --build

echo "=== YourBaazar Backend EC2 Setup Completed Successfully ==="
