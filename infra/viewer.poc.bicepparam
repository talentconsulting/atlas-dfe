// The proof of concept in Talent Consulting's Development subscription. Copy this file for another host.
using 'viewer.bicep'

param namePrefix = 'atlas-dfe-viewer'
param registryName = 'atlasdfeviewerpoc'
param image = readEnvironmentVariable('VIEWER_IMAGE', '')
param oidcIssuer = 'https://atlas-test-keycloak.kindmeadow-b78371ed.uksouth.azurecontainerapps.io/realms/TalentSuite-Atlas'
param managementApiUrl = 'https://atlas-test-management-api.kindmeadow-b78371ed.uksouth.azurecontainerapps.io'
param catalogueRepositoryUrl = 'https://github.com/talentconsulting/atlas-dfe'
param tags = {
  Owner: 'rgparkins'
  Purpose: 'atlas-viewer-poc'
}
