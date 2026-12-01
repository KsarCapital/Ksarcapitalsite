targetScope = 'resourceGroup'

@description('Short lowercase prefix used for the Azure resource names.')
@minLength(3)
@maxLength(8)
param namePrefix string = 'ksarcap'

@description('Short deployment environment label, for example dev, test, or prod.')
@minLength(2)
@maxLength(6)
param environmentName string = 'prod'

@description('Azure region for the apps, plan, and storage account.')
param location string = resourceGroup().location

@description('App Service plan SKU. B1 is a low-cost starting point; scale up for production traffic or deployment slots.')
@allowed([
  'B1'
  'S1'
  'P0v3'
  'P1v3'
])
param appServiceSku string = 'B1'

var suffix = take(uniqueString(subscription().id, resourceGroup().id, namePrefix, environmentName), 8)
var frontendAppName = '${toLower(namePrefix)}-${toLower(environmentName)}-web-${suffix}'
var apiAppName = '${toLower(namePrefix)}-${toLower(environmentName)}-api-${suffix}'
var storageAccountName = '${replace(toLower(namePrefix), '-', '')}${replace(toLower(environmentName), '-', '')}${suffix}'
var frontendUrl = 'https://${frontendAppName}.azurewebsites.net'
var apiUrl = 'https://${apiAppName}.azurewebsites.net'
var blobContainerUri = 'https://${storageAccountName}.blob.${environment().suffixes.storage}/uploads'
var storageBlobDataContributorRoleId = 'ba92f5b4-2d11-453d-a403-e96b0029c9fe'

resource appServicePlan 'Microsoft.Web/serverfarms@2024-04-01' = {
  name: '${namePrefix}-${environmentName}-plan-${suffix}'
  location: location
  kind: 'linux'
  sku: {
	name: appServiceSku
	tier: contains(appServiceSku, 'v3') ? 'PremiumV3' : (appServiceSku == 'B1' ? 'Basic' : 'Standard')
	capacity: 1
  }
  properties: {
	reserved: true
  }
}

resource storageAccount 'Microsoft.Storage/storageAccounts@2023-05-01' = {
  name: storageAccountName
  location: location
  kind: 'StorageV2'
  sku: {
	name: 'Standard_LRS'
  }
  properties: {
	allowBlobPublicAccess: false
	allowSharedKeyAccess: false
	supportsHttpsTrafficOnly: true
	minimumTlsVersion: 'TLS1_2'
	publicNetworkAccess: 'Enabled'
	networkAcls: {
	  bypass: 'AzureServices'
	  defaultAction: 'Allow'
	}
  }
}

resource blobService 'Microsoft.Storage/storageAccounts/blobServices@2023-05-01' = {
  parent: storageAccount
  name: 'default'
}

resource uploadsContainer 'Microsoft.Storage/storageAccounts/blobServices/containers@2023-05-01' = {
  parent: blobService
  name: 'uploads'
  properties: {
	publicAccess: 'None'
  }
}

resource apiApp 'Microsoft.Web/sites@2024-04-01' = {
  name: apiAppName
  location: location
  kind: 'app,linux'
  identity: {
	type: 'SystemAssigned'
  }
  properties: {
	serverFarmId: appServicePlan.id
	httpsOnly: true
	siteConfig: {
	  linuxFxVersion: 'DOTNETCORE|10.0'
	  appCommandLine: 'dotnet KsarApi.dll'
	  alwaysOn: true
	  ftpsState: 'Disabled'
	  minTlsVersion: '1.2'
	  http20Enabled: true
	}
  }
}

resource apiSettings 'Microsoft.Web/sites/config@2024-04-01' = {
  parent: apiApp
  name: 'appsettings'
  properties: {
	ASPNETCORE_ENVIRONMENT: 'Production'
	ASPNETCORE_FORWARDEDHEADERS_ENABLED: 'true'
	BlobStorage__ContainerUri: blobContainerUri
	Cors__AllowedOrigins__0: frontendUrl
	WEBSITE_RUN_FROM_PACKAGE: '1'
  }
}

resource frontendApp 'Microsoft.Web/sites@2024-04-01' = {
  name: frontendAppName
  location: location
  kind: 'app,linux'
  properties: {
	serverFarmId: appServicePlan.id
	httpsOnly: true
	siteConfig: {
	  linuxFxVersion: 'NODE|22-lts'
	  appCommandLine: 'node server.js'
	  alwaysOn: true
	  ftpsState: 'Disabled'
	  minTlsVersion: '1.2'
	  http20Enabled: true
	}
  }
}

resource frontendSettings 'Microsoft.Web/sites/config@2024-04-01' = {
  parent: frontendApp
  name: 'appsettings'
  properties: {
	NODE_ENV: 'production'
	WEBSITE_RUN_FROM_PACKAGE: '1'
  }
}

resource blobContributorRole 'Microsoft.Authorization/roleAssignments@2022-04-01' = {
  name: guid(uploadsContainer.id, apiApp.name, storageBlobDataContributorRoleId)
  scope: uploadsContainer
  properties: {
	roleDefinitionId: subscriptionResourceId('Microsoft.Authorization/roleDefinitions', storageBlobDataContributorRoleId)
	principalId: apiApp.identity.principalId
	principalType: 'ServicePrincipal'
  }
}

output frontendAppName string = frontendApp.name
output apiAppName string = apiApp.name
output frontendUrl string = frontendUrl
output apiUrl string = apiUrl
output storageAccountName string = storageAccount.name
