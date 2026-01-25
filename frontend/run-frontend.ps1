# run-frontend.ps1
$ErrorActionPreference = "Stop"

# Go to the frontend folder (this script lives there)
Set-Location $PSScriptRoot

# Start the React app using yarn
yarn start

