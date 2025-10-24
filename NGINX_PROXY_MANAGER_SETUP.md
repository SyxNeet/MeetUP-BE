# Nginx Proxy Manager Setup Guide

## 🚀 Overview

Nginx Proxy Manager provides a beautiful web interface for managing reverse proxies and SSL certificates. It's perfect for exposing your NestJS API with automatic HTTPS.

## 📋 Prerequisites

- Docker and Docker Compose installed
- Domain name pointing to your server (for SSL certificates)
- Ports 80, 81, and 443 available on your server

## 🛠️ Installation

### 1. Start Nginx Proxy Manager

```bash
# Start with proxy profile
docker-compose --profile proxy up -d

# Or start all services including proxy
docker-compose --profile proxy up -d mongodb redis app nginx-proxy-manager db
```

### 2. Access the Admin Interface

- **URL**: `http://your-server-ip:81`
- **Default Login**:
  - Email: `admin@example.com`
  - Password: `changeme`

**⚠️ Important**: Change the default credentials immediately!

## 🔧 Configuration

### 1. Initial Setup

1. Login to the admin interface
2. Go to **Users** → **Admin Users** → **Edit**
3. Change the email and password
4. Save changes

### 2. Create Proxy Host for Your API

1. Go to **Proxy Hosts** → **Add Proxy Host**
2. Fill in the details:

**Details Tab:**
- **Domain Names**: `api.yourdomain.com` (or your preferred subdomain)
- **Scheme**: `http`
- **Forward Hostname/IP**: `meetup_api` (container name)
- **Forward Port**: `5000`
- **Cache Assets**: ✅ (recommended)
- **Block Common Exploits**: ✅ (recommended)
- **Websockets Support**: ✅ (if your API uses WebSockets)

**SSL Tab:**
- **SSL Certificate**: Select "Request a new SSL Certificate"
- **Force SSL**: ✅ (recommended)
- **HTTP/2 Support**: ✅ (recommended)
- **HSTS Enabled**: ✅ (recommended)
- **HSTS Subdomains**: ✅ (optional)

3. Click **Save**

### 3. SSL Certificate Setup

The system will automatically request SSL certificates from Let's Encrypt if:
- Your domain points to your server
- Ports 80 and 443 are accessible
- The domain is not already in use

## 🌐 Accessing Your API

After configuration, your API will be available at:
- **HTTP**: `http://api.yourdomain.com`
- **HTTPS**: `https://api.yourdomain.com`

## 📊 Monitoring

### Health Checks
- **Nginx Proxy Manager**: `http://your-server-ip:81`
- **Your API**: `https://api.yourdomain.com/api/v1/health`

### Logs
```bash
# View nginx proxy manager logs
docker-compose logs nginx-proxy-manager

# View your API logs
docker-compose logs app
```

## 🔒 Security Features

### 1. Access Lists
Create access lists to restrict access to your API:
1. Go to **Access Lists** → **Add Access List**
2. Configure IP whitelist/blacklist
3. Apply to your proxy host

### 2. Authentication
Add basic authentication to your API:
1. Go to **Access Lists** → **Add Access List**
2. Enable **Basic Auth**
3. Add username/password
4. Apply to your proxy host

### 3. Rate Limiting
Configure rate limiting to prevent abuse:
1. Go to **Access Lists** → **Add Access List**
2. Set **Rate Limit** (requests per minute)
3. Apply to your proxy host

## 🚀 Advanced Configuration

### Custom Nginx Configuration

For advanced configurations, you can add custom nginx directives:

1. Go to your **Proxy Host** → **Advanced** tab
2. Add custom nginx configuration:

```nginx
# Example: Add custom headers
location / {
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Host $host;
    proxy_set_header X-Forwarded-Port $server_port;
}

# Example: CORS configuration
location / {
    add_header 'Access-Control-Allow-Origin' '*' always;
    add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, DELETE, OPTIONS' always;
    add_header 'Access-Control-Allow-Headers' 'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization' always;
    
    if ($request_method = 'OPTIONS') {
        add_header 'Access-Control-Allow-Origin' '*';
        add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, DELETE, OPTIONS';
        add_header 'Access-Control-Allow-Headers' 'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization';
        add_header 'Access-Control-Max-Age' 1728000;
        add_header 'Content-Type' 'text/plain; charset=utf-8';
        add_header 'Content-Length' 0;
        return 204;
    }
}
```

## 🛠️ Troubleshooting

### Common Issues

1. **SSL Certificate Not Working**
   - Ensure your domain points to your server
   - Check that ports 80 and 443 are open
   - Verify the domain is not already in use

2. **API Not Accessible**
   - Check if the container name is correct (`meetup_api`)
   - Verify the port is correct (`5000`)
   - Check if your API is running: `docker-compose logs app`

3. **Permission Issues**
   - Ensure volumes have correct permissions
   - Check Docker container logs for errors

### Useful Commands

```bash
# Restart nginx proxy manager
docker-compose restart nginx-proxy-manager

# View all running containers
docker-compose ps

# Check nginx configuration
docker exec meetup_nginx_proxy_manager nginx -t

# Reload nginx configuration
docker exec meetup_nginx_proxy_manager nginx -s reload
```

## 📚 Additional Resources

- [Nginx Proxy Manager Documentation](https://nginxproxymanager.com/)
- [Let's Encrypt Documentation](https://letsencrypt.org/docs/)
- [Nginx Configuration Guide](https://nginx.org/en/docs/)

## 🎯 Best Practices

1. **Regular Backups**: Backup your nginx configuration and SSL certificates
2. **Monitor Logs**: Regularly check logs for errors or security issues
3. **Update Regularly**: Keep nginx-proxy-manager updated
4. **Security**: Use strong passwords and enable 2FA if available
5. **Rate Limiting**: Implement rate limiting for public APIs
6. **Monitoring**: Set up monitoring for your proxy and API health
