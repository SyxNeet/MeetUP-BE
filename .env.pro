APP_NAME=Marvel
NODE_ENV=development
PORT=5001
DEFAULT_CURRENCY=USD
# do not use / end of this SHOP_URL
SHOP_URL=http://localhost:3003
#### strip api key ---->

STRIPE_API_KEY=

# Payment -> Paypal
# Values: sandbox or live -> sanbox for development and live for production
PAYPAL_MODE=sandbox

#PayPal Setting & API Credentials - sandbox
PAYPAL_SANDBOX_CLIENT_ID=
PAYPAL_SANDBOX_CLIENT_SECRET=

#PayPal Setting & API Credentials - live
PAYPAL_LIVE_CLIENT_ID=
PAYPAL_LIVE_CLIENT_SECRET=
PAYPAL_WEBHOOK_ID=

#S3 AWS
S3_REGION=ap-southeast-1
S3_SECRET=yVCDefqbp4/XXLmNQrec47whGKXTjLwBthe+iZ0a
S3_KEY=AKIA3BCMNYVITUM26IOX
S3_BUCKET=mixer-website


MAX_FILE_SIZE=2000000
UPLOAD_LOCATION="./public"
UPLOAD_DOMAIN="https://api.payo.vn"
# UPLOAD_DOMAIN="http://localhost:5001"


# database
DATABASE_MONGODB_URL="mongodb://cronbase:Nhagiau0@128.199.154.197:27017/cronbase?retryWrites=true&w=majority"
DB_TYPE="mongodb"
DB_HOST="128.199.154.197"
DB_PORT="27017"
DB_USERNAME="tungnt"
DB_PASSWORD="Nhagiau0"
DB_DATABASE="cronbase"
DB_LOGGING="false"


KAFKA_BROKER=5.78.82.235:9092
# RabbitMQ
RABBIT_MQ=amqp://cronbase:Nhagiau0@143.198.83.63/cronbase
RMQ_PRODUCER_QUEUE_DURABLE=false
RMQ_PRODUCER_QUEUE="default"


CRONURLBETAPI="https://api.cronbase2.net"
CRONURLBET="https://cronbase2.net"

