---
title: "AWS Lambda: Getting Started with Serverless"
slug: "aws-lambda-getting-started"
topics: ["aws"]
readTime: 11
date: "2025-11-29"
excerpt: "A comprehensive guide to AWS Lambda - from creating your first function to production-ready deployments with best practices."
---

# AWS Lambda: Getting Started with Serverless

AWS Lambda lets you run code without provisioning or managing servers. You pay only for the compute time you consume.

## How Lambda Works

1. Upload your code to Lambda
2. Configure triggers (API Gateway, S3, DynamoDB, etc.)
3. Lambda runs your code in response to events
4. Pay only for execution time (billed in 1ms increments)

## Creating Your First Lambda

### Using AWS Console

```python
# lambda_function.py
import json

def lambda_handler(event, context):
    name = event.get('name', 'World')
    
    return {
        'statusCode': 200,
        'body': json.dumps({
            'message': f'Hello, {name}!'
        })
    }
```

### Using AWS CLI

```bash
# Create deployment package
zip function.zip lambda_function.py

# Create the function
aws lambda create-function \
    --function-name hello-world \
    --runtime python3.9 \
    --handler lambda_function.lambda_handler \
    --zip-file fileb://function.zip \
    --role arn:aws:iam::123456789:role/lambda-role
```

## Common Event Sources

### API Gateway (REST APIs)

```python
def lambda_handler(event, context):
    http_method = event['httpMethod']
    path = event['path']
    body = json.loads(event.get('body', '{}'))
    
    # Process request
    return {
        'statusCode': 200,
        'headers': {'Content-Type': 'application/json'},
        'body': json.dumps({'status': 'success'})
    }
```

### S3 (File Processing)

```python
def lambda_handler(event, context):
    for record in event['Records']:
        bucket = record['s3']['bucket']['name']
        key = record['s3']['object']['key']
        
        # Process uploaded file
        process_file(bucket, key)
```

## Best Practices

1. **Keep functions small**: Single responsibility
2. **Minimize cold starts**: Keep dependencies light
3. **Use environment variables**: For configuration
4. **Enable X-Ray**: For tracing and debugging
5. **Set appropriate timeouts**: Default is 3 seconds, max 15 minutes

## Monitoring

- CloudWatch Logs for function logs
- CloudWatch Metrics for performance
- X-Ray for distributed tracing

Lambda is the foundation of serverless on AWS!
