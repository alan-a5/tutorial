# Deploy to Scaleway Serverless Containers

## Prerequisites
1. Install Scaleway CLI: `curl -o- https://raw.githubusercontent.com/scaleway/scaleway-cli/master/scripts/get.sh | bash`
2. Configure CLI: `scw init`

## Build and Push Container
```bash
# Build the Docker image
docker build -t mysite .

# Tag for Scaleway registry
docker tag mysite rg.fr-par.scw.cloud/funcscwnsmagicalbanzaiiz4rogqi/mysite:latest

# Push to registry
docker push rg.fr-par.scw.cloud/funcscwnsmagicalbanzaiiz4rogqi/mysite:latest
```

## Deploy with Scaleway CLI
```bash
# Create serverless container
scw container container create \
  --name=mysite \
  --namespace-id=your-namespace-id \
  --registry-image=rg.fr-par.scw.cloud/your-namespace/mysite:latest \
  --port=8000 \
  --cpu-limit=1000 \
  --memory-limit=512 \
  --min-scale=0 \
  --max-scale=10 \
  --environment-variables="DEBUG=false"

scw container container create \
  name=mysite \
  namespace-id=63b6234b-d509-45c0-9e06-2f3837a29ff4 \
  registry-image=rg.fr-par.scw.cloud/funcscwnsmagicalbanzaiiz4rogqi/mysite:latest \
  port=8000 \
  timeout=60 \
  cpu-limit=500 \
  memory-limit=512 \
  min-scale=0 \
  max-scale=10 \
  environment-variables.DEBUG=false

# Deploy the container
scw container container deploy your-container-id
```

## Alternative: Use Scaleway Console
1. Go to Scaleway Console > Serverless Containers
2. Click "Create Container"
3. Select your registry image
4. Set port to 8000
5. Add environment variable: DEBUG=false
6. Deploy

## Test
Your app will be available at the URL provided by Scaleway after deployment.